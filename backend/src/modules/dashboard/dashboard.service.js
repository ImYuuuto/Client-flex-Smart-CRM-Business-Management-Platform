import db from "../../config/db.js";

const CUSTOMER_STATUSES = ["lead", "prospect", "customer", "inactive"];
const DEAL_STAGES = [
  "new_lead",
  "contacted",
  "proposal_sent",
  "negotiation",
  "won",
  "lost",
];
const ACTIVITY_TYPES = ["call", "email", "meeting", "other"];

const toNumber = (value) => Number(value ?? 0);
const toEpoch = (date) => Math.floor(date.getTime() / 1000);
const toSqlDate = (date) => date.toISOString().slice(0, 19).replace("T", " ");

const percentage = (part, total) => {
  if (total === 0) return 0;
  return Math.round((part / total) * 1000) / 10;
};

// Build the UTC date boundaries once, then reuse them in every query.
const getPeriod = (selectedPeriod) => {
  const now = new Date();
  const today = new Date(now.toISOString().slice(0, 10) + "T00:00:00Z");
  const days = { "7d": 7, "30d": 30, "90d": 90 };
  const monthly = selectedPeriod === "all";

  let start = null;
  let trendStart = new Date(today);

  if (monthly) {
    // All-time totals are unrestricted; charts show the latest 24 months.
    trendStart.setUTCDate(1);
    trendStart.setUTCMonth(trendStart.getUTCMonth() - 23);
  } else {
    start = new Date(today);
    start.setUTCDate(start.getUTCDate() - days[selectedPeriod] + 1);
    trendStart = new Date(start);
  }

  return {
    now,
    today: today.toISOString().slice(0, 10),
    start,
    trendStart,
    monthly,
    format: monthly ? "%Y-%m" : "%Y-%m-%d",
    startEpoch: start ? toEpoch(start) : null,
    endEpoch: toEpoch(now),
    startDateTime: start ? toSqlDate(start) : null,
    endDateTime: toSqlDate(now),
  };
};

// The database only returns categories with records.
const fillCategories = (categories, rows) =>
  categories.map((name) => {
    const row = rows.find((item) => item.name === name);
    return { name, count: row ? toNumber(row.count) : 0 };
  });

// Add days/months with no records so the chart has no missing dates.
const fillTrend = (rows, period) => {
  const result = [];
  const date = new Date(period.trendStart);

  while (date <= period.now) {
    const bucket = date.toISOString().slice(0, period.monthly ? 7 : 10);
    const row = rows.find((item) => item.bucket === bucket);

    result.push({ date: bucket, count: row ? toNumber(row.count) : 0 });

    if (period.monthly) {
      date.setUTCMonth(date.getUTCMonth() + 1);
    } else {
      date.setUTCDate(date.getUTCDate() + 1);
    }
  }

  return result;
};

// CUSTOMERS

const getCustomers = async (user, period) => {
  const employeeFilter =
    user.role === "employee" ? " AND c.assigned_to = ?" : "";
  const params = [user.company_id];
  if (user.role === "employee") params.push(user.id);

  const [rows] = await db.query(
    `SELECT c.status AS name, COUNT(*) AS count,
       SUM(CASE
         WHEN (? IS NULL OR UNIX_TIMESTAMP(c.created_at) >= ?)
           AND UNIX_TIMESTAMP(c.created_at) <= ?
         THEN 1 ELSE 0
       END) AS new_count
     FROM customers c
     WHERE c.company_id = ?${employeeFilter}
     GROUP BY c.status`,
    [period.startEpoch, period.startEpoch, period.endEpoch, ...params],
  );

  // Convert the TIMESTAMP instant to a UTC calendar bucket.
  const [trendRows] = await db.query(
    `SELECT DATE_FORMAT(
       TIMESTAMPADD(SECOND, UNIX_TIMESTAMP(c.created_at), '1970-01-01 00:00:00'),
       ?
     ) AS bucket, COUNT(*) AS count
     FROM customers c
     WHERE c.company_id = ?${employeeFilter}
       AND UNIX_TIMESTAMP(c.created_at) >= ?
       AND UNIX_TIMESTAMP(c.created_at) <= ?
     GROUP BY bucket
     ORDER BY bucket`,
    [period.format, ...params, toEpoch(period.trendStart), period.endEpoch],
  );

  let total = 0;
  let newCount = 0;

  for (const row of rows) {
    total += toNumber(row.count);
    newCount += toNumber(row.new_count);
  }

  return {
    total,
    newCount,
    statuses: fillCategories(CUSTOMER_STATUSES, rows),
    trend: fillTrend(trendRows, period),
  };
};

