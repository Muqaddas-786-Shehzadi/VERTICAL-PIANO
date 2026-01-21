const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const piano = document.getElementById("piano");
const styleSelect = document.getElementById("styleSelect");

const AudioContext = window.AudioContext || window.webkitAudioContext;
const audioCtx = new AudioContext();

function playSound(i) {
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  const waves = ["sine","square","triangle","sawtooth"];
  osc.type = waves[i % waves.length];
  osc.frequency.value = 220 + i * 18;

  gain.gain.setValueAtTime(0.4, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.6);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start();
  osc.stop(audioCtx.currentTime + 0.6);
}

// Create piano keys
letters.split("").forEach((letter, i) => {
  const key = document.createElement("div");
  key.className = "key";
  key.textContent = letter;
  key.onclick = () => playSound(i);
  piano.appendChild(key);
});

// Change style and background
styleSelect.addEventListener("change", () => {
  piano.className = "piano style-" + styleSelect.value;
  document.body.className = "bg-" + styleSelect.value;
});

// Keyboard shortcut support (A-Z)
document.addEventListener("keydown", (e) => {
  const key = e.key.toUpperCase();
  const index = letters.indexOf(key);
  if(index !== -1) playSound(index);
});
