/* ===== Shared scoreboard store (localStorage-backed, with in-memory fallback) ===== */
const TEAM_COLORS = ["#00B4D8", "#E5383B", "#FFC857", "#7CD992", "#C77DFF", "#FF8FA3"];
const STORAGE_KEY = "oopReviewScoreboard_v1";

// Some browser contexts (private browsing, sandboxed previews) throw on any
// localStorage access. Detect that once and fall back to an in-memory store
// so the games still work for that single page load.
let _memoryTeams = null;
const _storageOK = (() => {
  try {
    const testKey = "__oop_test__";
    localStorage.setItem(testKey, "1");
    localStorage.removeItem(testKey);
    return true;
  } catch (e) {
    return false;
  }
})();

function defaultTeams() {
  return [
    { name: "Team 1", score: 0, color: TEAM_COLORS[0] },
    { name: "Team 2", score: 0, color: TEAM_COLORS[1] },
    { name: "Team 3", score: 0, color: TEAM_COLORS[2] },
  ];
}

function loadTeams() {
  if (!_storageOK) {
    if (!_memoryTeams) _memoryTeams = defaultTeams();
    return _memoryTeams;
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const data = JSON.parse(raw);
      if (Array.isArray(data.teams) && data.teams.length) return data.teams;
    }
  } catch (e) { /* ignore corrupted storage */ }
  const fresh = defaultTeams();
  saveTeams(fresh);
  return fresh;
}

function saveTeams(teams) {
  if (!_storageOK) {
    _memoryTeams = teams;
    return;
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ teams }));
  } catch (e) { /* storage full or blocked — scores still work for this page load */ }
}

// Zero every team's score but keep names/colors.
function resetScores() {
  const teams = loadTeams();
  teams.forEach((t) => (t.score = 0));
  saveTeams(teams);
  return teams;
}

// Wipe teams entirely, back to Team 1/2/3 defaults.
function clearTeams() {
  if (_storageOK) {
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) { /* ignore */ }
  }
  _memoryTeams = null;
  return loadTeams();
}

function renderScoreboardInto(el, teams) {
  if (!el) return;
  el.innerHTML = "";
  teams.forEach((t) => {
    const chip = document.createElement("div");
    chip.className = "team-chip";
    chip.style.borderTop = `3px solid ${t.color}`;
    chip.innerHTML = `<div class="tname">${t.name}</div><div class="tscore">${t.score}</div>`;
    el.appendChild(chip);
  });
}

// Wires up a "Reset Scores" nav button to confirm + reset + re-render.
function wireResetButton(buttonEl, scoreboardEl, onReset) {
  if (!buttonEl) return;
  buttonEl.addEventListener("click", () => {
    if (confirm("Reset all scores to 0? Team names stay the same.")) {
      const teams = resetScores();
      renderScoreboardInto(scoreboardEl, teams);
      if (typeof onReset === "function") onReset(teams);
    }
  });
}
