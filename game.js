"use strict";

const get = (id) => document.getElementById(id);
const choiceButtons = [...document.querySelectorAll("[data-guess]")];
const rounds = 5;
const dayMs = 86_400_000;
const cacheKey = "second-look:daily:v1";
const dateFormat = new Intl.DateTimeFormat("en", {
  timeZone: "UTC", month: "short", day: "numeric", year: "numeric",
});
const photo = get("photo");
let day;
let puzzle;
let state;
let imageReady = false;

function selectPhotos(dayNumber) {
  const featured = window.SECOND_LOOK_DAYS[new Date(dayNumber * dayMs).toISOString().slice(0, 10)];
  if (featured) return featured.map((id) => window.SECOND_LOOK_PHOTOS.find((image) => image.id === id));

  const pool = [...window.SECOND_LOOK_PHOTOS];
  let seed = (dayNumber ^ 0x92da7329) >>> 0;
  for (let i = pool.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = Math.floor((seed / 4294967296) * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, rounds);
}

function readState() {
  const signature = puzzle.map(({ id }) => id).join(",");
  const fresh = { day, signature, picks: [], step: 0 };
  try {
    const saved = JSON.parse(localStorage.getItem(cacheKey));
    if (saved?.day === day && saved.signature === signature &&
        Array.isArray(saved.picks) && saved.picks.length <= rounds &&
        saved.picks.every((pick) => pick === "real" || pick === "ai") &&
        Number.isInteger(saved.step) && saved.step >= 0 && saved.step <= saved.picks.length &&
        saved.picks.length - saved.step <= 1) {
      return saved;
    }
  } catch {
    // The game still works when storage is unavailable.
  }
  return fresh;
}

function save() {
  try {
    localStorage.setItem(cacheKey, JSON.stringify(state));
  } catch {
    // Keep playing with the state in memory.
  }
}

function isCorrect(index) {
  return state.picks[index] === puzzle[index].type;
}

function total() {
  return state.picks.filter((_, index) => isCorrect(index)).length;
}

function updateChoices() {
  const answered = state.step < state.picks.length;
  for (const button of choiceButtons) button.disabled = !imageReady || answered;
  get("zoom").disabled = !imageReady;
}

function render() {
  const finished = state.step === rounds;
  get("play").hidden = finished;
  get("results").hidden = !finished;
  if (finished) {
    renderResults();
    return;
  }

  const index = state.step;
  const item = puzzle[index];
  const answered = index < state.picks.length;
  get("round-title").textContent = "Image " + (index + 1) + " of " + rounds;
  get("score").textContent = "Score " + total() + " / " + rounds;
  const bars = puzzle.map((_, i) => {
    const bar = document.createElement("li");
    const label = i < state.picks.length ? (isCorrect(i) ? "correct" : "wrong") : i === index ? "current" : "upcoming";
    bar.className = label;
    bar.setAttribute("aria-label", "Image " + (i + 1) + " " + label);
    return bar;
  });
  get("progress").replaceChildren(...bars);

  if (photo.getAttribute("src") !== item.src) {
    imageReady = false;
    photo.hidden = false;
    get("photo-error").hidden = true;
    photo.alt = item.alt;
    photo.src = item.src;
    if (photo.complete && photo.naturalWidth) imageReady = true;
  }
  updateChoices();
  get("choices").hidden = answered;
  get("feedback").hidden = !answered;
  if (answered) {
    get("verdict").textContent = isCorrect(index) ? "You got it!" : "That one fooled you.";
    get("verdict").className = isCorrect(index) ? "correct" : "wrong";
    get("reveal").textContent = item.note;
    const credit = get("credit");
    credit.hidden = !item.source;
    if (item.source) credit.href = item.source;
    get("next").firstChild.textContent = index + 1 === rounds ? "See results " : "Next image ";
  }
}

function renderResults() {
  get("results-title").textContent = total() + " out of " + rounds;
  get("result-detail").textContent = "You identified " + total() + " of today's " + rounds + " images correctly.";
  get("result-strip").replaceChildren(...puzzle.map((_, index) => {
    const cell = document.createElement("li");
    const correct = isCorrect(index);
    cell.className = correct ? "correct" : "wrong";
    cell.textContent = correct ? "✓" : "×";
    cell.setAttribute("aria-label", "Image " + (index + 1) + (correct ? " correct" : " wrong"));
    return cell;
  }));
  get("review").replaceChildren(...puzzle.map((item, index) => {
    const row = document.createElement("li");
    row.textContent = item.note + " You chose " + (state.picks[index] === "ai" ? "AI-generated." : "real photo.");
    if (item.source) {
      const link = document.createElement("a");
      link.href = item.source;
      link.textContent = "Source ↗";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      row.append(" ", link);
    }
    return row;
  }));
  updateClock();
}

function guess(value) {
  if (!imageReady || state.step !== state.picks.length || state.step === rounds) return;
  state.picks.push(value);
  save();
  render();
  get("next").focus();
}

function updateClock() {
  const seconds = Math.max(0, Math.ceil(((day + 1) * dayMs - Date.now()) / 1000));
  get("countdown").textContent = [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
    .map((value) => String(value).padStart(2, "0")).join(":");
}

function refreshDay() {
  const now = Math.floor(Date.now() / dayMs);
  if (now !== day) {
    day = now;
    puzzle = selectPhotos(day);
    state = readState();
    get("puzzle-date").dateTime = new Date(day * dayMs).toISOString().slice(0, 10);
    get("puzzle-date").textContent = "Daily puzzle · " + dateFormat.format(day * dayMs);
    get("share-status").textContent = "";
    get("share-text").hidden = true;
    if (get("image-dialog").open) get("image-dialog").close();
    render();
  }
  updateClock();
}

photo.addEventListener("load", () => {
  imageReady = photo.naturalWidth > 0;
  get("photo-error").hidden = true;
  updateChoices();
});
photo.addEventListener("error", () => {
  imageReady = false;
  photo.hidden = true;
  get("photo-error").hidden = false;
  updateChoices();
});
for (const button of choiceButtons) button.addEventListener("click", () => guess(button.dataset.guess));
get("next").addEventListener("click", () => {
  if (state.step >= state.picks.length) return;
  state.step++;
  save();
  render();
  get(state.step === rounds ? "results-title" : "round-title").focus();
});
get("open-help").addEventListener("click", () => get("help-dialog").showModal());
get("zoom").addEventListener("click", () => {
  if (!imageReady) return;
  get("large-photo").src = photo.src;
  get("large-photo").alt = photo.alt;
  get("image-dialog").showModal();
});
document.addEventListener("keydown", (event) => {
  if (event.repeat || event.ctrlKey || event.metaKey || event.altKey ||
      get("help-dialog").open || get("image-dialog").open) return;
  if (event.key === "1") guess("real");
  if (event.key === "2") guess("ai");
});
get("share").addEventListener("click", async () => {
  const marks = puzzle.map((_, index) => isCorrect(index) ? "🟩" : "🟥").join("");
  const url = location.protocol.startsWith("http") ? "\n" + new URL("./", location.href).href : "";
  const message = "Second Look · " + dateFormat.format(day * dayMs) + "\n" + marks + " " + total() + "/" + rounds + url;
  try {
    await navigator.clipboard.writeText(message);
    get("share-status").textContent = "Results copied.";
  } catch {
    const field = get("share-text");
    field.value = message;
    field.hidden = false;
    field.focus();
    field.select();
    get("share-status").textContent = "Copy the selected results to share them.";
  }
});
window.addEventListener("storage", (event) => {
  if (event.key !== cacheKey || !event.newValue) return;
  const other = readState();
  if (other.step >= state.step && other.picks.length >= state.picks.length) {
    state = other;
    render();
  }
});
refreshDay();
setInterval(refreshDay, 1000);
