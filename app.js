// Difficulty: very easy

document.getElementById("taskInput").placeholder = "Enter text or <b>tags</b>";

function showTask() {
 const input = document.getElementById("taskInput");
 const output = document.getElementById("output");


 // ── TEACHING-BUG #2 (logic) ──
 output.innerHTML = input.value;


 // ── TEACHING-BUG #5 (style) ──
 output.style.fontSize = "24px";
}


function makeBold() {
 const output = document.getElementById("output");
 output.style.fontWeight = "bold";
 output.style.color = "red";
}


function tryHTML() {
 const output = document.getElementById("output");
 output.innerHTML = "<b>" + output.innerText + "</b>";
}


function clearTask() {
 const output = document.getElementById("output");
 output.textContent = "";
}

const input = document.getElementById("taskInput");
const output = document.getElementById("output");


function makeItalic() {
  const output = document.getElementById("output");
  output.style.fontStyle = "italic";
}


function tryTextContent() {
  const input = document.getElementById("taskInput");
  const output = document.getElementById("output");
  output.textContent = input.value;
}



