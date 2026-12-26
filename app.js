
function updateClock() {
  const now = new Date();

  document.getElementById("time").textContent =
    now.toLocaleTimeString();

  document.getElementById("date").textContent =
    now.toDateString();
}

setInterval(updateClock, 1000);
updateClock();


// AI CHAT - BASIC DEMO
function sendMessage() {
  const input = document.getElementById("userInput");
  const message = input.value.trim();

  if (!message) return;

  addMessage(message, "user");
  input.value = "";

  let reply = getReply(message);

  setTimeout(() => {
    addMessage(reply, "bot");
  }, 400);
}

function addMessage(message, type) {
  const chatBox = document.getElementById("chatBox");
  const p = document.createElement("p");

  p.className = type;
  p.textContent = message;

  chatBox.appendChild(p);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function getReply(message) {
  const text = message.toLowerCase();

  if (text.includes("hello") || text.includes("hi")) {
    return "Hello! میں NOVA AI ہوں۔ میں آپ کی کیا مدد کر سکتا ہوں؟";
  }

  if (text.includes("time") || text.includes("وقت")) {
    return "ابھی وقت ہے: " + new Date().toLocaleTimeString();
  }

  if (text.includes("date") || text.includes("تاریخ")) {
    return "آج کی تاریخ ہے: " + new Date().toDateString();
  }

  if (text.includes("your name") || text.includes("نام")) {
    return "میرا نام NOVA AI ہے۔";
  }

  return "میں ابھی Demo Mode میں ہوں۔ مکمل AI جواب دینے کے لیے محفوظ AI API اور Backend کنکشن درکار ہوگا۔";
}


// CALCULATOR
function calculate() {
  const input = document.getElementById("calcInput").value;
  const result = document.getElementById("calcResult");

  if (!/^[0-9+\-*/().\s]+$/.test(input)) {
    result.textContent = "صرف حساب کے نمبرز اور علامات استعمال کریں۔";
    return;
  }

  try {
    const answer = Function('"use strict"; return (' + input + ')')();

    if (!Number.isFinite(answer)) {
      throw new Error("Invalid calculation");
    }

    result.textContent = "Answer: " + answer;
  } catch {
    result.textContent = "غلط حساب، دوبارہ کوشش کریں۔";
  }
}


// NOTES
function saveNote() {
  const note = document.getElementById("noteInput").value;

  localStorage.setItem("novaNote", note);

  document.getElementById("noteStatus").textContent =
    "آپ کا نوٹ محفوظ ہوگیا!";
}

window.addEventListener("load", () => {
  const savedNote = localStorage.getItem("novaNote");

  if (savedNote !== null) {
    document.getElementById("noteInput").value = savedNote;
  }
});


// REMINDERS
let reminderTimers = [];

function setReminder() {
  const text = document.getElementById("reminderText").value.trim();
  const timeValue = document.getElementById("reminderTime").value;
  const status = document.getElementById("reminderStatus");

  if (!text || !timeValue) {
    status.textContent = "Reminder اور وقت دونوں درج کریں۔";
    return;
  }

  const reminderDate = new Date(timeValue);
  const delay = reminderDate.getTime() - Date.now();

  if (delay <= 0) {
    status.textContent = "مستقبل کا وقت منتخب کریں۔";
    return;
  }

  const timer = setTimeout(() => {
    alert("NOVA AI Reminder: " + text);
    speak("Reminder: " + text);
  }, delay);

  reminderTimers.push(timer);
  status.textContent = "Reminder لگ گیا ہے۔";
}


// TEXT TO SPEECH
function speak(text) {
  if (!("speechSynthesis" in window)) {
    alert("آپ کا browser Voice Support نہیں کرتا۔");
    return;
  }

  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "ur-PK";

  window.speechSynthesis.speak(speech);
}

function speakText() {
  const text = document.getElementById("speakText").value;

  if (text.trim()) {
    speak(text);
  }
}


// VOICE INPUT
function startVoice() {
  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("Voice Input اس browser میں دستیاب نہیں ہے۔");
    return;
  }

  const recognition = new SpeechRecognition();

  recognition.lang = "ur-PK";
  recognition.start();

  recognition.onresult = function(event) {
    const result = event.results[0][0].transcript;

    document.getElementById("userInput").value = result;
    sendMessage();
  };

  recognition.onerror = function() {
    alert("Voice Input میں مسئلہ آیا۔ دوبارہ کوشش کریں۔");
  };
}