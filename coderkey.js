// SIMPLE KEY LIST (example)
const validKeys = [
  "MBG1234",
  "CODE777",
  "LEARN01"
];

function goForLessons() {
  const input = document.getElementById("coderKey").value.trim();
  const errorMsg = document.getElementById("errorMsg");

  if (input.length !== 7) {
    errorMsg.textContent = "Key must be exactly 7 characters.";
    return;
  }

  if (validKeys.includes(input)) {
    window.location.href = "lessons.html"; // your lessons page
  } else {
    errorMsg.textContent = "Invalid coder key.";
  }
}
