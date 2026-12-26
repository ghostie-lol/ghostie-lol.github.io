const libraryContent = document.getElementById("libraryContent");
const libraryTitle = document.getElementById("libraryTitle");
const toast = document.getElementById("toast");
let sceneCount = 3;
let zoom = 74;
let playTimer = null;
let playSeconds = 0;

const scenes = [
  { name: "Opening", detail: "5.0 sec", active: true },
  { name: "The road home", detail: "8.0 sec", active: false },
  { name: "Last train", detail: "6.5 sec", active: false }
];

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 1800);
}

function renderScenes() {
  libraryContent.innerHTML = scenes.map((scene, index) => `
    <button class="scene-item ${scene.active ? "active" : ""}" type="button" data-index="${index}">
      <span class="scene-thumb"></span>
      <span class="scene-info"><b>${String(index + 1).padStart(2, "0")} · ${scene.name}</b><span>${scene.detail}</span></span>
    </button>
  `).join("");
  libraryContent.querySelectorAll(".scene-item").forEach(button => {
    button.addEventListener("click", () => {
      scenes.forEach(scene => scene.active = false);
      scenes[Number(button.dataset.index)].active = true;
      renderScenes();
      showToast(`Opened scene ${button.dataset.index - -1}`);
    });
  });
}

renderScenes();

const panelContent = {
  scene: null,
  characters: `
    <div class="library-card"><b>Maya</b><p>Lead character · warm casual style</p></div>
    <div class="library-card"><b>City stranger</b><p>Supporting character · evening look</p></div>
    <button class="add-button" type="button" data-action="character"><span>＋</span> <b>Create character</b></button>`,
  media: `
    <div class="library-card"><b>Midnight Drive</b><p>Music · 03:42</p></div>
    <div class="library-card"><b>Train station</b><p>Image · 1920 × 1080</p></div>
    <button class="add-button" type="button" data-action="upload"><span>＋</span> <b>Upload media</b></button>`,
  audio: `
    <div class="library-card"><b>Voiceover</b><p>Warm narrator · English</p></div>
    <div class="library-card"><b>Ambient city</b><p>Soft rain and distant traffic</p></div>
    <button class="add-button" type="button" data-action="voice"><span>＋</span> <b>Add voice</b></button>`,
  script: `
    <div class="library-card"><b>Story prompt</b><p>Generate a scene, dialogue, or full episode from a creative brief.</p></div>
    <button class="add-button" type="button" data-action="generate"><span>✦</span> <b>Generate script</b></button>`,
  settings: `
    <div class="library-card"><b>Project settings</b><p>16:9 · 1080p · 24 fps</p></div>
    <div class="library-card"><b>Auto-save</b><p>Enabled · saved locally</p></div>`
};

document.querySelectorAll(".rail-button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".rail-button").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const panel = button.dataset.panel;
    libraryTitle.textContent = panel === "script" ? "AI Script" : panel[0].toUpperCase() + panel.slice(1);
    if (panel === "scene") renderScenes();
    else libraryContent.innerHTML = panelContent[panel];

    libraryContent.querySelectorAll("[data-action]").forEach(actionButton => {
      actionButton.addEventListener("click", () => {
        const action = actionButton.dataset.action;
        showToast(action === "generate" ? "AI script generated" : `Opening ${action} tools`);
        if (action === "generate") {
          document.getElementById("captionBox").querySelector("p").textContent =
            "Maya looks back once, and the lights of the station begin to fade.";
        }
      });
    });
  });
});

document.getElementById("addButton").addEventListener("click", () => {
  sceneCount += 1;
  scenes.push({ name: `Scene ${sceneCount}`, detail: "4.0 sec", active: false });
  renderScenes();
  showToast("New scene added");
});

document.querySelectorAll(".tool-button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".tool-button").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
  });
});

document.getElementById("zoomIn").addEventListener("click", () => setZoom(zoom + 10));
document.getElementById("zoomOut").addEventListener("click", () => setZoom(zoom - 10));
function setZoom(value) {
  zoom = Math.max(40, Math.min(120, value));
  document.getElementById("zoomLabel").textContent = `${zoom}%`;
  document.getElementById("canvas").style.width = `${Math.min(720, 720 * zoom / 74)}px`;
}

document.getElementById("themeButton").addEventListener("click", () => {
  document.body.classList.toggle("light");
  showToast(document.body.classList.contains("light") ? "Light interface enabled" : "Dark interface enabled");
});

document.getElementById("previewButton").addEventListener("click", () => {
  document.getElementById("canvas").classList.toggle("previewing");
  showToast("Preview mode ready");
});

document.getElementById("exportButton").addEventListener("click", () => showToast("Video export queued"));
document.getElementById("cameraButton").addEventListener("click", () => showToast("Aspect ratio: 16:9"));
document.getElementById("timelineZoom").addEventListener("click", () => showToast("Timeline zoom adjusted"));

document.getElementById("playButton").addEventListener("click", event => {
  if (playTimer) {
    clearInterval(playTimer);
    playTimer = null;
    event.currentTarget.textContent = "▶";
    return;
  }
  event.currentTarget.textContent = "Ⅱ";
  playTimer = setInterval(() => {
    playSeconds = (playSeconds + 1) % 25;
    document.getElementById("timecode").textContent = `00:${String(playSeconds).padStart(2, "0")}`;
    document.getElementById("playhead").style.left = `${Math.min(96, playSeconds / 24 * 100)}%`;
  }, 1000);
});
