// Renders the Learn page as a guided learning path (path.js + lessons.js).

function getRecentWpm() {
    try {
        const hist = JSON.parse(localStorage.getItem('gatortype-wpm-history') || '[]');
        if (Array.isArray(hist) && hist.length) {
            const recent = hist.slice(-10);
            return Math.round(recent.reduce((a, b) => a + b, 0) / recent.length);
        }
    } catch (e) { /* ignore */ }
    return null;
}

function getBestWpm() {
    try { return parseInt(localStorage.getItem('gatortype-best-wpm') || '0', 10) || 0; }
    catch (e) { return 0; }
}

function badgeHtml(tier, size) {
    if (!tier || tier === 'none') return '';
    const cls = 'path-badge path-badge-' + tier + (size ? ' path-badge-' + size : '');
    const icon = window.GatorPath.badgeIcon(tier);
    const label = window.GatorPath.badgeLabel(tier);
    return '<span class="' + cls + '" title="' + label + ' badge"><i class="fa-solid ' + icon + '"></i></span>';
}

function lessonCard(lesson, i, opts) {
    opts = opts || {};
    const tier = window.GatorPath.getLessonTier(lesson.id);
    const unlocked = window.GatorPath.isLessonUnlocked(lesson.id);
    const isNext = opts.nextId === lesson.id;

    const card = document.createElement(unlocked ? 'a' : 'div');
    card.className = 'lesson-card'
        + (lesson.final ? ' lesson-card-final' : '')
        + (!unlocked ? ' lesson-card-locked' : '')
        + (isNext ? ' lesson-card-next' : '')
        + (tier !== 'none' ? ' lesson-card-done' : '');

    if (unlocked) {
        card.href = window.GatorPath.lessonUrl(lesson.id, false);
    }

    const finalTag = lesson.final
        ? '<span class="lesson-card-final-tag"><i class="fa-solid fa-flag-checkered"></i> final test</span>'
        : '';

    const lockIcon = !unlocked
        ? '<span class="lesson-card-lock"><i class="fa-solid fa-lock"></i></span>'
        : '';

    card.innerHTML =
        '<span class="lesson-card-num">' +
            (lesson.final ? '<i class="fa-solid fa-flag-checkered"></i>' : (i + 1)) +
        '</span>' +
        '<span class="lesson-card-body">' +
            '<span class="lesson-card-title">' + lesson.title + '</span>' +
            '<span class="lesson-card-desc">' + (lesson.desc || '') + '</span>' +
            finalTag +
        '</span>' +
        '<span class="lesson-card-badges">' + badgeHtml(tier) + lockIcon + '</span>' +
        (unlocked ? '<i class="fa-solid fa-chevron-right lesson-card-arrow"></i>' : '');

    return card;
}

function renderPathHero(root, stats, wpm, best) {
    const continueLesson = window.GatorPath.getContinueLesson();
    const elite = stats.eliteBadge;
    const started = window.GatorPath.getProgress().startedAt;
    const hero = document.createElement('div');
    hero.className = 'path-hero';

    let statusLine = '';
    if (elite) {
        statusLine = '<p class="path-hero-elite"><i class="fa-solid fa-crown"></i> Elite Gator — you completed the full learning path!</p>';
    } else if (stats.completed >= stats.total) {
        statusLine = '<p class="path-hero-hint">All lessons cleared. Earn Gold on the Elite final for the crown badge.</p>';
    } else if (continueLesson) {
        statusLine = '<p class="path-hero-hint">Next up: <strong>' + continueLesson.title + '</strong> · ' + continueLesson.moduleName + '</p>';
    } else {
        statusLine = '<p class="path-hero-hint">Start from the very beginning — home row, keys, words, then speed to Elite.</p>';
    }

    const ctaLabel = started
        ? (stats.completed >= stats.total ? 'Review path' : 'Continue learning path')
        : 'Start learning path';

    hero.innerHTML =
        '<div class="path-hero-top">' +
            '<div class="path-hero-main">' +
                '<div class="path-hero-label">learning path</div>' +
                '<h2 class="path-hero-title">Zero to Elite Gator</h2>' +
                statusLine +
            '</div>' +
            '<div class="path-hero-ring" style="--path-pct:' + stats.percent + '">' +
                '<div class="path-hero-ring-inner">' +
                    '<span class="path-hero-pct">' + stats.percent + '%</span>' +
                    '<span class="path-hero-count">' + stats.completed + '/' + stats.total + '</span>' +
                '</div>' +
            '</div>' +
        '</div>' +
        '<div class="path-hero-badges-row">' +
            badgeHtml('bronze', 'lg') + '<span>' + (stats.bronze + stats.silver + stats.gold) + ' earned</span>' +
            badgeHtml('silver', 'lg') + '<span>' + stats.silver + ' silver+</span>' +
            badgeHtml('gold', 'lg') + '<span>' + stats.gold + ' gold</span>' +
            (elite ? '<span class="path-elite-pill"><i class="fa-solid fa-crown"></i> Elite Gator</span>' : '') +
        '</div>' +
        '<div class="path-hero-actions">' +
            '<a class="hero-cta path-cta-primary" href="' + window.GatorPath.pathStartUrl() + '">' +
                '<i class="fa-solid fa-route"></i> ' + ctaLabel +
            '</a>' +
            (wpm != null
                ? '<span class="path-hero-wpm"><i class="fa-solid fa-gauge-high"></i> ' + wpm + ' avg · ' + best + ' best wpm</span>'
                : '<a class="path-hero-wpm path-hero-wpm-link" href="index.html"><i class="fa-solid fa-keyboard"></i> Take a speed test</a>') +
        '</div>';

    root.appendChild(hero);
}

