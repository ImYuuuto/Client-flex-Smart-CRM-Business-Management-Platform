import db from "../../config/db.js";
import AppError from "../../utils/AppError.js";

const fields = `
  n.id, n.company_id, n.customer_id, n.user_id,
  n.title, n.content, n.created_at, n.updated_at,
  CONCAT(c.first_name, ' ', c.last_name) AS customer_name,
  u.name AS author_name
`;

const joins = `
  FROM notes n
  INNER JOIN customers c
    ON c.id = n.customer_id AND c.company_id = n.company_id
  INNER JOIN users u
    ON u.id = n.user_id AND u.company_id = n.company_id
`;

const customerScope = (user) =>
  user.role === "employee" ? " AND c.assigned_to = ?" : "";

const scopeParams = (user) => (user.role === "employee" ? [user.id] : []);

const mutationScope = (user) =>
  user.role === "employee" ? " AND c.assigned_to = ? AND n.user_id = ?" : "";

const mutationParams = (user) =>
  user.role === "employee" ? [user.id, user.id] : [];

export const getNotes = async (user, customerId = null) => {
  const [rows] = await db.query(
    `SELECT ${fields} ${joins}
     WHERE n.company_id = ?${customerScope(user)}${customerId != null ? " AND n.customer_id = ?" : ""}
     ORDER BY n.created_at DESC, n.id DESC`,
    [user.company_id, ...scopeParams(user), ...(customerId != null ? [customerId] : [])],
  );
  return rows;
};

export const getNoteById = async (id, user) => {
  const [rows] = await db.query(
    `SELECT ${fields} ${joins}
     WHERE n.id = ? AND n.company_id = ?${customerScope(user)}`,
    [id, user.company_id, ...scopeParams(user)],
  );

  if (!rows.length) throw new AppError("Note not found", 404);
  return rows[0];
};

export const getNoteOptions = async (user) => {
  const [customers] = await db.query(
    `SELECT c.id, c.first_name, c.last_name, c.company
     FROM customers c
     WHERE c.company_id = ?${customerScope(user)}
     ORDER BY c.first_name, c.last_name, c.id`,
    [user.company_id, ...scopeParams(user)],
  );
  return { customers };
};

export const createNote = async (data, user) => {
  // The assignment check and insertion are performed in one statement.
  const [result] = await db.query(
    `INSERT INTO notes (company_id, customer_id, user_id, title, content)
     SELECT c.company_id, c.id, ?, ?, ?
     FROM customers c
     WHERE c.id = ? AND c.company_id = ?${customerScope(user)}`,
    [
      user.id,
      data.title,
      data.content,
      data.customer_id,
      user.company_id,
      ...scopeParams(user),
    ],
  );
  if (!result.affectedRows) throw new AppError("Customer not found", 404);
  return getNoteById(result.insertId, user);
};

const requireOwnership = (note, user) => {
  if (user.role === "employee" && note.user_id !== user.id) {
    throw new AppError("Only the note author can modify this note", 403);
  }
};

export const updateNote = async (id, data, user) => {
  requireOwnership(await getNoteById(id, user), user);

  // Repeat the tenant, assignment and ownership constraints at write time.
  const [result] = await db.query(
    `UPDATE notes n
     INNER JOIN customers c
       ON c.id = n.customer_id AND c.company_id = n.company_id
     SET n.title = ?, n.content = ?
     WHERE n.id = ? AND n.company_id = ?${mutationScope(user)}`,
    [data.title, data.content, id, user.company_id, ...mutationParams(user)],
  );
  if (!result.affectedRows) throw new AppError("Note not found", 404);
  const note = await getNoteById(id, user);
  requireOwnership(note, user);
  return note;
};

export const deleteNote = async (id, user) => {
  requireOwnership(await getNoteById(id, user), user);

  const [result] = await db.query(
    `DELETE n FROM notes n
     INNER JOIN customers c
       ON c.id = n.customer_id AND c.company_id = n.company_id
     WHERE n.id = ? AND n.company_id = ?${mutationScope(user)}`,
    [id, user.company_id, ...mutationParams(user)],
  );
  if (!result.affectedRows) throw new AppError("Note not found", 404);
};
