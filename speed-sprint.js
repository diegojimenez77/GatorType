// Speed Sprint — race the clock through escalating word sprints. Complete each round before time runs out.

(function () {
    'use strict';

    var WORD_POOL = [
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
        'international', 'development', 'experience', 'technology', 'environment', 'community', 'education', 'important'
    ];

    var SPRINTS = [
        { label: 'Warm Up',    words: 8,  time: 22, maxLen: 4 },
        { label: 'Quick Feet', words: 10, time: 26, maxLen: 5 },
        { label: 'Accelerate', words: 12, time: 30, maxLen: 6 },
        { label: 'Overdrive',  words: 10, time: 32, maxLen: 8 },
        { label: 'Final Dash', words: 15, time: 38, maxLen: 12 }
    ];

    var DIFF = {
        easy:   { timeMult: 1.28, maxLenAdj: -1, scoreMult: 0.9 },
        medium: { timeMult: 1.0,  maxLenAdj: 0,  scoreMult: 1.0 },
        hard:   { timeMult: 0.82, maxLenAdj: 1,  scoreMult: 1.15 }
    };

    var BEST_KEY = 'gatortype-game-sprint-best';

    var hub = document.getElementById('game-hub');
    var stage = document.getElementById('sprint-stage');
    if (!hub || !stage) return;

    var startOverlay = document.getElementById('sprint-start');
    var overOverlay = document.getElementById('sprint-over');
    var winOverlay = document.getElementById('sprint-win');
    var startBtn = document.getElementById('sprint-start-btn');
    var restartBtn = document.getElementById('sprint-restart-btn');
    var winRestartBtn = document.getElementById('sprint-win-restart-btn');
    var backBtn = document.getElementById('sprint-back-btn');
    var diffWrap = document.getElementById('sprint-diff');

    var hudScore = document.getElementById('sprint-hud-score');
    var hudSprint = document.getElementById('sprint-hud-round');
    var hudWpm = document.getElementById('sprint-hud-wpm');
    var hudProgress = document.getElementById('sprint-hud-progress');
    var sprintLabel = document.getElementById('sprint-round-label');
    var timerFill = document.getElementById('sprint-timer-fill');
    var timerText = document.getElementById('sprint-timer-text');
    var wordEl = document.getElementById('sprint-word');
    var nextWordEl = document.getElementById('sprint-next-word');
    var dotsEl = document.getElementById('sprint-dots');
    var fieldEl = document.getElementById('sprint-field');

    var difficulty = 'easy';
    var running = false;
    var sprintIndex = 0;
    var wordQueue = [];
    var wordIndex = 0;
    var charIndex = 0;
    var sprintDeadline = 0;
    var sprintLimitMs = 0;
    var timerRaf = null;
    var score = 0;
    var sprintsCleared = 0;
    var correctChars = 0;
    var totalKeys = 0;
    var startTime = 0;
    var wordsCompleted = 0;

    function getBest() {
        try { return parseInt(localStorage.getItem(BEST_KEY), 10) || 0; } catch (e) { return 0; }
    }

    function setBest(v) {
        try { localStorage.setItem(BEST_KEY, String(v)); } catch (e) {}
    }

    function showBestLabel() {
        var label = document.getElementById('sprint-best-label');
        if (!label) return;
        var best = getBest();
        label.textContent = best > 0
            ? ('Best: ' + best + (best === 1 ? ' sprint' : ' sprints'))
            : 'Best: 0';
    }

    function currentSprint() {
        return SPRINTS[sprintIndex];
    }

    function sprintTimeMs(spec) {
        return Math.round(spec.time * 1000 * DIFF[difficulty].timeMult);
    }

    function pickWords(count, maxLen) {
        maxLen = Math.max(2, maxLen + DIFF[difficulty].maxLenAdj);
        var pool = WORD_POOL.filter(function (w) { return w.length <= maxLen; });
        if (!pool.length) pool = WORD_POOL.slice();
        var out = [];
        for (var i = 0; i < count; i++) {
            out.push(pool[Math.floor(Math.random() * pool.length)]);
        }
        return out;
    }

    function renderDots() {
        if (!dotsEl) return;
        dotsEl.innerHTML = SPRINTS.map(function (s, i) {
            var cls = 'sprint-dot';
            if (i < sprintsCleared) cls += ' sprint-dot-done';
            else if (i === sprintIndex && running) cls += ' sprint-dot-active';
            return '<span class="' + cls + '" title="' + esc(s.label) + '"></span>';
        }).join('');
    }

    function esc(s) {
        return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function renderWord() {
        if (!wordEl) return;
        var word = wordQueue[wordIndex] || '';
        var html = '';
        for (var i = 0; i < word.length; i++) {
            var cls = 'sp-char';
            if (i < charIndex) cls += ' sp-done';
            else if (i === charIndex) cls += ' sp-current';
            html += '<span class="' + cls + '">' + esc(word[i]) + '</span>';
        }
        wordEl.innerHTML = html || '&nbsp;';
        if (nextWordEl) {
            nextWordEl.textContent = wordQueue[wordIndex + 1] ? 'next: ' + wordQueue[wordIndex + 1] : '';
        }
    }

    function computeWpm() {
        var elapsed = (performance.now() - startTime) / 1000;
        if (elapsed <= 0) return 0;
        return Math.round((correctChars / 5) / (elapsed / 60));
    }

    function updateHud() {
        var spec = currentSprint();
        if (hudScore) hudScore.textContent = score;
        if (hudSprint) hudSprint.textContent = (sprintIndex + 1) + ' / ' + SPRINTS.length;
        if (hudWpm) hudWpm.textContent = computeWpm();
        if (hudProgress && spec) {
            hudProgress.textContent = wordIndex + ' / ' + spec.words;
        }
        if (sprintLabel && spec) sprintLabel.textContent = spec.label;
        renderDots();
    }

    function updateTimer() {
        if (!running || !timerFill) return;
        var now = performance.now();
        var remaining = Math.max(0, sprintDeadline - now);
        var pct = sprintLimitMs > 0 ? (remaining / sprintLimitMs) * 100 : 0;
        timerFill.style.width = Math.max(0, Math.min(100, pct)) + '%';
        timerFill.classList.toggle('sprint-timer-low', pct < 20);
        if (timerText) timerText.textContent = (remaining / 1000).toFixed(1) + 's';
        if (remaining <= 0) {
            endGame(false);
            return;
        }
        timerRaf = requestAnimationFrame(updateTimer);
    }

    function startSprint() {
        if (timerRaf) cancelAnimationFrame(timerRaf);
        var spec = currentSprint();
        wordQueue = pickWords(spec.words, spec.maxLen);
        wordIndex = 0;
        charIndex = 0;
        sprintLimitMs = sprintTimeMs(spec);
        sprintDeadline = performance.now() + sprintLimitMs;
        renderWord();
        updateHud();
        timerRaf = requestAnimationFrame(updateTimer);
    }

    function completeWord() {
        var word = wordQueue[wordIndex];
        var timeLeft = Math.max(0, sprintDeadline - performance.now());
        var timeBonus = Math.round(timeLeft / 200);
        var lenBonus = word.length * 3;
        score += Math.round((lenBonus + timeBonus) * DIFF[difficulty].scoreMult);
        wordsCompleted++;
        wordIndex++;
        charIndex = 0;

        if (wordIndex >= wordQueue.length) {
            clearSprint();
        } else {
            renderWord();
            updateHud();
            pulseField('sprint-pulse-ok');
        }
    }

    function clearSprint() {
        if (timerRaf) cancelAnimationFrame(timerRaf);
        sprintsCleared++;
        score += 50 * (sprintIndex + 1);
        sprintIndex++;
        pulseField('sprint-pulse-ok');

        if (sprintIndex >= SPRINTS.length) {
            endVictory();
            return;
        }
        setTimeout(function () {
            if (running) startSprint();
        }, 450);
    }

    function pulseField(cls) {
        if (!fieldEl) return;
        fieldEl.classList.remove('sprint-pulse-ok', 'sprint-pulse-bad');
        void fieldEl.offsetWidth;
        fieldEl.classList.add(cls);
    }

    function onChar(ch) {
        if (!running) return;
        var word = wordQueue[wordIndex];
        if (!word) return;
        totalKeys++;

        if (ch === ' ') {
            if (charIndex >= word.length) {
                completeWord();
            } else {
                if (window.GatorAnalytics && charIndex < word.length) {
                    window.GatorAnalytics.recordKeystroke(word[charIndex], ' ', false, { source: 'game' });
                }
                pulseField('sprint-pulse-bad');
            }
            return;
        }

        if (charIndex >= word.length) return;

        var expected = word[charIndex];
        if (ch === expected) {
            if (window.GatorAnalytics) {
                window.GatorAnalytics.recordKeystroke(expected, ch, true, { source: 'game' });
            }
            charIndex++;
            correctChars++;
            renderWord();
            if (charIndex >= word.length) completeWord();
        } else {
            if (window.GatorAnalytics) {
                window.GatorAnalytics.recordKeystroke(expected, ch, false, { source: 'game' });
            }
            pulseField('sprint-pulse-bad');
        }
        updateHud();
    }

    function resetState() {
        sprintIndex = 0;
        sprintsCleared = 0;
        score = 0;
        wordsCompleted = 0;
        correctChars = 0;
        totalKeys = 0;
        wordIndex = 0;
        charIndex = 0;
        wordQueue = [];
    }

    function startGame() {
        resetState();
        startOverlay.classList.add('hidden');
        overOverlay.classList.add('hidden');
        winOverlay.classList.add('hidden');
        running = true;
        startTime = performance.now();
        updateHud();
        startSprint();
    }

    function stopTimers() {
        running = false;
        if (timerRaf) cancelAnimationFrame(timerRaf);
        timerRaf = null;
    }

    function fillResults(prefix, wpm, acc) {
        document.getElementById(prefix + '-score').textContent = score;
        document.getElementById(prefix + '-wpm').textContent = wpm;
        document.getElementById(prefix + '-acc').textContent = acc + '%';
    }

    function endGame(completed) {
        stopTimers();
        var elapsed = (performance.now() - startTime) / 1000;
        var wpm = elapsed > 0 ? Math.round((correctChars / 5) / (elapsed / 60)) : 0;
        var acc = totalKeys > 0 ? Math.round((correctChars / totalKeys) * 100) : 100;

        document.getElementById('sprint-over-sprints').textContent = sprintsCleared;
        document.getElementById('sprint-over-words').textContent = wordsCompleted;
        fillResults('sprint-over', wpm, acc);

        var best = getBest();
        var overBest = document.getElementById('sprint-over-best');
        if (sprintsCleared > best) {
            setBest(sprintsCleared);
            overBest.innerHTML = '<i class="fa-solid fa-trophy"></i> New best — ' + sprintsCleared + ' sprints!';
            overBest.classList.add('new-best');
        } else {
            overBest.textContent = 'Best: ' + best + ' sprints cleared';
            overBest.classList.remove('new-best');
        }
        showBestLabel();
        overOverlay.classList.remove('hidden');
    }

    function endVictory() {
        stopTimers();
        var elapsed = (performance.now() - startTime) / 1000;
        var wpm = elapsed > 0 ? Math.round((correctChars / 5) / (elapsed / 60)) : 0;
        var acc = totalKeys > 0 ? Math.round((correctChars / totalKeys) * 100) : 100;

        document.getElementById('sprint-win-words').textContent = wordsCompleted;
        fillResults('sprint-win', wpm, acc);

        if (SPRINTS.length > getBest()) setBest(SPRINTS.length);
        showBestLabel();
        winOverlay.classList.remove('hidden');
    }

    function openGame() {
        hub.classList.add('hidden');
        stage.classList.remove('hidden');
        startOverlay.classList.remove('hidden');
        overOverlay.classList.add('hidden');
        winOverlay.classList.add('hidden');
        stopTimers();
        renderDots();
    }

    function closeGame() {
        stopTimers();
        stage.classList.add('hidden');
        hub.classList.remove('hidden');
        showBestLabel();
    }

    document.querySelectorAll('.game-card[data-game="sprint"]').forEach(function (card) {
        card.addEventListener('click', openGame);
    });

    if (diffWrap) {
        diffWrap.querySelectorAll('.config-btn').forEach(function (btn) {
            btn.addEventListener('click', function () {
                diffWrap.querySelectorAll('.config-btn').forEach(function (b) { b.classList.remove('active'); });
                btn.classList.add('active');
                difficulty = btn.dataset.diff;
            });
        });
    }

    if (startBtn) startBtn.addEventListener('click', startGame);
    if (restartBtn) restartBtn.addEventListener('click', startGame);
    if (winRestartBtn) winRestartBtn.addEventListener('click', startGame);
    if (backBtn) backBtn.addEventListener('click', closeGame);

    document.addEventListener('keydown', function (e) {
        if (stage.classList.contains('hidden')) return;
        if (e.key === 'Escape') {
            stopTimers();
            closeGame();
            return;
        }
        if (!running) return;
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        if (e.key === ' ') {
            e.preventDefault();
            onChar(' ');
            return;
        }
        if (e.key.length === 1 && /[a-zA-Z]/.test(e.key)) {
            e.preventDefault();
            onChar(e.key.toLowerCase());
        }
    });

    showBestLabel();
})();
