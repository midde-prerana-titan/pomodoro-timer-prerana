const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const customMinutes = document.getElementById('customMinutes');
const ringtoneSelect = document.getElementById('ringtoneSelect');
const ringtoneFile = document.getElementById('ringtoneFile');
const alertSelect = document.getElementById('alertSelect');
const alertFile = document.getElementById('alertFile');

let totalSeconds = parseInt(customMinutes.value) * 60;
let intervalId = null;
let isRunning = false;

let notificationAudio = new Audio();
let alertAudio = new Audio();

function updateDisplay() {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  minutesEl.textContent = String(mins).padStart(2, '0');
  secondsEl.textContent = String(secs).padStart(2, '0');
}

function tick() {
  if (totalSeconds > 0) {
    totalSeconds -= 1;
    updateDisplay();
  } else {
    clearInterval(intervalId);
    isRunning = false;
    notificationAudio.play().catch(()=>{});
  }
}

startBtn.addEventListener('click', () => {
  if (isRunning) return;
  isRunning = true;
  intervalId = setInterval(tick, 1000);
});

pauseBtn.addEventListener('click', () => {
  if (!isRunning) return;
  isRunning = false;
  clearInterval(intervalId);
});

resetBtn.addEventListener('click', () => {
  isRunning = false;
  clearInterval(intervalId);
  totalSeconds = parseInt(customMinutes.value) * 60;
  updateDisplay();
});

customMinutes.addEventListener('change', () => {
  totalSeconds = parseInt(customMinutes.value) * 60;
  updateDisplay();
});

ringtoneSelect.addEventListener('change', () => {
  if (ringtoneSelect.value === 'custom') ringtoneFile.click();
  else notificationAudio.src = `assets/${ringtoneSelect.value}.mp3`;
});

alertSelect.addEventListener('change', () => {
  if (alertSelect.value === 'custom') alertFile.click();
  else alertAudio.src = `assets/${alertSelect.value}.mp3`;
});

ringtoneFile.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  notificationAudio.src = URL.createObjectURL(file);
});

alertFile.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  alertAudio.src = URL.createObjectURL(file);
});

// initialize
updateDisplay();