function renderPathSections(root) {
    const modules = window.GatorPath.getModules();
    const next = window.GatorPath.getContinueLesson();
    const nextId = next ? next.id : null;

    const wrap = document.createElement('div');
    wrap.className = 'learn-block path-block';

    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'path-browse-toggle';
    toggle.innerHTML = '<i class="fa-solid fa-list"></i> Browse all sections <i class="fa-solid fa-chevron-down path-browse-chevron"></i>';
    wrap.appendChild(toggle);

    const body = document.createElement('div');
    body.className = 'path-sections path-sections-collapsed';

    let lastPhase = null;
    modules.forEach(function (mod) {
        if (mod.phase !== lastPhase) {
            lastPhase = mod.phase;
            const phaseEl = document.createElement('div');
            phaseEl.className = 'path-phase-label';
            phaseEl.innerHTML = '<span>Phase ' + mod.phase + '</span> ' + mod.phaseName;
            body.appendChild(phaseEl);
        }

        const prog = window.GatorPath.moduleProgress(mod);
        const section = document.createElement('section');
        section.className = 'level-section path-module'
            + (prog.cleared ? ' path-module-cleared' : '')
            + (nextId && mod.lessons.some(function (l) { return l.id === nextId; }) ? ' path-module-current' : '');

        const header = document.createElement('button');
        header.type = 'button';
        header.className = 'path-module-header';
        header.innerHTML =
            '<div class="level-icon"><i class="fa-solid ' + (mod.icon || 'fa-circle') + '"></i></div>' +
            '<div class="level-meta path-module-meta">' +
                '<h2 class="level-title">' + mod.name +
                    (prog.cleared ? ' <span class="path-module-cleared-tag"><i class="fa-solid fa-check"></i></span>' : '') +
                '</h2>' +
                '<p class="level-desc">' + (mod.desc || '') + '</p>' +
                '<div class="path-module-bar">' +
                    '<div class="path-module-bar-fill" style="width:' +
                        (prog.total ? Math.round((prog.done / prog.total) * 100) : 0) + '%"></div>' +
                '</div>' +
                '<p class="path-module-stat">' + prog.done + '/' + prog.total + ' lessons' +
                    (prog.finalTier !== 'none' ? ' · final: ' + window.GatorPath.badgeLabel(prog.finalTier) : '') +
                '</p>' +
            '</div>' +
            '<i class="fa-solid fa-chevron-down path-module-chevron"></i>';

        const grid = document.createElement('div');
        grid.className = 'lesson-grid path-module-lessons hidden';

        mod.lessons.forEach(function (lesson, i) {
            grid.appendChild(lessonCard(lesson, i, { nextId: nextId }));
        });

        header.addEventListener('click', function () {
            const open = !grid.classList.contains('hidden');
            grid.classList.toggle('hidden', open);
            header.classList.toggle('path-module-open', !open);
        });

        section.appendChild(header);
        section.appendChild(grid);
        body.appendChild(section);
    });

    toggle.addEventListener('click', function () {
        body.classList.toggle('path-sections-collapsed');
        toggle.classList.toggle('path-browse-open');
    });

    wrap.appendChild(body);
    root.appendChild(wrap);
}

(function renderLearnPage() {
    const root = document.getElementById('learn-content');
    if (!root || !window.GatorPath) return;
    root.innerHTML = '';

    window.GatorPath.buildPath();
    const stats = window.GatorPath.getPathStats();
    const wpm = getRecentWpm();
    const best = getBestWpm();

    renderPathHero(root, stats, wpm, best);
    renderPathSections(root);
})();
