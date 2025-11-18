const form = document.getElementById("contactForm");
const statusMessage = document.getElementById("statusMessage");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !subject || !message) {
    showStatus(" Please fill in all fields.", "error");
    return;
  }

  if (!isValidName(name)) {
    showStatus("Name must be at least 3 letters, no numbers or symbols.", "error");
    return;
  }

  if (!isValidEmail(email)) {
    showStatus("Please enter a valid email address.", "error");
    return;
  }

  showStatus("Message sent successfully!", "success");
  form.reset();
});

function isValidName(name) {
  const regex = /^[A-Za-z\s]{3,}$/;
  return regex.test(name);
}

function isValidEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

function showStatus(message, type) {
  statusMessage.textContent = message;
  statusMessage.style.color = type === "error" ? "#ff6b6b" : "#4ade80";
  statusMessage.style.opacity = "1";
  statusMessage.style.transform = "scale(1.05)";
  setTimeout(() => {
    statusMessage.style.opacity = "0";
    statusMessage.style.transform = "scale(1)";
  }, 2500);
}
