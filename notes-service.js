const pool = require("./db");

async function addNote(title, body) {
  try {
    const result = await pool.query(
      "INSERT INTO notes (title, body) VALUES ($1, $2) RETURNING *",
      [title, body]
    );
    return result.rows[0];
  } catch (err) {
    if (err.code === "23505") {
      throw new Error(`Note with title '${title}' already exists`);
    }
    throw err;
  }
}
