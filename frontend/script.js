const API_URL = "http://localhost:3000";

// ============================
// ELEMENTS
// ============================

const authSection = document.querySelector("#authSection");
const notesSection = document.querySelector("#notesSection");

const loginContainer = document.querySelector("#loginContainer");
const signupContainer = document.querySelector("#signupContainer");

const loginForm = document.querySelector("#loginForm");
const signupForm = document.querySelector("#signupForm");

const showSignupButton = document.querySelector("#showSignupButton");
const showLoginButton = document.querySelector("#showLoginButton");

const loginMessage = document.querySelector("#loginMessage");
const signupMessage = document.querySelector("#signupMessage");
const noteMessage = document.querySelector("#noteMessage");

const welcomeMessage = document.querySelector("#welcomeMessage");

const logoutButton = document.querySelector("#logoutButton");

const createNoteForm = document.querySelector("#createNoteForm");

const notesContainer = document.querySelector("#notesContainer");

const refreshButton = document.querySelector("#refreshButton");

// ============================
// LOGIN / SIGNUP SWITCH
// ============================

showSignupButton.addEventListener("click", () => {
  loginContainer.classList.add("hidden");
  signupContainer.classList.remove("hidden");

  loginMessage.textContent = "";
});

showLoginButton.addEventListener("click", () => {
  signupContainer.classList.add("hidden");
  loginContainer.classList.remove("hidden");

  signupMessage.textContent = "";
});

// ============================
// SHOW DASHBOARD
// ============================

function showDashboard() {
  authSection.classList.add("hidden");
  notesSection.classList.remove("hidden");

  const user = JSON.parse(localStorage.getItem("user"));

  if (user) {
    welcomeMessage.textContent = `Welcome, ${user.name}`;
  }

  displayNotes();
}

// ============================
// SHOW AUTH SECTION
// ============================

function showAuth() {
  notesSection.classList.add("hidden");
  authSection.classList.remove("hidden");
}

// ============================
// LOGIN
// ============================

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document.querySelector("#loginEmail").value;
  const password = document.querySelector("#loginPassword").value;

  loginMessage.textContent = "";

  try {
    const response = await fetch(`${API_URL}/login`, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      loginMessage.textContent = data.message;
      return;
    }

    // Store JWT
    localStorage.setItem("token", data.token);

    // Store user
    localStorage.setItem("user", JSON.stringify(data.user));

    loginForm.reset();

    showDashboard();
  } catch (err) {
    console.error(err);

    loginMessage.textContent = "Unable to connect to server";
  }
});

// ============================
// SIGNUP
// ============================

signupForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = document.querySelector("#signupName").value;
  const email = document.querySelector("#signupEmail").value;
  const password = document.querySelector("#signupPassword").value;

  signupMessage.textContent = "";

  try {
    const response = await fetch(`${API_URL}/signup`, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        name,
        email,
        password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      signupMessage.textContent = data.message;
      return;
    }

    signupForm.reset();

    signupMessage.textContent = "Account created successfully!";

    // Switch back to login after signup
    setTimeout(() => {
      signupContainer.classList.add("hidden");
      loginContainer.classList.remove("hidden");

      signupMessage.textContent = "";
    }, 1000);
  } catch (err) {
    console.error(err);

    signupMessage.textContent = "Unable to connect to server";
  }
});

// ============================
// GET TOKEN
// ============================

function getToken() {
  return localStorage.getItem("token");
}

// ============================
// GET ALL NOTES
// ============================

