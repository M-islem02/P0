import { REGISTRY } from "./data.js";
import { renderBanned, renderInvalid, renderVerified } from "./renderers.js";

const form = document.getElementById("search-form");
const input = document.getElementById("license-input");
const scanBtn = document.getElementById("scan-btn");
const camera = document.getElementById("camera");
const scanning = document.getElementById("scanning");
const scanId = document.getElementById("scanning-id");
const barFill = document.getElementById("bar-fill");
const result = document.getElementById("result");
const clock = document.getElementById("clock");
const backBtn = document.getElementById("back-btn");
const soundBtn = document.getElementById("sound-btn");

let soundEnabled = true;
let audioContext = null;

function getAudioContextCtor() {
  return window.AudioContext || window.webkitAudioContext;
}

function getAudioContext() {
  const AudioCtor = getAudioContextCtor();
  if (!AudioCtor) {
    return null;
  }
  if (!audioContext) {
    audioContext = new AudioCtor();
  }
  if (audioContext.state === "suspended") {
    void audioContext.resume();
  }
  return audioContext;
}

function playSound(cue) {
  if (!soundEnabled) {
    return;
  }

  const ctx = getAudioContext();
  if (!ctx) {
    return;
  }

  const patterns = {
    "toggle-on": [[720, 0.05, "triangle"], [960, 0.08, "sine"]],
    "toggle-off": [[420, 0.08, "sawtooth"]],
    submit: [[280, 0.07, "square"], [420, 0.08, "square"]],
    verified: [[520, 0.05, "triangle"], [700, 0.06, "triangle"], [920, 0.1, "sine"]],
    denied: [[260, 0.08, "sawtooth"], [190, 0.14, "sawtooth"]],
    invalid: [[310, 0.07, "square"], [240, 0.1, "square"]]
  };

  const sequence = patterns[cue];
  let offset = ctx.currentTime + 0.01;

  sequence.forEach(([frequency, duration, waveType], index) => {
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();

    oscillator.type = waveType;
    oscillator.frequency.setValueAtTime(frequency, offset);

    gain.gain.setValueAtTime(0.0001, offset);
    gain.gain.exponentialRampToValueAtTime(0.045, offset + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, offset + duration);

    oscillator.connect(gain);
    gain.connect(ctx.destination);

    oscillator.start(offset);
    oscillator.stop(offset + duration + 0.02);

    offset += duration + (index === sequence.length - 1 ? 0 : 0.03);
  });
}

function setSoundState(isEnabled) {
  soundEnabled = isEnabled;
  if (!soundBtn) {
    return;
  }
  soundBtn.textContent = soundEnabled ? "SFX ON" : "SFX OFF";
  soundBtn.setAttribute("aria-pressed", String(soundEnabled));
}

function tickClock() {
  const now = new Date();
  const pad = (value) => String(value).padStart(2, "0");
  clock.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())} UTC`;
}

function runLookup(rawId) {
  scanning.classList.add("active");
  scanId.textContent = rawId;
  barFill.style.width = "0%";
  result.classList.remove("show");
  result.innerHTML = "";

  requestAnimationFrame(() => {
    barFill.style.width = "100%";
  });

  window.setTimeout(() => {
    scanning.classList.remove("active");

    const record = REGISTRY[rawId];
    if (!record || record.status === "INVALID") {
      renderInvalid(result, rawId);
    } else if (record.status === "BANNED") {
      renderBanned(result, rawId, record);
    } else {
      renderVerified(result, rawId, record);
    }
    playSound(!record || record.status === "INVALID" ? "invalid" : record.status === "BANNED" ? "denied" : "verified");

    requestAnimationFrame(() => {
      result.classList.add("show");
      result.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, 1200);
}

scanBtn.addEventListener("click", () => {
  camera.classList.toggle("open");
  playSound(camera.classList.contains("open") ? "toggle-on" : "toggle-off");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const rawId = input.value.trim().toUpperCase();
  if (!rawId) {
    return;
  }
  playSound("submit");
  runLookup(rawId);
});

document.querySelectorAll(".demo-ids span").forEach((entry) => {
  entry.addEventListener("click", () => {
    input.value = entry.getAttribute("data-demo") || "";
    form.requestSubmit();
  });
});

backBtn.addEventListener("click", () => {
  window.history.back();
});

soundBtn.addEventListener("click", () => {
  const nextState = !soundEnabled;
  setSoundState(nextState);
  if (nextState) {
    playSound("toggle-on");
  }
});

setSoundState(true);
tickClock();
window.setInterval(tickClock, 1000);
