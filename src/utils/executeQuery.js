// utils/ExecuteQuery.js
import pool from "../config/db.js";

const ExecuteQuery = async (query, params = []) => {
  try {
    const result = await pool.query(query, params);
    return {
      rows: result.rows,
      rowCount: result.rowCount,
      data: result.rows, // alias if you prefer
    };
  } catch (error) {
    console.error("Query error:", error);
    throw error; // let caller handle it
  }
};

export default ExecuteQuery;