async function getNotes() {
  const token = getToken();

  if (!token) {
    return [];
  }

  try {
    const response = await fetch(`${API_URL}/getNotes`, {
      method: "GET",

      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      console.error(data.message);
      return [];
    }

    return data.notes;
  } catch (err) {
    console.error(err);

    return [];
  }
}

// ============================
// DISPLAY NOTES
// ============================

async function displayNotes() {
  if (!notesContainer) {
    return;
  }

  notesContainer.innerHTML = "<p>Loading notes...</p>";

  const notes = await getNotes();

  notesContainer.innerHTML = "";

  if (notes.length === 0) {
    notesContainer.innerHTML = "<p>No notes yet.</p>";
    return;
  }

  notes.forEach((note) => {
    const noteElement = document.createElement("div");

    noteElement.classList.add("note");

    noteElement.innerHTML = `
      <h3>${note.title}</h3>

      <p>${note.content}</p>

      <div class="note-buttons">

        <button
          class="edit-button"
          data-id="${note._id}"
        >
          Edit
        </button>

        <button
          class="delete-button"
          data-id="${note._id}"
        >
          Delete
        </button>

      </div>
    `;

    notesContainer.appendChild(noteElement);
  });
}

// ============================
// GET ONE NOTE
// ============================

async function getNote(id) {
  const token = getToken();

  if (!token) {
    return null;
  }

  try {
    const response = await fetch(`${API_URL}/getNote/${id}`, {
      method: "GET",

      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      console.error(data.message);
      return null;
    }

    return data.note;
  } catch (err) {
    console.error(err);

    return null;
  }
}

// ============================
// CREATE NOTE
// ============================

createNoteForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const title = document.querySelector("#noteTitle").value;
  const content = document.querySelector("#noteContent").value;

  const token = getToken();

  if (!token) {
    return;
  }

  noteMessage.textContent = "";

  try {
    const response = await fetch(`${API_URL}/createNote`, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",

        Authorization: `Bearer ${token}`,
      },

      body: JSON.stringify({
        title,
        content,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      noteMessage.textContent = data.message;
      return;
    }

    createNoteForm.reset();

    noteMessage.textContent = "Note created successfully!";

    // Refresh notes
    displayNotes();
  } catch (err) {
    console.error(err);

    noteMessage.textContent = "Unable to create note";
  }
});

// ============================
// UPDATE NOTE
// ============================

async function updateNote(id, title, content) {
  const token = getToken();

  if (!token) {
    return;
  }

  try {
    const response = await fetch(`${API_URL}/updateNote/${id}`, {
      method: "PUT",

      headers: {
        "Content-Type": "application/json",

        Authorization: `Bearer ${token}`,
      },

      body: JSON.stringify({
        title,
        content,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message);
      return;
    }

    displayNotes();
  } catch (err) {
    console.error(err);

    alert("Unable to update note");
  }
}

// ============================
// DELETE NOTE
// ============================

async function deleteNote(id) {
  const token = getToken();

  if (!token) {
    return;
  }

  try {
    const response = await fetch(`${API_URL}/deleteNote/${id}`, {
      method: "DELETE",

      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message);
      return;
    }

    displayNotes();
  } catch (err) {
    console.error(err);

    alert("Unable to delete note");
  }
}

// ============================
// NOTE BUTTON EVENTS
// ============================

notesContainer.addEventListener("click", async (event) => {
  // EDIT
  if (event.target.classList.contains("edit-button")) {
    const id = event.target.dataset.id;

    const note = await getNote(id);

    if (!note) {
      return;
    }

    const newTitle = prompt("Enter new title:", note.title);

    if (newTitle === null) {
      return;
    }

    const newContent = prompt("Enter new content:", note.content);

    if (newContent === null) {
      return;
    }

    await updateNote(id, newTitle, newContent);
  }

  // DELETE
  if (event.target.classList.contains("delete-button")) {
    const id = event.target.dataset.id;

    const confirmed = confirm("Are you sure you want to delete this note?");

    if (!confirmed) {
      return;
    }

    await deleteNote(id);
  }
});

// ============================
// REFRESH NOTES
// ============================

refreshButton.addEventListener("click", () => {
  displayNotes();
});

// ============================
// LOGOUT
// ============================

logoutButton.addEventListener("click", () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  showAuth();

  loginForm.reset();

  loginMessage.textContent = "You have been logged out.";
});

// ============================
// CHECK LOGIN ON PAGE LOAD
// ============================

const token = getToken();

if (token) {
  showDashboard();
} else {
  showAuth();
}
