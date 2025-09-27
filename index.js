const {
  addNote,
  loadNotes,
  listNotes,
  readNote,
  deleteNote,
  updateNote,
} = require("../notes-app/notes");

const express = require("express");
const app = express();
const PORT = 3000;
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello from express");
});

app.listen(PORT, () => {
  console.log(`Server running at 'http://localhost:${PORT}'`);
});

app.get("/notes", async (req, res) => {
  try {
    const notes = await loadNotes();
    res.json(notes);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error loading notes", error: err.message });
  }
});

app.post("/note", async (req, res) => {
  const { title, body } = req.body;
  if (!title || !body) {
    res.status(500).json({ message: "Title and body are requried" });
  }

  await addNote(title, body);
  res.status(201).json({ title: title, body: body });
});

app.delete("/note/:title", async (req, res) => {
  const title = req.params.title.toLowerCase();
  const val = await deleteNote(title);
  if (val) {
    res.json({ message: "Note deleted successfully." });
  } else {
    res.json({ message: "Failed to delete note" });
  }
});

app.put("/note/:title", async (req, res) => {
  try {
    if (!req.body || !req.body.body) {
      return res
        .status(400)
        .json({ message: "Request body must include 'body' field." });
    }

    const title = req.params.title; 
    const newBody = req.body.body; 

    const val = await updateNote(title, newBody);

    if (val) {
      res.json({ message: "Note updated successfully." });
    } else {
      res.status(404).json({ message: `Note '${title}' not found.` });
    }
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error updating note", error: err.message });
  }
});
