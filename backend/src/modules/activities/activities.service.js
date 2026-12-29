import db from "../../config/db.js";
import AppError from "../../utils/AppError.js";

const fields = `
  a.id, a.company_id, a.customer_id, a.user_id,
  a.type, a.title, a.description,
  DATE_FORMAT(a.activity_date, '%Y-%m-%dT%H:%i:%sZ') AS activity_date,
  UNIX_TIMESTAMP(a.created_at) AS created_at_epoch,
  UNIX_TIMESTAMP(a.updated_at) AS updated_at_epoch,
  CONCAT(c.first_name, ' ', c.last_name) AS customer_name,
  u.name AS author_name
`;

const joins = `
  FROM activities a
  INNER JOIN customers c
    ON c.id = a.customer_id AND c.company_id = a.company_id
  INNER JOIN users u
    ON u.id = a.user_id AND u.company_id = a.company_id
`;

const customerScope = (user) =>
  user.role === "employee" ? " AND c.assigned_to = ?" : "";

const scopeParams = (user) => (user.role === "employee" ? [user.id] : []);

const mutationScope = (user) =>
  user.role === "employee" ? " AND c.assigned_to = ? AND a.user_id = ?" : "";

const mutationParams = (user) =>
  user.role === "employee" ? [user.id, user.id] : [];

// DATETIME stores UTC wall-clock fields. Avoid implicit driver/session conversions.
const toSqlDate = (value) => value.slice(0, 19).replace("T", " ");
const fromEpoch = (value) =>
  value == null ? null : new Date(Number(value) * 1000).toISOString();

const serialize = ({ created_at_epoch, updated_at_epoch, ...activity }) => ({
  ...activity,
  created_at: fromEpoch(created_at_epoch),
  updated_at: fromEpoch(updated_at_epoch),
});

export const getActivities = async (user, customerId = null) => {
  const [rows] = await db.query(
    `SELECT ${fields} ${joins}
     WHERE a.company_id = ?${customerScope(user)}${customerId != null ? " AND a.customer_id = ?" : ""}
     ORDER BY a.activity_date DESC, a.id DESC`,
    [user.company_id, ...scopeParams(user), ...(customerId != null ? [customerId] : [])],
  );
  return rows.map(serialize);
};

export const getActivityById = async (id, user) => {
  const [rows] = await db.query(
    `SELECT ${fields} ${joins}
     WHERE a.id = ? AND a.company_id = ?${customerScope(user)}`,
    [id, user.company_id, ...scopeParams(user)],
  );
  if (!rows.length) throw new AppError("Activity not found", 404);
  return serialize(rows[0]);
};

export const getActivityOptions = async (user) => {
  const [customers] = await db.query(
    `SELECT c.id, c.first_name, c.last_name, c.company
     FROM customers c
     WHERE c.company_id = ?${customerScope(user)}
     ORDER BY c.first_name, c.last_name, c.id`,
    [user.company_id, ...scopeParams(user)],
  );

  let authors = [];
  if (user.role === "admin") {
    [authors] = await db.query(
      `SELECT u.id, u.name
       FROM users u
       WHERE u.company_id = ?
         AND (u.is_active = 1 OR EXISTS (
           SELECT 1 FROM activities a
           WHERE a.company_id = u.company_id AND a.user_id = u.id
         ))
       ORDER BY u.name, u.id`,
      [user.company_id],
    );
  }
  return { customers, authors };
};

export const createActivity = async (data, user) => {
  // Check customer access in the same statement as the insert.
  const [result] = await db.query(
    `INSERT INTO activities (company_id, customer_id, user_id, type, title, description, activity_date)
     SELECT c.company_id, c.id, ?, ?, ?, ?, ?
     FROM customers c
     WHERE c.id = ? AND c.company_id = ?${customerScope(user)}`,
    [
      user.id, data.type, data.title, data.description, toSqlDate(data.activity_date),
      data.customer_id, user.company_id, ...scopeParams(user),
    ],
  );
  if (!result.affectedRows) throw new AppError("Customer not found", 404);
  return getActivityById(result.insertId, user);
};

const requireOwnership = (activity, user) => {
  if (user.role === "employee" && activity.user_id !== user.id) {
    throw new AppError("Only the activity author can modify this activity", 403);
  }
};

export const updateActivity = async (id, data, user) => {
  requireOwnership(await getActivityById(id, user), user);

  // Repeat authorization at write time; customer and author never change.
  const [result] = await db.query(
    `UPDATE activities a
     INNER JOIN customers c
       ON c.id = a.customer_id AND c.company_id = a.company_id
     SET a.type = ?, a.title = ?, a.description = ?, a.activity_date = ?
     WHERE a.id = ? AND a.company_id = ?${mutationScope(user)}`,
    [
      data.type, data.title, data.description, toSqlDate(data.activity_date),
      id, user.company_id, ...mutationParams(user),
    ],
  );
  if (!result.affectedRows) throw new AppError("Activity not found", 404);
  const activity = await getActivityById(id, user);
  requireOwnership(activity, user);
  return activity;
};

export const deleteActivity = async (id, user) => {
  requireOwnership(await getActivityById(id, user), user);

  const [result] = await db.query(
    `DELETE a FROM activities a
     INNER JOIN customers c
       ON c.id = a.customer_id AND c.company_id = a.company_id
     WHERE a.id = ? AND a.company_id = ?${mutationScope(user)}`,
    [id, user.company_id, ...mutationParams(user)],
  );
  if (!result.affectedRows) throw new AppError("Activity not found", 404);
};
