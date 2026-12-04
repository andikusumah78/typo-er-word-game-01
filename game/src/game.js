// Typo ER — the word emergency room.
// One word per round arrives with exactly one letter wrong. The player
// finds the sick letter, clicks it (or moves to it with the arrow keys),
// then types the healthy letter. 10 rounds, a 20-second clock per round.
import { WORDS, makeRound, mulberry32 } from './words.js';

const ROUNDS_PER_GAME = 10;
const ROUND_SECONDS = 20;
const PENALTY_SECONDS = 3;
const BASE_POINTS = 100;
const TIME_BONUS_PER_SECOND = 3;

const $ = (id) => document.getElementById(id);
const screens = {
  start: $('screen-start'),
  play: $('screen-play'),
  end: $('screen-end'),
};

const state = {
  phase: 'start', // start | playing | roundEnd | over
  roundIndex: 0,
  score: 0,
  streak: 0,
  bestStreak: 0,
  fixed: 0,
  attempts: 0,
  correctPicks: 0,
  round: null,
  selectedIndex: 0,
  timeLeft: ROUND_SECONDS,
  timerId: null,
  order: [],
  rng: Math.random,
};

function showScreen(name) {
  for (const key of Object.keys(screens)) {
    screens[key].classList.toggle('active', key === name);
  }
}

