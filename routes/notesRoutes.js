const express = require("express");

const router = express.Router();

const {
  getAllNotes,
  addNote,
  deleteNote,
  updateNote
} = require("../controllers/notesController");

router.get("/", getAllNotes);

router.post("/", addNote);

router.put("/:id", updateNote);

router.delete("/:id", deleteNote);

module.exports = router;