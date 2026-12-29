import db from "../../config/db.js";
import AppError from "../../utils/AppError.js";
import { getTasks } from "../tasks/tasks.service.js";
import { getDeals } from "../deals/deals.service.js";
import { getNotes } from "../notes/notes.service.js";
import { getActivities } from "../activities/activities.service.js";

//=================================================================
// HELPER FUNCTIONS
//=================================================================
const validateAssignee = async (assigned_to, company_id) => {
  if (assigned_to == null) return;

  const [users] = await db.query(
    `SELECT id FROM users
     WHERE id = ?
     AND company_id = ?
     AND is_active = 1`,
    [assigned_to, company_id],
  );

  if (users.length === 0) {
    throw new AppError("Invalid assigned user", 400);
  }
};
//=================================================================
// HELPER FUNCTIONS
//=================================================================

// GET ALL CUSTOMERS
export const getCustomers = async (user) => {
  let query = `
    SELECT
      c.*,
      u.name AS assigned_name
    FROM customers c
    LEFT JOIN users u
      ON c.assigned_to = u.id
      AND c.company_id = u.company_id
    WHERE c.company_id = ?
  `;

  const params = [user.company_id];

  if (user.role === "employee") {
    query += " AND c.assigned_to = ?";
    params.push(user.id);
  }

  query += " ORDER BY c.created_at DESC";

  const [customers] = await db.query(query, params);

  return customers;
};

// GET ONE TASK BY ID
export const getCustomerById = async (id, user) => {
  let query = `
    SELECT
      c.*,
      u.name AS assigned_name
    FROM customers c
    LEFT JOIN users u
      ON c.assigned_to = u.id
      AND c.company_id = u.company_id
    WHERE c.id = ?
      AND c.company_id = ?
  `;

  const params = [id, user.company_id];

  if (user.role === "employee") {
    query += " AND c.assigned_to = ?";
    params.push(user.id);
  }

  const [customers] = await db.query(query, params);

  if (customers.length === 0) {
    throw new AppError("Customer not found", 404);
  }

  return customers[0];
};

export const getCustomerDetails = async (id, user) => {
  await getCustomerById(id, user);

  const [tasks, deals, notes, activities] = await Promise.all([
    getTasks(user, id),
    getDeals(user, id),
    getNotes(user, id),
    getActivities(user, id),
  ]);

  // Recheck access before returning in case the customer was reassigned.
  const customer = await getCustomerById(id, user);

  return {
    customer,
    stats: {
      tasks: tasks.length,
      deals: deals.length,
      notes: notes.length,
      activities: activities.length,
    },
    tasks,
    deals,
    notes,
    activities,
  };
};

// CREATE A CUSTOMER
export const createCustomer = async (data, user) => {
  const assigned_to =
    user.role === "employee" ? user.id : (data.assigned_to ?? null);

  await validateAssignee(assigned_to, user.company_id);

  const [result] = await db.query(
    `INSERT INTO customers (
      company_id,
      assigned_to,
      first_name,
      last_name,
      email,
      phone,
      company,
      city,
      address,
      status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      user.company_id,
      assigned_to,
      data.first_name,
      data.last_name,
      data.email ?? null,
      data.phone ?? null,
      data.company ?? null,
      data.city ?? null,
      data.address ?? null,
      data.status ?? "lead",
    ],
  );

  return await getCustomerById(result.insertId, user);
};

// UPDATE TASK
export const updateCustomer = async (id, data, user) => {
  const customer = await getCustomerById(id, user);

  const assigned_to =
    user.role === "employee"
      ? customer.assigned_to
      : (data.assigned_to ?? null);

  await validateAssignee(assigned_to, user.company_id);

  let query = `
    UPDATE customers
    SET
      assigned_to = ?,
      first_name = ?,
      last_name = ?,
      email = ?,
      phone = ?,
      company = ?,
      city = ?,
      address = ?,
      status = ?
    WHERE id = ?
    AND company_id = ?
  `;

  const params = [
    assigned_to,
    data.first_name,
    data.last_name,
    data.email ?? null,
    data.phone ?? null,
    data.company ?? null,
    data.city ?? null,
    data.address ?? null,
    data.status,
    id,
    user.company_id,
  ];

  if (user.role === "employee") {
    query += " AND assigned_to = ?";
    params.push(user.id);
  }

  await db.query(query, params);

  return await getCustomerById(id, user);
};

// MARK THE CUSTOMER AS INACTIVE OR DELETE
export const deleteCustomer = async (id, user) => {
  if (user.role !== "admin") {
    throw new AppError("Access denied", 403);
  }

  await getCustomerById(id, user);

  const [dependencies] = await db.query(
    `SELECT
      (SELECT COUNT(*) FROM tasks
        WHERE customer_id = ? AND company_id = ?) AS tasks,

      (SELECT COUNT(*) FROM deals
        WHERE customer_id = ? AND company_id = ?) AS deals,

      (SELECT COUNT(*) FROM notes
        WHERE customer_id = ? AND company_id = ?) AS notes,

      (SELECT COUNT(*) FROM activities
        WHERE customer_id = ? AND company_id = ?) AS activities`,
    [
      id,
      user.company_id,
      id,
      user.company_id,
      id,
      user.company_id,
      id,
      user.company_id,
    ],
  );

  const { tasks, deals, notes, activities } = dependencies[0];

  if (tasks > 0 || deals > 0 || notes > 0 || activities > 0) {
    throw new AppError(
      "Customer has related records. Mark them as inactive instead.",
      409,
    );
  }

  try {
    const [result] = await db.query(
      `DELETE FROM customers
     WHERE id = ? AND company_id = ?`,
      [id, user.company_id],
    );

    if (result.affectedRows === 0) {
      throw new AppError("Customer not found", 404);
    }
  } catch (error) {
    if (error.code === "ER_ROW_IS_REFERENCED_2" || error.errno === 1451) {
      throw new AppError(
        "Customer has related records. Mark them as inactive instead.",
        409,
      );
    }

    throw error;
  }
};

// GET CUSTOMERS FROM OWN COMPANY
export const getCustomerOptions = async (user) => {
  const [employees] = await db.query(
    `SELECT id, name
     FROM users
     WHERE company_id = ?
     AND is_active = 1
     ORDER BY name ASC`,
    [user.company_id],
  );

  return { employees };
};
