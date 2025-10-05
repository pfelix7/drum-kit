const drumBtn = document.querySelectorAll(".drum");
const wSound = new Audio("sounds/tom-1.mp3");
const aSound = new Audio("sounds/tom-2.mp3");
const sSound = new Audio("sounds/tom-3.mp3");
const dSound = new Audio("sounds/tom-4.mp3");
const jSound = new Audio("sounds/snare.mp3");
const kSound = new Audio("sounds/crash.mp3");
const lSound = new Audio("sounds/kick-bass.mp3");

const allSounds = [wSound, aSound, sSound, dSound, jSound, kSound, lSound];

// VOLUME SLIDER
(function () {
  const STORAGE_KEY = "volumeLevel";

  // 1. Create label
  const label = document.createElement("label");
  label.textContent = "Volume: ";
  label.setAttribute("for", "volume-slider");
  label.style.color = "white";

  // 2. Create slider input
  const slider = document.createElement("input");
  slider.type = "range";
  slider.id = "volume-slider";
  slider.min = "0";
  slider.max = "100";
  slider.step = "1";

  // 3. Load saved value or set default
  const savedVolume = localStorage.getItem(STORAGE_KEY);
  slider.value = savedVolume !== null ? savedVolume : "50";

  // on slider input, update localStorage + all volumes
  slider.addEventListener("input", () => {
    const newVolume = slider.value / 100;
    localStorage.setItem(STORAGE_KEY, slider.value);
    allSounds.forEach((sound) => {
      sound.volume = newVolume;
    });
  });

  // 5. Append to body
  document.body.appendChild(label);
  document.body.appendChild(slider);

  // set initial volume for all audio elements
  const normalizedVolume = slider.value / 100;
  allSounds.forEach((sound) => {
    sound.volume = normalizedVolume;
  });
})();

// RECORD BUTTON
(function () {
  let isRecording = false;
  let startTime = 0;
  let recordedHits = [];

  // create buttons
  const recordBtn = document.createElement("button");
  recordBtn.textContent = "Record";
  recordBtn.style.margin = "10px";

  const playBtn = document.createElement("button");
  playBtn.textContent = "Play";
  playBtn.style.margin = "10px";

  // Append buttons to the body
  document.body.appendChild(recordBtn);
  document.body.appendChild(playBtn);

  // Update the play button state
  function updatePlayBtn() {
    playBtn.disabled = recordedHits.length === 0;
  }
  updatePlayBtn();

  // Start/stop recording
  recordBtn.addEventListener("click", () => {
    if (!isRecording) {
      // Start recording
      recordedHits = [];
      startTime = Date.now();
      isRecording = true;
      recordBtn.textContent = "Stop Recording";
      playBtn.disabled = true; // Disable play while recording
      console.log("Recording started");
    } else {
      // Stop recording
      isRecording = false;
      recordBtn.textContent = "Start Recording";
      updatePlayBtn();
      console.log("Recording stopped");
    }
  });

  // Play back the recorded hits
  playBtn.addEventListener("click", () => {
    if (recordedHits.length === 0) return;
    playBtn.disabled = true; // Disable play while playing
    recordBtn.disabled = true; // Disable record while playing

    recordedHits.forEach(({ key, time }) => {
      setTimeout(() => {
        playSound(key);
      }, time);
    });

    // Re-enable buttons after playback finishes
    const totalDuration = recordedHits[recordedHits.length - 1].time;
    setTimeout(() => {
      playBtn.disabled = false;
      recordBtn.disabled = false;
    }, totalDuration + 500);
  });

  // Wrap your playSound to record hits when recording
  const originalPlaySound = playSound;
  window.playSound = function (key) {
    if (isRecording) {
      recordedHits.push({
        key,
        time: Date.now() - startTime,
      });
    }
    originalPlaySound(key);
  };
})();

// Detecting button click and playing sound
drumBtn.forEach(function (button) {
  button.addEventListener("click", function () {
    const key = this.textContent;
    playSound(key);
    animateButton(key);
  });
});

// Detecting keyboard press and playing sound
document.addEventListener("keydown", function (event) {
  playSound(event.key);
  animateButton(event.key);
});

// Function to play sound
function playSound(key) {
  switch (key) {
    case "w":
      wSound.currentTime = 0;
      wSound.play();
      break;
    case "a":
      sSound.currentTime = 0;
      sSound.play();
      break;
    case "s":
      sSound.currentTime = 0;
      sSound.play();
      break;
    case "d":
      dSound.currentTime = 0;
      dSound.play();
      break;
    case "j":
      jSound.currentTime = 0;
      jSound.play();
      break;
    case "k":
      kSound.currentTime = 0;
      kSound.play();
      break;
    case "l":
      lSound.currentTime = 0;
      lSound.play();
      break;
    default:
    // do nothing
  }
}

// button animation
function animateButton(key) {
  const activeButton = document.querySelector("." + key);
  if (!activeButton) return;

  activeButton.classList.add("pressed");
  setTimeout(() => {
    activeButton.classList.remove("pressed"), 150;
  });
}
