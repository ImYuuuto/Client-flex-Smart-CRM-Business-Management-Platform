import db from "../../config/db.js";
import AppError from "../../utils/AppError.js";
// GET ALL TASKS
export const getTasks = async (user, customerId = null) => {
  let query = `
    SELECT
      t.*,
      u.name AS assigned_name,
      ${user.role === "employee"
        ? "CASE WHEN c.assigned_to = t.assigned_to THEN CONCAT(c.first_name, ' ', c.last_name) END"
        : "CONCAT(c.first_name, ' ', c.last_name)"} AS customer_name
    FROM tasks t
    INNER JOIN users u
      ON t.assigned_to = u.id
      AND t.company_id = u.company_id
    LEFT JOIN customers c
      ON t.customer_id = c.id
      AND t.company_id = c.company_id
    WHERE t.company_id = ?
  `;

  const params = [user.company_id];

  if (user.role === "employee") {
    query += " AND t.assigned_to = ?";
    params.push(user.id);
  }

  if (customerId != null) {
    query += " AND t.customer_id = ? AND c.id IS NOT NULL";
    params.push(customerId);
    if (user.role === "employee") {
      query += " AND c.assigned_to = ?";
      params.push(user.id);
    }
  }

  query += " ORDER BY t.created_at DESC";

  const [tasks] = await db.query(query, params);

  return tasks;
};

// GET TASK BY ID
export const getTaskById = async (id, user) => {
  let query = `
    SELECT
      t.*,
      u.name AS assigned_name,
      ${user.role === "employee"
        ? "CASE WHEN c.assigned_to = t.assigned_to THEN CONCAT(c.first_name, ' ', c.last_name) END"
        : "CONCAT(c.first_name, ' ', c.last_name)"} AS customer_name
    FROM tasks t
    INNER JOIN users u
      ON t.assigned_to = u.id
      AND t.company_id = u.company_id
    LEFT JOIN customers c
      ON t.customer_id = c.id
      AND t.company_id = c.company_id
    WHERE t.id = ?
      AND t.company_id = ?
  `;

  const params = [id, user.company_id];

  if (user.role === "employee") {
    query += " AND t.assigned_to = ?";
    params.push(user.id);
  }

  const [tasks] = await db.query(query, params);

  if (tasks.length === 0) {
    throw new AppError("Task not found", 404);
  }

  return tasks[0];
};

//This prevents an admin from assigning
//  a task to a user from another company or to a disabled account.
const validateAssignee = async (assignedTo, companyId) => {
  const [users] = await db.query(
    `SELECT id FROM users
     WHERE id = ?
     AND company_id = ?
     AND is_active = 1`,
    [assignedTo, companyId],
  );

  if (users.length === 0) {
    throw new AppError("Invalid assigned user", 400);
  }
};

//
const validateCustomer = async (customerId, companyId) => {
  if (customerId == null) return;

  const [customers] = await db.query(
    `SELECT id FROM customers
     WHERE id = ?
     AND company_id = ?`,
    [customerId, companyId],
  );

  if (customers.length === 0) {
    throw new AppError("Invalid customer", 400);
  }
};

// CREATE A TASK
export const createTask = async (data, user) => {
  const {
    title,
    description = null,
    assigned_to,
    customer_id = null,
    priority = "medium",
    due_date = null,
  } = data;

  const companyId = user.company_id;

  await validateAssignee(assigned_to, companyId);
  await validateCustomer(customer_id, companyId);

  const [result] = await db.query(
    `INSERT INTO tasks (
      company_id,
      title,
      description,
      assigned_to,
      customer_id,
      priority,
      status,
      due_date
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      companyId,
      title,
      description,
      assigned_to,
      customer_id,
      priority,
      "pending",
      due_date,
    ],
  );

  return await getTaskById(result.insertId, user);
};

// UPDATE TASK
export const updateTask = async (id, data, user) => {
  const {
    title,
    description = null,
    assigned_to,
    customer_id = null,
    priority,
    due_date = null,
  } = data;

  const companyId = user.company_id;

  // Verify that the task exists and belongs to the company
  await getTaskById(id, user);

  // Validate related records
  await validateAssignee(assigned_to, companyId);
  await validateCustomer(customer_id, companyId);

  // Update the task
  await db.query(
    `UPDATE tasks
     SET
       title = ?,
       description = ?,
       assigned_to = ?,
       customer_id = ?,
       priority = ?,
       due_date = ?
     WHERE id = ?
       AND company_id = ?`,
    [
      title,
      description,
      assigned_to,
      customer_id,
      priority,
      due_date,
      id,
      companyId,
    ],
  );

  return await getTaskById(id, user);
};

// DELETE A TASK

export const deleteTask = async (id, user) => {
  const [result] = await db.query(
    `DELETE FROM tasks
     WHERE id = ?
     AND company_id = ?`,
    [id, user.company_id],
  );

  if (result.affectedRows === 0) {
    throw new AppError("Task not found", 404);
  }
};

// UPDATE TASK STATUS
export const updateTaskStatus = async (id, status, user) => {
  let query = `
    UPDATE tasks
    SET status = ?
    WHERE id = ?
    AND company_id = ?
  `;

  const params = [status, id, user.company_id];

  if (user.role === "employee") {
    query += " AND assigned_to = ?";
    params.push(user.id);
  }

  await db.query(query, params);

  return await getTaskById(id, user);
};

export const getTaskOptions = async (user) => {
  const [employees] = await db.query(
    `SELECT id, name
     FROM users
     WHERE company_id = ?
     AND is_active = 1
     ORDER BY name ASC`,
    [user.company_id],
  );

  const [customers] = await db.query(
    `SELECT id, CONCAT(first_name, ' ', last_name) AS name, company
     FROM customers
     WHERE company_id = ?
     ORDER BY name ASC`,
    [user.company_id],
  );

  return {
    employees,
    customers,
  };
};

