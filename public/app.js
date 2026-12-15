const chatForm = document.getElementById("chatForm");
const messageInput = document.getElementById("messageInput");
const messages = document.getElementById("messages");

chatForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const message = messageInput.value.trim();

  if (!message) return;

  addMessage(message, "user");
  messageInput.value = "";

  setTimeout(() => {
    addMessage("Olá! Sou o NEXUS AI. Em breve estarei conectado à inteligência artificial!", "ai");
  }, 500);
});

function addMessage(text, sender) {
  const message = document.createElement("div");

  message.textContent = text;
  message.style.padding = "14px";
  message.style.margin = "10px";
  message.style.maxWidth = "80%";
  message.style.borderRadius = "12px";
  message.style.background = sender === "user" ? "#34436b" : "#19243a";
  message.style.alignSelf = sender === "user" ? "flex-end" : "flex-start";

  messages.appendChild(message);
  messages.scrollTop = messages.scrollHeight;
}