// TASKS

const getTasks = async (user, period) => {
  const isEmployee = user.role === "employee";
  const employeeFilter = isEmployee ? " AND t.assigned_to = ?" : "";
  const customerFilter = isEmployee ? " AND c.assigned_to = ?" : "";
  const params = [user.company_id];
  if (isEmployee) params.push(user.id);

  const [rows] = await db.query(
    `SELECT COUNT(*) AS total,
       SUM(t.status = 'pending') AS pending,
       SUM(t.status = 'completed') AS completed,
       SUM(t.status = 'pending' AND t.due_date < ?) AS overdue
     FROM tasks t
     WHERE t.company_id = ?${employeeFilter}`,
    [period.today, ...params],
  );

  // An employee can see their assigned task, but only see the linked
  // customer's name and ID if that customer is also assigned to them.
  const upcomingParams = [];
  if (isEmployee) upcomingParams.push(user.id);
  upcomingParams.push(...params, period.today);

  const [upcoming] = await db.query(
    `SELECT t.id, t.title, t.priority, DATE_FORMAT(t.due_date, '%Y-%m-%d') AS due_date,
       c.id AS customer_id, CONCAT(c.first_name, ' ', c.last_name) AS customer_name
     FROM tasks t
     LEFT JOIN customers c
       ON c.id = t.customer_id AND c.company_id = t.company_id${customerFilter}
     WHERE t.company_id = ?${employeeFilter}
       AND t.status = 'pending' AND t.due_date >= ?
     ORDER BY t.due_date ASC, t.id ASC
     LIMIT 5`,
    upcomingParams,
  );

  const total = toNumber(rows[0].total);
  const completed = toNumber(rows[0].completed);

  return {
    total,
    completed,
    pending: toNumber(rows[0].pending),
    overdue: toNumber(rows[0].overdue),
    completionRate: percentage(completed, total),
    upcoming,
  };
};

// DEALS

const getDeals = async (user, period) => {
  const employeeFilter =
    user.role === "employee" ? " AND d.assigned_to = ?" : "";
  const params = [user.company_id];
  if (user.role === "employee") params.push(user.id);

  const [rows] = await db.query(
    `SELECT d.stage AS name, COUNT(*) AS count, SUM(d.value) AS value
     FROM deals d
     WHERE d.company_id = ?${employeeFilter}
     GROUP BY d.stage`,
    params,
  );

  const [closedRows] = await db.query(
    `SELECT SUM(d.stage = 'won') AS won, SUM(d.stage = 'lost') AS lost,
       SUM(CASE WHEN d.stage = 'won' THEN d.value ELSE 0 END) AS won_value
     FROM deals d
     WHERE d.company_id = ?${employeeFilter}
       AND d.stage IN ('won', 'lost')
       AND (? IS NULL OR UNIX_TIMESTAMP(d.closed_at) >= ?)
       AND UNIX_TIMESTAMP(d.closed_at) <= ?`,
    [...params, period.startEpoch, period.startEpoch, period.endEpoch],
  );

  let total = 0;
  let won = 0;
  let lost = 0;
  let pipelineValue = 0;

  for (const row of rows) {
    const count = toNumber(row.count);
    total += count;

    if (row.name === "won") {
      won = count;
    } else if (row.name === "lost") {
      lost = count;
    } else {
      pipelineValue += toNumber(row.value);
    }
  }

  const periodWon = toNumber(closedRows[0].won);
  const periodLost = toNumber(closedRows[0].lost);

  return {
    total,
    open: total - won - lost,
    won,
    lost,
    pipelineValue: Number(pipelineValue.toFixed(2)),
    wonValue: toNumber(closedRows[0].won_value),
    winRate: percentage(periodWon, periodWon + periodLost),
    stages: fillCategories(DEAL_STAGES, rows),
  };
};

// NOTES

