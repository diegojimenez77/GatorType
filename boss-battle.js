// Boss Battle — type attack phrases to defeat a chain of typing bosses before they drain your HP.

(function () {
    'use strict';

    var BOSSES = [
        {
            name: 'Typo Troll',
            icon: 'fa-hammer',
            hp: 100,
            bossDamage: 10,
            timePerChar: 450,
            minTime: 3200,
            phrases: [
                'the', 'and', 'for', 'you', 'was', 'his', 'her', 'can', 'all', 'but',
                'not', 'one', 'our', 'out', 'day', 'get', 'has', 'him', 'how', 'its'
            ]
        },
        {
            name: 'Shift Wyvern',
            icon: 'fa-dragon',
            hp: 130,
            bossDamage: 12,
            timePerChar: 420,
            minTime: 3600,
            phrases: [
                'The', 'And', 'You', 'Type', 'Fast', 'Keys', 'Word', 'Speed', 'Focus', 'Sharp',
                'Strike', 'Power', 'Combo', 'Attack', 'Dragon', 'Battle', 'Gator', 'Elite'
            ]
        },
        {
            name: 'Combo Bandit',
            icon: 'fa-user-ninja',
            hp: 155,
            bossDamage: 14,
            timePerChar: 380,
            minTime: 2800,
            phrases: [
                'th', 'he', 'in', 'er', 'an', 're', 'on', 'at', 'en', 'nd',
                'ti', 'es', 'or', 'te', 'of', 'ed', 'is', 'it', 'st', 'to'
            ]
        },
        {
            name: 'Phrase Phantom',
            icon: 'fa-ghost',
            hp: 175,
            bossDamage: 16,
            timePerChar: 360,
            minTime: 4500,
            phrases: [
                'of the', 'in the', 'to the', 'on the', 'and the', 'for the', 'at the',
                'it is', 'this is', 'that is', 'there is', 'as well', 'more than', 'by the way'
            ]
        },
        {
            name: 'Grammar Golem',
            icon: 'fa-chess-rook',
            hp: 210,
            bossDamage: 18,
            timePerChar: 340,
            minTime: 5000,
            phrases: [
                'type fast', 'stay sharp', 'boss battle', 'never quit', 'win today',
                'keep focus', 'hit combo', 'break free', 'final boss', 'gator type'
            ]
        }
    ];

    var DIFF = {
        easy:   { playerHp: 120, timeMult: 1.35, bossHpMult: 0.85, bossDmgMult: 0.75, wrongDmg: 3 },
        medium: { playerHp: 100, timeMult: 1.0,  bossHpMult: 1.0,  bossDmgMult: 1.0,  wrongDmg: 4 },
        hard:   { playerHp: 80,  timeMult: 0.78, bossHpMult: 1.15, bossDmgMult: 1.25, wrongDmg: 6 }
    };

    var BEST_KEY = 'gatortype-game-boss-best';

    var hub = document.getElementById('game-hub');
    var stage = document.getElementById('boss-stage');
    if (!hub || !stage) return;

    var startOverlay = document.getElementById('boss-start');
    var overOverlay = document.getElementById('boss-over');
    var winOverlay = document.getElementById('boss-win');
    var startBtn = document.getElementById('boss-start-btn');
    var restartBtn = document.getElementById('boss-restart-btn');
    var winRestartBtn = document.getElementById('boss-win-restart-btn');
    var backBtn = document.getElementById('boss-back-btn');
    var diffWrap = document.getElementById('boss-diff');

    var bossNameEl = document.getElementById('boss-name');
    var bossIconEl = document.getElementById('boss-icon');
    var bossHpFill = document.getElementById('boss-hp-fill');
    var bossHpText = document.getElementById('boss-hp-text');
    var playerHpFill = document.getElementById('player-hp-fill');
    var playerHpText = document.getElementById('player-hp-text');
    var timerFill = document.getElementById('boss-timer-fill');
    var phraseEl = document.getElementById('boss-phrase');
    var arenaEl = document.getElementById('boss-arena');
    var hudScore = document.getElementById('boss-hud-score');
    var hudBossNum = document.getElementById('boss-hud-num');
    var hudCombo = document.getElementById('boss-hud-combo');

    var difficulty = 'easy';
    var running = false;
    var bossIndex = 0;
    var bossHp = 0;
    var bossHpMax = 0;
    var playerHp = 0;
    var playerHpMax = 0;
    var phrase = '';
    var phraseIndex = 0;
    var phraseStartTime = 0;
    var phraseLimitMs = 0;
    var phraseDeadline = 0;
    var timerRaf = null;
    var score = 0;
    var combo = 0;
    var bossesDefeated = 0;
    var correctChars = 0;
    var totalKeys = 0;
    var startTime = 0;

    function getBest() {
        try { return parseInt(localStorage.getItem(BEST_KEY), 10) || 0; } catch (e) { return 0; }
    }

    function setBest(v) {
        try { localStorage.setItem(BEST_KEY, String(v)); } catch (e) {}
    }

    function showBestLabel() {
        var label = document.getElementById('boss-best-label');
        if (label) {
            var best = getBest();
            label.textContent = best > 0 ? ('Best: ' + best + (best === 1 ? ' boss' : ' bosses')) : 'Best: 0';
        }
    }

    function pickPhrase(boss) {
        return boss.phrases[Math.floor(Math.random() * boss.phrases.length)];
    }

    function phraseTimeLimit(text, boss) {
        var d = DIFF[difficulty];
        var ms = Math.max(boss.minTime, text.length * boss.timePerChar);
        return Math.round(ms * d.timeMult);
    }

    function currentBoss() {
        return BOSSES[bossIndex];
    }

    function scaledBossHp(boss) {
        return Math.round(boss.hp * DIFF[difficulty].bossHpMult);
    }

    function renderPhrase() {
        if (!phraseEl) return;
        var html = '';
        for (var i = 0; i < phrase.length; i++) {
            var ch = phrase[i];
            var display = ch === ' ' ? '&nbsp;' : esc(ch);
            var cls = 'bp-char';
            if (i < phraseIndex) cls += ' bp-done';
            else if (i === phraseIndex) cls += ' bp-current';
            html += '<span class="' + cls + '">' + display + '</span>';
        }
        phraseEl.innerHTML = html;
    }

    function esc(s) {
        return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function updateBars() {
        if (bossHpFill) bossHpFill.style.width = Math.max(0, (bossHp / bossHpMax) * 100) + '%';
        if (bossHpText) bossHpText.textContent = Math.max(0, bossHp) + ' / ' + bossHpMax;
        if (playerHpFill) playerHpFill.style.width = Math.max(0, (playerHp / playerHpMax) * 100) + '%';
        if (playerHpText) playerHpText.textContent = Math.max(0, playerHp) + ' / ' + playerHpMax;
        if (hudScore) hudScore.textContent = score;
        if (hudBossNum) hudBossNum.textContent = (bossIndex + 1) + ' / ' + BOSSES.length;
        if (hudCombo) hudCombo.textContent = combo;
    }

    function updateBossDisplay() {
        var boss = currentBoss();
        if (bossNameEl) bossNameEl.textContent = boss.name;
        if (bossIconEl) bossIconEl.className = 'boss-sprite fa-solid ' + boss.icon;
    }

    function bossHitAnim() {
        if (!arenaEl) return;
        arenaEl.classList.remove('boss-hit');
        void arenaEl.offsetWidth;
        arenaEl.classList.add('boss-hit');
    }

    function playerHitAnim() {
        if (!arenaEl) return;
        arenaEl.classList.remove('player-hit');
        void arenaEl.offsetWidth;
        arenaEl.classList.add('player-hit');
    }

    function startPhrase() {
        if (timerRaf) cancelAnimationFrame(timerRaf);
        var boss = currentBoss();
        phrase = pickPhrase(boss);
        phraseIndex = 0;
        phraseLimitMs = phraseTimeLimit(phrase, boss);
        phraseStartTime = performance.now();
        phraseDeadline = phraseStartTime + phraseLimitMs;
        renderPhrase();
        timerRaf = requestAnimationFrame(updateTimerBar);
    }

    function updateTimerBar() {
        if (!running || !timerFill) return;
        var now = performance.now();
        var remaining = Math.max(0, phraseDeadline - now);
        var pct = phraseLimitMs > 0 ? Math.max(0, Math.min(100, (remaining / phraseLimitMs) * 100)) : 0;
        timerFill.style.width = pct + '%';
        timerFill.classList.toggle('boss-timer-low', pct < 25);
        if (remaining <= 0) {
            bossAttack('timeout');
            return;
        }
        timerRaf = requestAnimationFrame(updateTimerBar);
    }

    function dealBossDamage(amount) {
        bossHp = Math.max(0, bossHp - amount);
        score += amount;
        combo++;
        bossHitAnim();
        updateBars();
        if (bossHp <= 0) defeatBoss();
        else startPhrase();
    }

    function defeatBoss() {
        bossesDefeated++;
        bossIndex++;
        combo = 0;
        if (bossIndex >= BOSSES.length) {
            endVictory();
            return;
        }
        var boss = currentBoss();
        bossHpMax = scaledBossHp(boss);
        bossHp = bossHpMax;
        updateBossDisplay();
        updateBars();
        startPhrase();
    }

    function bossAttack(reason) {
        if (!running) return;
        if (timerRaf) cancelAnimationFrame(timerRaf);
        var boss = currentBoss();
        var dmg = Math.round(boss.bossDamage * DIFF[difficulty].bossDmgMult);
        playerHp = Math.max(0, playerHp - dmg);
        combo = 0;
        playerHitAnim();
        updateBars();
        if (playerHp <= 0) {
            endGame();
            return;
        }
        startPhrase();
    }

    function completePhrase() {
        if (timerRaf) cancelAnimationFrame(timerRaf);
        var remaining = Math.max(0, phraseDeadline - performance.now());
        var limit = phraseTimeLimit(phrase, currentBoss());
        var speedBonus = remaining > limit * 0.4 ? 12 : remaining > limit * 0.2 ? 6 : 0;
        var dmg = Math.round(phrase.length * 2.8) + speedBonus;
        dealBossDamage(dmg);
    }

    function onChar(ch) {
        if (!running || phraseIndex >= phrase.length) return;
        totalKeys++;
        var expected = phrase[phraseIndex];

        if (ch === expected) {
            if (window.GatorAnalytics) {
                window.GatorAnalytics.recordKeystroke(expected, ch, true, { source: 'game' });
            }
            phraseIndex++;
            correctChars++;
            renderPhrase();
            if (phraseIndex >= phrase.length) completePhrase();
        } else {
            if (window.GatorAnalytics) {
                window.GatorAnalytics.recordKeystroke(expected, ch, false, { source: 'game' });
            }
            playerHp = Math.max(0, playerHp - DIFF[difficulty].wrongDmg);
            combo = 0;
            playerHitAnim();
            updateBars();
            if (playerHp <= 0) endGame();
        }
    }

    function resetState() {
        bossIndex = 0;
        score = 0;
        combo = 0;
        bossesDefeated = 0;
        correctChars = 0;
        totalKeys = 0;
        playerHpMax = DIFF[difficulty].playerHp;
        playerHp = playerHpMax;
        var boss = currentBoss();
        bossHpMax = scaledBossHp(boss);
        bossHp = bossHpMax;
        updateBossDisplay();
        updateBars();
    }

    function startGame() {
        resetState();
        startOverlay.classList.add('hidden');
        overOverlay.classList.add('hidden');
        winOverlay.classList.add('hidden');
        running = true;
        startTime = performance.now();
        startPhrase();
    }

    function stopTimers() {
        running = false;
        if (timerRaf) cancelAnimationFrame(timerRaf);
        timerRaf = null;
    }

    function endGame() {
        stopTimers();
        var elapsed = (performance.now() - startTime) / 1000;
        var wpm = elapsed > 0 ? Math.round((correctChars / 5) / (elapsed / 60)) : 0;
        var acc = totalKeys > 0 ? Math.round((correctChars / totalKeys) * 100) : 100;

        document.getElementById('boss-over-score').textContent = score;
        document.getElementById('boss-over-defeated').textContent = bossesDefeated;
        document.getElementById('boss-over-wpm').textContent = wpm;
        document.getElementById('boss-over-acc').textContent = acc + '%';

        var best = getBest();
        var overBest = document.getElementById('boss-over-best');
        if (bossesDefeated > best) {
            setBest(bossesDefeated);
            overBest.innerHTML = '<i class="fa-solid fa-trophy"></i> New best — ' + bossesDefeated + ' bosses!';
            overBest.classList.add('new-best');
        } else {
            overBest.textContent = 'Best: ' + best + ' bosses defeated';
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

        document.getElementById('boss-win-score').textContent = score;
        document.getElementById('boss-win-wpm').textContent = wpm;
        document.getElementById('boss-win-acc').textContent = acc + '%';

        var best = getBest();
        if (BOSSES.length > best) {
            setBest(BOSSES.length);
        }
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
    }

    function closeGame() {
        stopTimers();
        stage.classList.add('hidden');
        hub.classList.remove('hidden');
        showBestLabel();
    }

    document.querySelectorAll('.game-card[data-game="boss"]').forEach(function (card) {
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
            if (running) stopTimers();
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
        if (e.key.length === 1) {
            e.preventDefault();
            onChar(e.key);
        }
    });

    showBestLabel();
})();
