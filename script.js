function sendMessage() {
  const input = document.getElementById("userInput");
  const msg = input.value.trim();
  if (!msg) return;

  appendMessage("You", msg, "user");
  getJarvisResponse(msg.toLowerCase());
  input.value = "";
}

function appendMessage(sender, text, type) {
  const chatlogs = document.getElementById("chatlogs");
  const msgDiv = document.createElement("div");
  msgDiv.className = `message ${type}`;
  msgDiv.innerHTML = `<strong>${sender}:</strong> ${text}`;
  chatlogs.appendChild(msgDiv);
  chatlogs.scrollTop = chatlogs.scrollHeight;
}

function getJarvisResponse(msg) {
  let response;

  if (msg.includes("hello") || msg.includes("hi")) {
    response = "Hello! How can I assist you today?";
  } else if (msg.includes("time")) {
    response = "Current time is " + new Date().toLocaleTimeString();
  } else if (msg.includes("date")) {
    response = "Today's date is " + new Date().toLocaleDateString();
  } else if (msg.includes("your name")) {
    response = "I'm Jarvis, your virtual assistant.";
  } else if (msg.includes("how are you")) {
    response = "I'm always ready to help!";
  } else if (msg.includes("bye")) {
    response = "Goodbye! Have a nice day.";
  } else {
    response = "Sorry, I didn't understand that.";
  }

  setTimeout(() => {
    appendMessage("Tharun", response, "bot");
    speakResponse(response);
  }, 500);
}

// Voice Output using Web Speech API
function speakResponse(text) {
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = 'en-US';
  window.speechSynthesis.speak(speech);
}

// Voice Input using Web Speech API
function startListening() {
  if (!('webkitSpeechRecognition' in window)) {
    alert("Your browser doesn't support Speech Recognition");
    return;
  }

  const recognition = new webkitSpeechRecognition();
  recognition.lang = 'en-US';
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.start();

  recognition.onresult = function(event) {
    const transcript = event.results[0][0].transcript;
    document.getElementById("userInput").value = transcript;
    sendMessage();
  };

  recognition.onerror = function(event) {
    alert("Error occurred in recognition: " + event.error);
  };
}
