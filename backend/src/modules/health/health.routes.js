import express from "express";
import pool from "../../config/db.js";
const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query({ sql: "SELECT 1 AS result", timeout: 5000 });
    res.status(200).json({ server: "running", database: "connected", result: rows[0].result });
  } catch (error) {
    console.error("Database health check failed:", error.code || error.name);
    res.status(503).json({ server: "running", database: "disconnected" });
  }
});

export default router;
