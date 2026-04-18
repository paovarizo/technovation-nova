(function () {
  document.body.insertAdjacentHTML(
    "beforeend",
    `
    <div id="chatbot-btn" onclick="toggleChat()">💬</div>

    <div id="chatbot-window" class="chatbot-hidden">
      <div id="chatbot-header">
        <span>🤖 Asistente Nova</span>
        <button id="chatbot-close" onclick="toggleChat()">✕</button>
      </div>
      <div id="chatbot-messages"></div>
      <div id="chatbot-footer">
        <input id="chatbot-input" type="text" placeholder="Hacé una pregunta..." />
        <button id="chatbot-send" onclick="sendChat()">➤</button>
      </div>
    </div>
  `
  );

  document.getElementById("chatbot-input").addEventListener("keydown", function (e) {
    if (e.key === "Enter") sendChat();
  });
})();

function toggleChat() {
  document.getElementById("chatbot-window").classList.toggle("chatbot-hidden");
}

async function sendChat() {
  let input = document.getElementById("chatbot-input");
  let messages = document.getElementById("chatbot-messages");
  let question = input.value.trim();
  if (!question) return;

  input.value = "";
  input.disabled = true;
  document.getElementById("chatbot-send").disabled = true;

  messages.insertAdjacentHTML(
    "beforeend",
    `<div class="chatbot-msg chatbot-user">${question}</div>`
  );
  messages.insertAdjacentHTML(
    "beforeend",
    `<div class="chatbot-msg chatbot-bot" id="chatbot-typing">Pensando...</div>`
  );
  messages.scrollTop = messages.scrollHeight;

  try {
    let res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
    });
    let data = await res.json();
    document.getElementById("chatbot-typing").innerText = data.answer;
  } catch {
    document.getElementById("chatbot-typing").innerText = "Error al conectar. Revisá tu conexión.";
  }

  document.getElementById("chatbot-typing").removeAttribute("id");
  input.disabled = false;
  document.getElementById("chatbot-send").disabled = false;
  messages.scrollTop = messages.scrollHeight;
  input.focus();
}
