import db from "../../config/db.js";
import AppError from "../../utils/AppError.js";

const dealFields = (user) => `
  d.id,
  d.company_id,
  d.customer_id,
  d.assigned_to,
  d.title,
  d.description,
  d.value,
  d.stage,
  d.expected_close_date,
  d.closed_at,
  d.created_at,
  d.updated_at,
  ${user.role === "employee"
    ? "CASE WHEN c.assigned_to = d.assigned_to THEN CONCAT(c.first_name, ' ', c.last_name) END"
    : "CONCAT(c.first_name, ' ', c.last_name)"} AS customer_name,
  u.name AS assigned_name
`;

const dealJoins = `
  FROM deals d
  INNER JOIN customers c
    ON d.customer_id = c.id
    AND d.company_id = c.company_id
  INNER JOIN users u
    ON d.assigned_to = u.id
    AND d.company_id = u.company_id
`;

// GET ALL DEALS

export const getDeals = async (user, customerId = null) => {
  let query = `
    SELECT ${dealFields(user)}
    ${dealJoins}
    WHERE d.company_id = ?
  `;

  const params = [user.company_id];

  if (user.role === "employee") {
    query += " AND d.assigned_to = ?";
    params.push(user.id);
  }

  if (customerId != null) {
    query += " AND d.customer_id = ? AND c.id IS NOT NULL";
    params.push(customerId);
    if (user.role === "employee") {
      query += " AND c.assigned_to = ?";
      params.push(user.id);
    }
  }

  query += " ORDER BY d.created_at DESC";

  const [rows] = await db.query(query, params);

  return rows;
};

// GET DEAL BY ID
export const getDealById = async (id, user) => {
  let query = `
    SELECT ${dealFields(user)}
    ${dealJoins}
    WHERE d.id = ?
    AND d.company_id = ?
  `;

  const params = [id, user.company_id];

  if (user.role === "employee") {
    query += " AND d.assigned_to = ?";
    params.push(user.id);
  }

  const [rows] = await db.query(query, params);

  if (!rows.length) {
    throw new AppError("Deal not found", 404);
  }

  return rows[0];
};

//Customer validation
const validateCustomer = async (customerId, user) => {
  let query = `
    SELECT id
    FROM customers
    WHERE id = ?
    AND company_id = ?
  `;

  const params = [customerId, user.company_id];

  if (user.role === "employee") {
    query += " AND assigned_to = ?";
    params.push(user.id);
  }

  const [rows] = await db.query(query, params);

  if (!rows.length) {
    throw new AppError("Invalid customer", 400);
  }
};

// Assigne validation
const validateAssignee = async (assignedTo, companyId) => {
  const [rows] = await db.query(
    `SELECT id
     FROM users
     WHERE id = ?
     AND company_id = ?
     AND is_active = 1`,
    [assignedTo, companyId],
  );

  if (!rows.length) {
    throw new AppError("Invalid or inactive assignee", 400);
  }
};

// CREATE NEW DEAL
export const createDeal = async (data, user) => {
  await validateCustomer(data.customer_id, user);

  const assignedTo = user.role === "admin" ? data.assigned_to : user.id;

  if (!assignedTo) {
    throw new AppError("An assignee is required", 400);
  }

  await validateAssignee(assignedTo, user.company_id);

  const [result] = await db.query(
    `INSERT INTO deals (
      company_id,
      customer_id,
      assigned_to,
      title,
      description,
      value,
      expected_close_date
    ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      user.company_id,
      data.customer_id,
      assignedTo,
      data.title,
      data.description ?? null,
      data.value,
      data.expected_close_date ?? null,
    ],
  );

  return await getDealById(result.insertId, user);
};

//UPDATE A DEAL
export const updateDeal = async (id, data, user) => {
  const existingDeal = await getDealById(id, user);

  // Validate customer only when changed
  if (data.customer_id !== existingDeal.customer_id) {
    await validateCustomer(data.customer_id, user);
  }

  // Only administrators can change the assignee
  const assignedTo =
    user.role === "admin"
      ? (data.assigned_to ?? existingDeal.assigned_to)
      : existingDeal.assigned_to;

  // Validate assignee only when changed
  if (assignedTo !== existingDeal.assigned_to) {
    await validateAssignee(assignedTo, user.company_id);
  }

  let query = `
    UPDATE deals
    SET customer_id = ?,
        assigned_to = ?,
        title = ?,
        description = ?,
        value = ?,
        expected_close_date = ?
    WHERE id = ?
    AND company_id = ?
  `;

  const params = [
    data.customer_id,
    assignedTo,
    data.title,
    data.description ?? null,
    data.value,
    data.expected_close_date ?? null,
    id,
    user.company_id,
  ];

  if (user.role === "employee") {
    query += " AND assigned_to = ?";
    params.push(user.id);
  }

  await db.query(query, params);

  return await getDealById(id, user);
};

// CHANGE THE STAGE
export const updateDealStage = async (id, data, user) => {
  await getDealById(id, user);

  let query = `
    UPDATE deals
    SET closed_at = CASE
          WHEN ? IN ('won', 'lost')
            THEN COALESCE(closed_at, CURRENT_TIMESTAMP)
          ELSE NULL
        END,
        stage = ?
    WHERE id = ?
    AND company_id = ?
  `;

  const params = [data.stage, data.stage, id, user.company_id];

  if (user.role === "employee") {
    query += " AND assigned_to = ?";
    params.push(user.id);
  }

  await db.query(query, params);

  return await getDealById(id, user);
};

// DELETE DEAL

export const deleteDeal = async (id, user) => {
  if (user.role !== "admin") {
    throw new AppError("Access denied", 403);
  }

  await getDealById(id, user);

  try {
    const [result] = await db.query(
      `DELETE FROM deals
       WHERE id = ?
       AND company_id = ?`,
      [id, user.company_id],
    );

    if (!result.affectedRows) {
      throw new AppError("Deal not found", 404);
    }
  } catch (error) {
    if (error.code === "ER_ROW_IS_REFERENCED_2") {
      throw new AppError("Cannot delete a deal with related records", 409);
    }

    throw error;
  }
};

// GET DEAL OPTIONS
export const getDealOptions = async (user) => {
  let customerQuery = `
    SELECT id, first_name, last_name, company
    FROM customers
    WHERE company_id = ?
  `;

  const customerParams = [user.company_id];

  if (user.role === "employee") {
    customerQuery += " AND assigned_to = ?";
    customerParams.push(user.id);
  }

  customerQuery += " ORDER BY first_name, last_name";

  const [customers] = await db.query(customerQuery, customerParams);

  let employees = [];

  if (user.role === "admin") {
    const [rows] = await db.query(
      `SELECT id, name, role
       FROM users
       WHERE company_id = ?
       AND is_active = 1
       ORDER BY name`,
      [user.company_id],
    );

    employees = rows;
  }

  return {
    customers,
    employees,
  };
};
