// Word Meteors -- an arcade typing game. Words fall from the top and the player
// must type each one before it lands. Words fall faster as time passes; when
// lives run out, the game ends.

(function () {
    'use strict';

    const WORD_POOL = [
        'the', 'and', 'you', 'that', 'was', 'for', 'are', 'with', 'his', 'they',
        'this', 'have', 'from', 'one', 'had', 'word', 'but', 'not', 'what', 'all',
        'were', 'when', 'your', 'can', 'said', 'there', 'use', 'each', 'which', 'she',
        'how', 'their', 'time', 'will', 'about', 'many', 'then', 'them', 'write', 'would',
        'like', 'these', 'her', 'long', 'make', 'thing', 'see', 'him', 'two', 'has',
        'look', 'more', 'day', 'could', 'come', 'did', 'sound', 'most', 'people', 'over',
        'water', 'than', 'call', 'first', 'who', 'down', 'side', 'been', 'now', 'find',
        'planet', 'rocket', 'galaxy', 'meteor', 'cosmic', 'gravity', 'orbit', 'nebula', 'comet', 'photon',
        'keyboard', 'velocity', 'momentum', 'sequence', 'function', 'variable', 'language', 'practice',
        'accuracy', 'champion', 'midnight', 'thunder', 'crystal', 'phoenix', 'shadow', 'falcon',
        'voltage', 'quantum', 'cascade', 'horizon', 'eclipse', 'vortex', 'plasma', 'fusion',
    ];

    const DIFF = {
        easy:   { baseSpeed: 48,  baseSpawn: 1900, minSpawn: 800, lives: 5, ramp: 11 },
        medium: { baseSpeed: 70,  baseSpawn: 1450, minSpawn: 650, lives: 3, ramp: 9 },
        hard:   { baseSpeed: 96,  baseSpawn: 1100, minSpawn: 520, lives: 2, ramp: 7 },
    };

    const BEST_KEY = 'gatortype-game-meteors-best';

    // Elements
    const hub = document.getElementById('game-hub');
    const stage = document.getElementById('falling-stage');
    const field = document.getElementById('game-field');
    const startOverlay = document.getElementById('game-start');
    const overOverlay = document.getElementById('game-over');
    const startBtn = document.getElementById('game-start-btn');
    const restartBtn = document.getElementById('game-restart-btn');
    const backBtn = document.getElementById('game-back-btn');
    const diffWrap = document.getElementById('game-diff');
    const typedEl = document.getElementById('game-typed');

    const hudScore = document.getElementById('hud-score');
    const hudLevel = document.getElementById('hud-level');
    const hudWpm = document.getElementById('hud-wpm');
    const hudLives = document.getElementById('hud-lives');

    if (!stage || !field) return; // not on the games page

    // State
    let difficulty = 'easy';
    let running = false;
    let words = [];           // active falling words
    let activeWord = null;    // the word currently being typed
    let score = 0;
    let level = 1;
    let lives = 0;
    let wordsDestroyed = 0;
    let correctChars = 0;
    let totalKeys = 0;
    let startTime = 0;
    let elapsed = 0;          // seconds
    let spawnTimer = 0;       // ms accumulator
    let lastFrame = 0;
    let rafId = null;

    function getBest() {
        try { return parseInt(localStorage.getItem(BEST_KEY), 10) || 0; } catch (e) { return 0; }
    }
    function setBest(v) {
        try { localStorage.setItem(BEST_KEY, String(v)); } catch (e) {}
    }

    function showBestLabel() {
        const label = document.getElementById('falling-best-label');
        if (label) label.textContent = 'Best: ' + getBest();
    }

    function pickWord() {
        // Bias word length by difficulty/level: harder = longer words available.
        const maxLen = difficulty === 'easy' ? 6 + Math.floor(level / 3)
                     : difficulty === 'medium' ? 8 + Math.floor(level / 3)
                     : 12;
        const pool = WORD_POOL.filter(w => w.length <= maxLen);
        const list = pool.length ? pool : WORD_POOL;
        return list[Math.floor(Math.random() * list.length)];
    }

    function currentSpeed() {
        const d = DIFF[difficulty];
        // Speed grows with both time survived and words cleared.
        return d.baseSpeed * (1 + (level - 1) * 0.16) + wordsDestroyed * 0.6;
    }

    function currentSpawnInterval() {
        const d = DIFF[difficulty];
        return Math.max(d.minSpawn, d.baseSpawn - (level - 1) * 130);
    }

    function spawnWord() {
        const text = pickWord();
        const el = document.createElement('div');
        el.className = 'falling-word';

        const word = { text: text, typed: 0, x: 0, y: -30, el: el };
        renderWord(word);
        field.appendChild(el);

        // Random horizontal position within the field, keeping the word fully visible.
        const maxX = Math.max(10, field.clientWidth - el.offsetWidth - 10);
        word.x = Math.random() * maxX;
        el.style.left = word.x + 'px';
        el.style.top = word.y + 'px';

        words.push(word);
    }

    function renderWord(word) {
        const done = word.text.slice(0, word.typed);
        const rest = word.text.slice(word.typed);
        word.el.innerHTML = '<span class="fw-done">' + done + '</span>' + rest;
        word.el.classList.toggle('targeted', word === activeWord);
    }

    function destroyWord(word) {
        word.el.classList.add('cleared');
        const el = word.el;
        setTimeout(() => el.remove(), 200);
        words = words.filter(w => w !== word);
        if (activeWord === word) activeWord = null;
        score += word.text.length;
        wordsDestroyed++;
    }

    function loseWord(word) {
        // A word reached the ground.
        word.el.remove();
        words = words.filter(w => w !== word);
        if (activeWord === word) activeWord = null;
        lives--;
        renderLives();
        field.classList.remove('hit');
        // force reflow so the animation can replay
        void field.offsetWidth;
        field.classList.add('hit');
        if (lives <= 0) endGame();
    }

    function renderLives() {
        let hearts = '';
        for (let i = 0; i < lives; i++) hearts += '<i class="fa-solid fa-heart"></i>';
        hudLives.innerHTML = hearts || '<span class="no-lives">0</span>';
    }

    function updateHud() {
        hudScore.textContent = score;
        hudLevel.textContent = level;
        hudWpm.textContent = computeWpm();
    }

    function computeWpm() {
        if (elapsed <= 0) return 0;
        return Math.round((correctChars / 5) / (elapsed / 60));
    }

    function updateTypedBar() {
        if (activeWord) {
            typedEl.innerHTML = '<span class="gt-done">' + activeWord.text.slice(0, activeWord.typed) +
                '</span>' + activeWord.text.slice(activeWord.typed);
        } else {
            typedEl.textContent = '';
        }
    }

    function onChar(ch) {
        if (!running) return;
        totalKeys++;

        if (!activeWord) {
            // Lock onto the lowest (most urgent) word starting with this character.
            let candidate = null;
            for (const w of words) {
                if (w.text[0] === ch && (!candidate || w.y > candidate.y)) candidate = w;
            }
            if (candidate) {
                activeWord = candidate;
                if (window.GatorAnalytics) {
                    window.GatorAnalytics.recordKeystroke(ch, ch, true, { source: 'game' });
                }
                activeWord.typed = 1;
                correctChars++;
                if (activeWord.typed >= activeWord.text.length) destroyWord(activeWord);
                else renderWord(activeWord);
            }
        } else {
            const expected = activeWord.text[activeWord.typed];
            if (ch === expected) {
                if (window.GatorAnalytics) {
                    window.GatorAnalytics.recordKeystroke(expected, ch, true, { source: 'game' });
                }
                activeWord.typed++;
                correctChars++;
                if (activeWord.typed >= activeWord.text.length) {
                    destroyWord(activeWord);
                } else {
                    renderWord(activeWord);
                }
            } else if (window.GatorAnalytics) {
                window.GatorAnalytics.recordKeystroke(expected, ch, false, { source: 'game' });
            }
        }
        updateTypedBar();
        updateHud();
    }

    function tick(now) {
        if (!running) return;
        const dt = Math.min(0.05, (now - lastFrame) / 1000) || 0;
        lastFrame = now;
        elapsed = (now - startTime) / 1000;

        // Level ramps up purely with time so words keep getting faster.
        const ramp = DIFF[difficulty].ramp;
        level = Math.floor(elapsed / ramp) + 1;

        // Spawn new words on the current interval.
        spawnTimer += dt * 1000;
        if (spawnTimer >= currentSpawnInterval()) {
            spawnTimer = 0;
            spawnWord();
        }

        // Move words down. Guard against an unmeasured/zero field height (e.g. a
        // cached stylesheet) which would otherwise "land" every word instantly.
        const speed = currentSpeed();
        const fieldH = field.clientHeight > 60 ? field.clientHeight : 460;
        const floorY = fieldH - 34;
        for (const w of words.slice()) {
            w.y += speed * dt;
            w.el.style.top = w.y + 'px';
            if (w.y >= floorY) loseWord(w);
        }

        updateHud();
        if (running) rafId = requestAnimationFrame(tick);
    }

    function resetState() {
        words.forEach(w => w.el.remove());
        words = [];
        activeWord = null;
        score = 0;
        level = 1;
        lives = DIFF[difficulty].lives;
        wordsDestroyed = 0;
        correctChars = 0;
        totalKeys = 0;
        elapsed = 0;
        spawnTimer = 0;
    }

    function startGame() {
        // Self-heal if the playfield has no height (e.g. a stale cached stylesheet),
        // so words fall within a bounded, clipped area instead of landing instantly.
        if (field.clientHeight < 60) {
            field.style.height = '460px';
            field.style.position = 'relative';
            field.style.overflow = 'hidden';
        }
        resetState();
        startOverlay.classList.add('hidden');
        overOverlay.classList.add('hidden');
        renderLives();
        updateHud();
        updateTypedBar();
        running = true;
        startTime = performance.now();
        lastFrame = startTime;
        // Give the player a beat before the first word.
        spawnTimer = currentSpawnInterval() - 500;
        rafId = requestAnimationFrame(tick);
    }

    function endGame() {
        running = false;
        if (rafId) cancelAnimationFrame(rafId);
        words.forEach(w => w.el.remove());
        words = [];
        activeWord = null;
        updateTypedBar();

        const wpm = computeWpm();
        const acc = totalKeys > 0 ? Math.round((correctChars / totalKeys) * 100) : 100;
        document.getElementById('over-score').textContent = score;
        document.getElementById('over-words').textContent = wordsDestroyed;
        document.getElementById('over-wpm').textContent = wpm;
        document.getElementById('over-acc').textContent = acc + '%';

        const best = getBest();
        const overBest = document.getElementById('over-best');
        if (score > best) {
            setBest(score);
            overBest.innerHTML = '<i class="fa-solid fa-trophy"></i> New best score!';
            overBest.classList.add('new-best');
        } else {
            overBest.textContent = 'Best: ' + best;
            overBest.classList.remove('new-best');
        }
        showBestLabel();
        overOverlay.classList.remove('hidden');
    }

    function openGame() {
        hub.classList.add('hidden');
        stage.classList.remove('hidden');
        startOverlay.classList.remove('hidden');
        overOverlay.classList.add('hidden');
        running = false;
    }

    function closeGame() {
        running = false;
        if (rafId) cancelAnimationFrame(rafId);
        words.forEach(w => w.el.remove());
        words = [];
        activeWord = null;
        stage.classList.add('hidden');
        hub.classList.remove('hidden');
        showBestLabel();
    }

    // Wire up the hub card.
    document.querySelectorAll('.game-card[data-game]').forEach(card => {
        card.addEventListener('click', () => {
            if (card.dataset.game === 'falling') openGame();
        });
    });

    // Difficulty buttons.
    if (diffWrap) {
        diffWrap.querySelectorAll('.config-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                diffWrap.querySelectorAll('.config-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                difficulty = btn.dataset.diff;
            });
        });
    }

    startBtn.addEventListener('click', startGame);
    restartBtn.addEventListener('click', startGame);
    backBtn.addEventListener('click', closeGame);

    // Capture typing. Letters drive the game; Escape returns to the hub.
    document.addEventListener('keydown', (e) => {
        if (stage.classList.contains('hidden')) return;
        if (e.key === 'Escape') {
            if (running) endGame();
            else closeGame();
            return;
        }
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        if (e.key.length === 1 && /[a-zA-Z]/.test(e.key)) {
            e.preventDefault();
            onChar(e.key.toLowerCase());
        }
    });

    showBestLabel();
})();
