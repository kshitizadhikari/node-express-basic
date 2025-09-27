const pool = require("./db");

async function addNoteDb(title, body) {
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

async function deleteNoteDb(id) {
  try {
    const result = await pool.query("DELETE FROM notes WHERE ID=$1", [id]);

    return result.rowCount > 0;
  } catch (err) {
    console.log("Error deleting note", err.message);
    throw err;
  }
}

async function getNotesDb() {
  try {
    const result = await pool.query("SELECT * from notes ORDER BY id ASC");
    return result.rows;
  } catch (err) {
    console.log("Error fetching notes", err.message);
    throw err;
  }
}

async function getNoteDb(id) {
  try {
    const result = await pool.query("SELECT * from notes WHERE ID = $1", [id]);
    return result.rows[0] || null;
  } catch (err) {
    console.log("Error fetching note:", err.message);
    throw err;
  }
}

async function updateNoteDb(id, title, body) {
  try {
    const intId = parseInt(id);
    const result = await pool.query(
      "UPDATE notes SET title = $1, body = $2 WHERE id = $3 RETURNING *",
      [title, body, intId]
    );

    if (result.rowCount === 0) {
      return null; // note not found
    }
    return result.rows[0];
  } catch (err) {
    console.log("Error updating note:", err.message);
    throw err;
  }
}

module.exports = {
  addNoteDb,
  deleteNoteDb,
  getNotesDb,
  getNoteDb,
  updateNoteDb,
};
