import express from "express";
import pool from "../../config/db.js";
const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT 1 AS result");

    res.status(200).json({
      server: "running",
      database: "connected",
      result: rows[0].result,
    });
  } catch (error) {
    console.error("Database connection error:", error.message);

    res.status(500).json({
      server: "running",
      database: "disconnected",
      error: error.message,
    });
  }
});

export default router;
