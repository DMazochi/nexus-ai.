const chatForm = document.getElementById("chatForm");
const messageInput = document.getElementById("messageInput");
const messages = document.getElementById("messages");

const SERVER_URL = "https://cautious-trout-9qwqrxjwpq527qp4-3000.app.github.dev";

chatForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const message = messageInput.value.trim();
  if (!message) return;

  addMessage(message, "user");
  messageInput.value = "";

  const loading = addMessage("NEXUS AI está pensando...", "ai");

  try {
    const response = await fetch(`${SERVER_URL}/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message })
    });

    const data = await response.json();

    loading.textContent =
      data.reply || data.error || "Não recebi uma resposta.";
  } catch (error) {
    loading.textContent = "Não consegui conectar ao servidor.";
  }
});

function addMessage(text, sender) {
  const message = document.createElement("div");

  message.textContent = text;
  message.style.padding = "14px";
  message.style.margin = "10px";
  message.style.maxWidth = "80%";
  message.style.borderRadius = "12px";
  message.style.background =
    sender === "user" ? "#34436b" : "#19243a";
  message.style.alignSelf =
    sender === "user" ? "flex-end" : "flex-start";

  messages.appendChild(message);
  messages.scrollTop = messages.scrollHeight;

  return message;
}
const loginButton = document.getElementById("loginButton");
const accessPassword = document.getElementById("accessPassword");
const loginScreen = document.getElementById("loginScreen");
const loginError = document.getElementById("loginError");

loginButton.addEventListener("click", async () => {
  loginError.textContent = "Verificando...";

  try {
    const response = await fetch(`${SERVER_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        password: accessPassword.value
      })
    });

    const data = await response.json();

    if (response.ok && data.success) {
      loginScreen.style.display = "none";
      document.getElementById("chatForm").style.display = "flex";
      loginError.textContent = "";
    } else {
      loginError.textContent = data.error || "Não foi possível entrar.";
    }
  } catch (error) {
    loginError.textContent = "Não consegui conectar ao servidor.";
  }
});