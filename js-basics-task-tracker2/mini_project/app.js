// Get references once
const input = document.getElementById("noteInput");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const noteList = document.getElementById("noteList");
const emptyMsg = document.getElementById("emptyMsg");

// Show/hide empty message
function toggleEmptyMsg() {
  if (noteList.children.length === 0) {
    emptyMsg.style.display = "block";
  } else {
    emptyMsg.style.display = "none";
  }
}

// Add a note
addBtn.addEventListener("click", function () {
  const text = input.value.trim();

  if (text === "") {
    alert("Please write something before adding!");
    input.focus();
    return;
  }

  const note = document.createElement("div");
  note.className = "note";
  note.textContent = text;
  noteList.appendChild(note);

  input.value = "";     // clear
  input.focus();        // focus again
  toggleEmptyMsg();
});

// Clear all notes
clearBtn.addEventListener("click", function () {
  noteList.innerHTML = "";
  toggleEmptyMsg();
});

// Initial state
toggleEmptyMsg();