const getNotes = async (user) => {
  const employeeFilter =
    user.role === "employee" ? " AND c.assigned_to = ?" : "";
  const params = [user.company_id];
  if (user.role === "employee") params.push(user.id);

  const [rows] = await db.query(
    `SELECT COUNT(*) AS total
     FROM notes n
     INNER JOIN customers c
       ON c.id = n.customer_id AND c.company_id = n.company_id
     WHERE n.company_id = ?${employeeFilter}`,
    params,
  );

  return { total: toNumber(rows[0].total) };
};

// ACTIVITIES

const getActivities = async (user, period) => {
  const employeeFilter =
    user.role === "employee" ? " AND c.assigned_to = ?" : "";
  const params = [user.company_id];
  if (user.role === "employee") params.push(user.id);

  // Unlike created_at, activity_date is already stored as a UTC DATETIME.
  const [rows] = await db.query(
    `SELECT a.type AS name, COUNT(*) AS total,
       SUM(CASE
         WHEN (? IS NULL OR a.activity_date >= ?)
           AND a.activity_date <= ?
         THEN 1 ELSE 0
       END) AS count
     FROM activities a
     INNER JOIN customers c
       ON c.id = a.customer_id AND c.company_id = a.company_id
     WHERE a.company_id = ?${employeeFilter}
     GROUP BY a.type`,
    [period.startDateTime, period.startDateTime, period.endDateTime, ...params],
  );

  const [trendRows] = await db.query(
    `SELECT DATE_FORMAT(a.activity_date, ?) AS bucket, COUNT(*) AS count
     FROM activities a
     INNER JOIN customers c
       ON c.id = a.customer_id AND c.company_id = a.company_id
     WHERE a.company_id = ?${employeeFilter}
       AND a.activity_date >= ?
       AND a.activity_date <= ?
     GROUP BY bucket
     ORDER BY bucket`,
    [
      period.format,
      ...params,
      toSqlDate(period.trendStart),
      period.endDateTime,
    ],
  );

  const [recent] = await db.query(
    `SELECT a.id, a.title, a.type, a.customer_id,
       DATE_FORMAT(a.activity_date, '%Y-%m-%dT%H:%i:%sZ') AS activity_date,
       CONCAT(c.first_name, ' ', c.last_name) AS customer_name,
       u.name AS author_name
     FROM activities a
     INNER JOIN customers c
       ON c.id = a.customer_id AND c.company_id = a.company_id
     INNER JOIN users u
       ON u.id = a.user_id AND u.company_id = a.company_id
     WHERE a.company_id = ?${employeeFilter}
     ORDER BY a.activity_date DESC, a.id DESC
     LIMIT 5`,
    params,
  );

  let total = 0;
  let periodCount = 0;

  for (const row of rows) {
    total += toNumber(row.total);
    periodCount += toNumber(row.count);
  }

  return {
    total,
    periodCount,
    types: fillCategories(ACTIVITY_TYPES, rows),
    trend: fillTrend(trendRows, period),
    recent,
  };
};

// EMPLOYEES (ADMIN ONLY)

const getEmployees = async (user) => {
  const [rows] = await db.query(
    `SELECT COUNT(*) AS total, SUM(is_active = 1) AS active,
       SUM(is_active = 0) AS inactive
     FROM users
     WHERE company_id = ? AND role = 'employee'`,
    [user.company_id],
  );

  return {
    total: toNumber(rows[0].total),
    active: toNumber(rows[0].active),
    inactive: toNumber(rows[0].inactive),
  };
};

const getCompany = async (user) => {
  const [rows] = await db.query("SELECT name FROM companies WHERE id = ?", [
    user.company_id,
  ]);
  return rows[0] || {};
};

// DASHBOARD

export const getDashboard = async (selectedPeriod, user) => {
  const period = getPeriod(selectedPeriod);

  // These independent queries can run concurrently.
  const [company, customers, tasks, deals, notes, activities, employees] =
    await Promise.all([
      getCompany(user),
      getCustomers(user, period),
      getTasks(user, period),
      getDeals(user, period),
      getNotes(user),
      getActivities(user, period),
      user.role === "admin" ? getEmployees(user) : null,
    ]);

  const data = {
    company,
    period: selectedPeriod,
    asOf: period.now.toISOString(),
    periodStart: period.start ? period.start.toISOString() : null,
    trendGranularity: period.monthly ? "month" : "day",
    trendStart: period.trendStart.toISOString(),
    customers,
    tasks,
    deals,
    notes,
    activities,
  };

  if (user.role === "admin") data.employees = employees;

  return data;
};