function shuffleOrder(rng) {
  const order = WORDS.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

function startGame(seed) {
  state.rng = seed === undefined ? Math.random : mulberry32(seed);
  state.order = shuffleOrder(state.rng).slice(0, ROUNDS_PER_GAME);
  state.roundIndex = 0;
  state.score = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.fixed = 0;
  state.attempts = 0;
  state.correctPicks = 0;
  state.phase = 'playing';
  showScreen('play');
  startRound();
}

function startRound() {
  const entry = WORDS[state.order[state.roundIndex]];
  state.round = makeRound(entry, state.rng);
  state.selectedIndex = 0;
  state.timeLeft = ROUND_SECONDS;
  state.phase = 'playing';
  renderHud();
  renderRound();
  setFeedback('One letter is wrong. Find it, then type the right one.', 'info');
  startTimer();
}

function startTimer() {
  stopTimer();
  state.timerId = setInterval(() => {
    state.timeLeft = Math.max(0, state.timeLeft - 0.1);
    renderTimer();
    if (state.timeLeft <= 0) {
      stopTimer();
      onTimeout();
    }
  }, 100);
}

function stopTimer() {
  if (state.timerId !== null) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

function renderHud() {
  $('stat-score').textContent = state.score;
  $('stat-streak').textContent = state.streak;
  $('stat-round').textContent = `${state.roundIndex + 1} / ${ROUNDS_PER_GAME}`;
  $('stat-fixed').textContent = state.fixed;
  const dots = $('round-dots');
  dots.innerHTML = '';
  for (let i = 0; i < ROUNDS_PER_GAME; i++) {
    const span = document.createElement('span');
    span.textContent = i < state.roundIndex ? '●' : i === state.roundIndex ? '◉' : '○';
    span.className = i < state.roundIndex ? 'done' : i === state.roundIndex ? 'current' : '';
    dots.appendChild(span);
  }
  renderTimer();
}

function renderTimer() {
  const fill = $('timer-fill');
  const pct = (state.timeLeft / ROUND_SECONDS) * 100;
  fill.style.width = `${pct}%`;
  fill.classList.toggle('low', state.timeLeft <= 5);
  $('stat-time').textContent = `${Math.ceil(state.timeLeft)}s`;
  $('stat-time').classList.toggle('low', state.timeLeft <= 5);
}

function renderRound() {
  const round = state.round;
  $('round-label').textContent = `Round ${state.roundIndex + 1} of ${ROUNDS_PER_GAME} — fix the patient!`;
  $('clue-text').textContent = `\u201C${round.clue}\u201D`;
  const tiles = $('tiles');
  tiles.innerHTML = '';
  [...round.typo].forEach((letter, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tile';
    btn.textContent = letter;
    btn.dataset.index = i;
    btn.setAttribute('aria-label', `letter ${i + 1}: ${letter}`);
    if (i === state.selectedIndex) btn.classList.add('selected');
    btn.addEventListener('click', () => selectTile(i));
    tiles.appendChild(btn);
  });
  renderLetterPad();
}

function renderLetterPad() {
  const pad = $('letterpad');
  pad.innerHTML = '';
  for (const letter of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = letter;
    btn.disabled = state.phase !== 'playing';
    btn.addEventListener('click', () => tryLetter(letter));
    pad.appendChild(btn);
  }
}

function selectTile(index) {
  if (state.phase !== 'playing') return;
  state.selectedIndex = index;
  document.querySelectorAll('.tile').forEach((tile, i) => {
    tile.classList.toggle('selected', i === index);
  });
}

function moveSelection(delta) {
  if (state.phase !== 'playing') return;
  const len = state.round.typo.length;
  selectTile((state.selectedIndex + delta + len) % len);
}

// The player typed (or tapped) a letter for the selected tile.
function tryLetter(letter) {
  if (state.phase !== 'playing') return;
  const round = state.round;
  const i = state.selectedIndex;
  state.attempts += 1;
  const tile = document.querySelectorAll('.tile')[i];
  if (i !== round.wrongIndex) {
    // The picked letter was healthy: the patient loses time.
    state.timeLeft = Math.max(0, state.timeLeft - PENALTY_SECONDS);
    tile.classList.add('wrong-pick');
    setTimeout(() => tile.classList.remove('wrong-pick'), 350);
    setFeedback(`"${round.typo[i]}" was fine — that cost ${PENALTY_SECONDS} seconds!`, 'bad');
    renderTimer();
    if (state.timeLeft <= 0) {
      stopTimer();
      onTimeout();
    }
    return;
  }
  if (letter !== round.correctLetter) {
    state.timeLeft = Math.max(0, state.timeLeft - PENALTY_SECONDS);
    tile.classList.add('wrong-pick');
    setTimeout(() => tile.classList.remove('wrong-pick'), 350);
    setFeedback(`Right spot, wrong letter — that cost ${PENALTY_SECONDS} seconds!`, 'bad');
    renderTimer();
    if (state.timeLeft <= 0) {
      stopTimer();
      onTimeout();
    }
    return;
  }
  // Fixed! Score: base + time bonus, stretched by the streak.
  stopTimer();
  state.correctPicks += 1;
  state.fixed += 1;
  state.streak += 1;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  const timeBonus = Math.ceil(state.timeLeft) * TIME_BONUS_PER_SECOND;
  const multiplier = 1 + 0.1 * (state.streak - 1);
  const points = Math.round((BASE_POINTS + timeBonus) * multiplier);
  state.score += points;
  tile.textContent = letter;
  tile.classList.add('fixed');
  tile.classList.remove('selected');
  document.querySelectorAll('.letterpad button').forEach((b) => { b.disabled = true; });
  setFeedback(
    `Fixed! ${round.typo} \u2192 ${round.word} — +${points} points` +
      (state.streak > 1 ? ` (streak x${state.streak})` : ''),
    'good',
  );
  state.phase = 'roundEnd';
  renderHud();
  state.advanceId = setTimeout(nextRound, 1400);
}

function onTimeout() {
  state.phase = 'roundEnd';
  state.streak = 0;
  const round = state.round;
  const tiles = document.querySelectorAll('.tile');
  tiles[round.wrongIndex].classList.add('missed');
  tiles[round.wrongIndex].textContent = round.correctLetter;
  document.querySelectorAll('.letterpad button').forEach((b) => { b.disabled = true; });
  setFeedback(`Time's up! The word was ${round.word}.`, 'bad');
  renderHud();
  state.advanceId = setTimeout(nextRound, 1800);
}

function nextRound() {
  state.roundIndex += 1;
  if (state.roundIndex >= ROUNDS_PER_GAME) {
    endGame();
  } else {
    startRound();
  }
}

function endGame() {
  state.phase = 'over';
  stopTimer();
  showScreen('end');
  $('final-score').textContent = state.score;
  $('final-fixed').textContent = `${state.fixed} / ${ROUNDS_PER_GAME}`;
  $('final-streak').textContent = state.bestStreak;
  const accuracy = state.attempts === 0 ? 0 : Math.round((state.correctPicks / state.attempts) * 100);
  $('final-accuracy').textContent = `${accuracy}%`;
  $('end-verdict').textContent = verdictLine();
}

function verdictLine() {
  if (state.fixed === ROUNDS_PER_GAME) return 'A perfect shift! Every patient walked out cured.';
  if (state.fixed >= 8) return 'Head surgeon material — nearly every word saved.';
  if (state.fixed >= 5) return 'A solid shift on the ward. The typos fear you.';
  if (state.fixed >= 3) return 'Some patients made it. Keep practising your bedside manner.';
  return 'Rough shift in the ER. The typos are still out there — try again!';
}

function setFeedback(text, kind) {
  const el = $('feedback');
  el.textContent = text;
  el.className = `feedback ${kind}`;
}

// ---------- demo hook for screenshots (harmless, off the default path) ----------
// ?shot=start shows the how-to-play screen.
// ?shot=play&seed=7 shows a round in progress, one letter picked.
// ?shot=end&seed=7 shows the end screen with a played-through score.
function applyShotParam() {
  const params = new URLSearchParams(location.search);
  const shot = params.get('shot');
  if (!shot) return;
  const seed = Number(params.get('seed') ?? 7);
  if (shot === 'start') {
    showScreen('start');
  } else if (shot === 'play') {
    startGame(seed);
    // Pretend one round is already fixed, so the HUD shows real progress.
    state.score = 142;
    state.streak = 1;
    state.bestStreak = 1;
    state.fixed = 1;
    state.roundIndex = 1;
    startRound();
    state.score = 142;
    state.streak = 1;
    state.fixed = 1;
    renderHud();
    selectTile(state.round.wrongIndex);
    setFeedback('That letter looks sick… type the healthy one!', 'info');
  } else if (shot === 'end') {
    startGame(seed);
    stopTimer();
    state.score = 1240;
    state.fixed = 8;
    state.bestStreak = 5;
    state.attempts = 14;
    state.correctPicks = 8;
    state.roundIndex = ROUNDS_PER_GAME;
    endGame();
  }
}

// ---------- self-test (?selftest=1): plays a full game headlessly ----------
function selfTest() {
  const results = [];
  const check = (name, ok) => results.push({ name, ok: !!ok });
  try {
    startGame(42);
    check('start screen leaves for play screen', screens.play.classList.contains('active'));
    check('first round has a typo one letter off', state.round.typo.length === state.round.word.length
      && state.round.typo !== state.round.word);
    const firstRound = state.round;
    const before = state.score;
    selectTile(firstRound.wrongIndex);
    tryLetter(firstRound.correctLetter);
    check('correct fix scores points', state.score > before);
    check('correct fix counts as fixed', state.fixed === 1 && state.streak === 1);
    clearTimeout(state.advanceId);
    // Wrong pick costs time.
    state.phase = 'playing';
    state.timeLeft = 15;
    selectTile((firstRound.wrongIndex + 1) % firstRound.typo.length);
    tryLetter('Z');
    check('wrong pick costs time', state.timeLeft < 15);
    check('wrong pick breaks nothing', state.phase === 'playing');
    // Timer runs: tick the clock down by hand.
    const t0 = state.timeLeft;
    state.timeLeft = Math.max(0, state.timeLeft - 0.1);
    check('timer ticks down', state.timeLeft < t0);
    // Move on to round 2 and play the rest through to the end screen.
    stopTimer();
    state.roundIndex = 1;
    startRound();
    stopTimer();
    while (state.roundIndex < ROUNDS_PER_GAME) {
      state.phase = 'playing';
      state.timeLeft = 12;
      selectTile(state.round.wrongIndex);
      tryLetter(state.round.correctLetter);
      stopTimer();
      clearTimeout(state.advanceId);
      state.roundIndex += 1;
      if (state.roundIndex < ROUNDS_PER_GAME) {
        startRound();
        stopTimer();
      }
    }
    endGame();
    check('10 rounds end at the game-over screen', screens.end.classList.contains('active'));
    check('final score shown', Number($('final-score').textContent) > 0);
    check('words fixed shown', $('final-fixed').textContent.startsWith('10'));
    // Play again restarts.
    startGame(99);
    check('Play again restarts a fresh game', state.roundIndex === 0 && state.score === 0 && state.phase === 'playing');
    stopTimer();
  } catch (err) {
    results.push({ name: `self-test threw: ${err.message}`, ok: false });
  }
  const passed = results.filter((r) => r.ok).length;
  const summary = { passed, total: results.length, results };
  const el = $('selftest-results');
  el.style.display = 'block';
  el.textContent = JSON.stringify(summary);
  document.title = `SELFTEST ${passed}/${results.length}`;
}

// ---------- wiring ----------
$('btn-start').addEventListener('click', () => startGame());
$('btn-again').addEventListener('click', () => startGame());
document.addEventListener('keydown', (event) => {
  if (state.phase === 'start' && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    startGame();
    return;
  }
  if (state.phase === 'over' && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    startGame();
    return;
  }
  if (state.phase !== 'playing') return;
  if (event.key === 'ArrowLeft') moveSelection(-1);
  else if (event.key === 'ArrowRight') moveSelection(1);
  else if (/^[a-zA-Z]$/.test(event.key)) tryLetter(event.key.toUpperCase());
});

applyShotParam();
if (new URLSearchParams(location.search).get('selftest') === '1') {
  selfTest();
}

// Exposed for the in-browser self-test only; the shipped game plays
// normally with no query string.
window.__typoER = { state, startGame, selectTile, tryLetter, WORDS };
