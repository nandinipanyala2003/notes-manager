const form = document.getElementById("noteForm");

const notesDiv = document.getElementById("notes");

async function loadNotes() {

  const res =
  await fetch("/api/notes");

  const notes =
  await res.json();

  notesDiv.innerHTML = "";

  notes.forEach(note => {

    notesDiv.innerHTML += `
<div class="note">
  <h3>${note.title}</h3>

  <p>${note.content}</p>

    <button onclick="editNote(${note.id})">
Edit
</button>

  <button
  onclick="deleteNote(${note.id})">
  Delete
  </button>

</div>
`;
  });
}

loadNotes();

form.addEventListener("submit", async e => {

  e.preventDefault();

  const title =
  document.getElementById("title").value;

  const content =
  document.getElementById("content").value;

  await fetch("/api/notes", {
    method: "POST",
    headers: {
      "Content-Type":
      "application/json"
    },
    body: JSON.stringify({
      title,
      content
    })
  });

  form.reset();

  loadNotes();
});

async function editNote(id){

  const title =
  prompt("Enter New Title");

  const content =
  prompt("Enter New Content");

  if(!title || !content){
    return;
  }

  await fetch(
    `/api/notes/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type":
        "application/json"
      },
      body: JSON.stringify({
        title,
        content
      })
    }
  );

  loadNotes();
}

async function deleteNote(id){

  await fetch(
    `/api/notes/${id}`,
    {
      method: "DELETE"
    }
  );

  loadNotes();
}