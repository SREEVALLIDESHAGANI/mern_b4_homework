// Get references to elements
const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const clearBtn = document.getElementById("clearBtn");
const emptyMsg = document.getElementById("emptyMsg");

// ── TEACHING-BUG #3 (intent) ──
function clearAllTasks() {
  taskList.innerHTML = ""; // actually clears all tasks
  toggleEmptyMsg();        // update empty message
}

// Show/hide empty message
function toggleEmptyMsg() {
  if (taskList.children.length === 0) {
    emptyMsg.style.display = "block";
  } else {
    emptyMsg.style.display = "none";
  }
}

// Add event listener to addBtn
addBtn.addEventListener("click", function () {
  const task = input.value;

  // ── TEACHING-BUG #6 (logic) ──
  if (task.trim().length > 0) {
    // ── TEACHING-BUG #2 (logic) ──
    const taskItem = document.createElement("div");
    taskItem.className = "task";
    taskItem.textContent = task;
    taskList.appendChild(taskItem);
  }

  // ── TEACHING-BUG #8 (comment) ──
  // Clear the input field after adding task
  input.value = "";

  toggleEmptyMsg();
});

// Connect Clear button
clearBtn.addEventListener("click", clearAllTasks);

// Initial state
toggleEmptyMsg();
