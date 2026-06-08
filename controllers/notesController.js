const {
  getNotes,
  saveNotes
} = require("../services/noteService");

const getAllNotes = (req, res) => {
  res.json(getNotes());
};

const addNote = (req, res) => {
  const { title, content } = req.body;

  const notes = getNotes();

  const newNote = {
    id: Date.now(),
    title,
    content
  };

  notes.push(newNote);

  saveNotes(notes);

  res.json({
    message: "Note Added",
    note: newNote
  });
};

module.exports = {
  getAllNotes,
  addNote
};

const deleteNote = (req, res) => {

  const id = Number(req.params.id);

  let notes = getNotes();

  notes = notes.filter(
    note => note.id !== id
  );

  saveNotes(notes);

  res.json({
    message: "Note Deleted"
  });
};

module.exports = {
  getAllNotes,
  addNote,
  deleteNote
};

const updateNote = (req, res) => {

  const id = Number(req.params.id);

  const { title, content } = req.body;

  const notes = getNotes();

  const note = notes.find(
    note => note.id === id
  );

  if (!note) {
    return res.status(404).json({
      message: "Note Not Found"
    });
  }

  note.title = title;
  note.content = content;

  saveNotes(notes);

  res.json({
    message: "Note Updated",
    note
  });
};

module.exports = {
  getAllNotes,
  addNote,
  deleteNote,
  updateNote
};
