const fs = require("fs");

const FILE_PATH = "./data/notes.json";

function getNotes() {
  const data = fs.readFileSync(FILE_PATH);
  return JSON.parse(data);
}

function saveNotes(notes) {
  fs.writeFileSync(FILE_PATH, JSON.stringify(notes, null, 2));
}

module.exports = {
  getNotes,
  saveNotes
};