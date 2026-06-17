// GatorType AI Coach — a built-in, offline analysis engine.
// Primary source of truth is the "skill assessment": a fixed test (run from
// index.html?assess=1) that scores all five dimensions. The first assessment is
// the baseline; every later one is overlaid on the radar as a progress layer.
// If no assessment has been taken yet, we fall back to a cumulative estimate
// derived from normal practice.

const MIN_ATTEMPTS = 12;       // samples before a cumulative category is "measured"
const BRAND = '#e2b714';       // gold (baseline)
const LATEST_COLOR = '#4a9eff'; // blue (latest)
const DIM_LABELS = ['Speed', 'Accuracy', 'Numbers', 'Punctuation', 'Symbols'];

// ---- data access ---------------------------------------------------------
function readJSON(key, fallback) {
    try {
        const v = JSON.parse(localStorage.getItem(key) || 'null');
        return v == null ? fallback : v;
    } catch (e) { return fallback; }
}

function readWpmHistory() {
    const h = readJSON('gatortype-wpm-history', []);
    return Array.isArray(h) ? h : [];
}

function recentAvgWpm(hist) {
    if (!hist.length) return null;
    const recent = hist.slice(-10);
    return Math.round(recent.reduce((a, b) => a + b, 0) / recent.length);
}

// ---- scoring (cumulative fallback) ---------------------------------------
function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }
function accuracyScore(pct) { return clamp(Math.round((pct - 70) / 30 * 100), 0, 100); }
function speedScore(wpm) { return clamp(Math.round(wpm / 1.2), 0, 100); }

function categoryDim(key, label, profile) {
    const pair = Array.isArray(profile[key]) ? profile[key] : [0, 0];
    const attempts = pair[0], correct = pair[1];
    if (attempts < MIN_ATTEMPTS) return { label, score: 0, status: 'unmeasured', detail: 'Not practiced yet' };
    const pct = Math.round((correct / attempts) * 100);
    return { label, score: accuracyScore(pct), status: 'measured', detail: pct + '% correct' };
}

function cumulativeDims() {
    const profile = readJSON('gatortype-skill-profile', {}) || {};
    const avgWpm = recentAvgWpm(readWpmHistory());
    const overall = Array.isArray(profile.overall) ? profile.overall : [0, 0];
    const overallPct = overall[0] >= MIN_ATTEMPTS ? Math.round((overall[1] / overall[0]) * 100) : null;
    return [
        avgWpm == null
            ? { label: 'Speed', score: 0, status: 'unmeasured', detail: 'No tests yet' }
            : { label: 'Speed', score: speedScore(avgWpm), status: 'measured', detail: avgWpm + ' wpm avg' },
        overallPct == null
            ? { label: 'Accuracy', score: 0, status: 'unmeasured', detail: 'No tests yet' }
            : { label: 'Accuracy', score: accuracyScore(overallPct), status: 'measured', detail: overallPct + '% correct' },
        categoryDim('numbers', 'Numbers', profile),
        categoryDim('punctuation', 'Punctuation', profile),
        categoryDim('symbols', 'Symbols', profile),
    ];
}

// ---- assessment snapshots ------------------------------------------------
function snapshotToDims(s) {
    const mk = (label, score, detail) => ({
        label,
        score: score == null ? 0 : score,
        status: score == null ? 'unmeasured' : 'measured',
        detail,
    });
    return [
        mk('Speed', s.speed, s.wpm != null ? s.wpm + ' wpm' : ''),
        mk('Accuracy', s.accuracy, s.accPct != null ? s.accPct + '% correct' : ''),
        mk('Numbers', s.numbers, s.numPct != null ? s.numPct + '% correct' : 'not enough samples'),
        mk('Punctuation', s.punctuation, s.punPct != null ? s.punPct + '% correct' : 'not enough samples'),
        mk('Symbols', s.symbols, s.symPct != null ? s.symPct + '% correct' : 'not enough samples'),
    ];
}

function snapVals(s) {
    return [s.speed, s.accuracy, s.numbers, s.punctuation, s.symbols].map(v => (v == null ? 0 : v));
}

function overallScore(dims) {
    const measured = dims.filter(d => d.status === 'measured');
    return measured.length ? Math.round(measured.reduce((a, d) => a + d.score, 0) / measured.length) : 0;
}

function fmtDate(t) {
    try { return new Date(t).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }); }
    catch (e) { return ''; }
}

// ---- recommendations -----------------------------------------------------
function statusWord(dim) {
    if (dim.status === 'unmeasured') return 'Not measured';
    if (dim.score >= 80) return 'Excellent';
    if (dim.score >= 65) return 'Strong';
    if (dim.score >= 45) return 'Fair';
    return 'Needs work';
}

function lessonTitle(id) {
    const all = [];
    (window.LESSONS || []).forEach(g => g.lessons.forEach(l => all.push(l)));
    (window.WPM_TIERS || []).forEach(t => t.lessons.forEach(l => all.push(l)));
    const found = all.find(l => l.id === id);
    return found ? found.title : id;
}

function speedLessonFor(avgWpm) {
    const tiers = window.WPM_TIERS || [];
    if (avgWpm != null) {
        const tier = tiers.find(t => avgWpm >= t.min && avgWpm < t.max);
        if (tier && tier.lessons.length) return tier.lessons[0].id;
    }
    return 'sp-pr-1';
}

const REMEDY = {
    Speed: { reason: 'Build raw speed with frequent-word sprints at your level.' },
    Accuracy: { lesson: 'sp-bg-1', reason: 'Slow down and lock in precision before pushing speed.' },
    Numbers: { lesson: 'a-1', reason: 'Drill digits inside data-rich text to stop reaching blindly.' },
    Punctuation: { lesson: 'i-2', reason: 'Practice commas, periods and capitals in real sentences.' },
    Symbols: { lesson: 'a-3', reason: 'Train brackets and operators with real source code.' },
};

function recommendationsFor(dims, avgWpm) {
    const weak = dims
        .filter(d => d.status === 'unmeasured' || d.score < 65)
        .sort((a, b) => {
            if (a.status !== b.status) return a.status === 'unmeasured' ? -1 : 1;
            return a.score - b.score;
        })
        .slice(0, 4);

    return weak.map(d => {
        const r = REMEDY[d.label] || {};
        const lessonId = d.label === 'Speed' ? speedLessonFor(avgWpm) : r.lesson;
        return { dim: d, lessonId, lessonTitle: lessonTitle(lessonId), reason: r.reason || 'Targeted practice recommended.' };
    });
}

// ---- rendering -----------------------------------------------------------
let radarChart = null;

function renderRadar(datasets) {
    const canvas = document.getElementById('skillRadar');
    if (!canvas || typeof Chart === 'undefined') return;
    Chart.defaults.color = '#646669';
    Chart.defaults.font.family = "'Inter', sans-serif";
    if (radarChart) radarChart.destroy();

    radarChart = new Chart(canvas.getContext('2d'), {
        type: 'radar',
        data: { labels: DIM_LABELS, datasets },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom',
                    labels: { filter: item => !!item.text, usePointStyle: true, padding: 16 },
                },
            },
            scales: {
                r: {
                    min: 0, max: 100,
                    ticks: { stepSize: 20, backdropColor: 'transparent', showLabelBackdrop: false },
                    grid: { color: 'rgba(100, 102, 105, 0.25)' },
                    angleLines: { color: 'rgba(100, 102, 105, 0.25)' },
                    pointLabels: { color: '#d1d0c5', font: { size: 13, weight: '500' } },
                },
            },
        },
    });
}

function layer(label, data, color, opts) {
    opts = opts || {};
    return {
        label: label,
        data: data,
        fill: opts.fill !== false,
        backgroundColor: opts.bg || 'rgba(226, 183, 20, 0.15)',
        borderColor: color,
        borderWidth: opts.width || 2,
        pointBackgroundColor: color,
        pointBorderColor: '#0f1115',
        pointRadius: opts.points === false ? 0 : 4,
        pointHoverRadius: opts.points === false ? 0 : 6,
        order: opts.order || 0,
    };
}

function renderSummary(dims) {
    const measured = dims.filter(d => d.status === 'measured');
    const iq = overallScore(dims);
    const sorted = measured.slice().sort((a, b) => b.score - a.score);
    const top = sorted[0];
    const bottom = sorted[sorted.length - 1];
    const unmeasured = dims.filter(d => d.status === 'unmeasured').map(d => d.label);

    let line = '';
    if (top && bottom && top !== bottom) {
        line = 'Your strongest skill is <strong>' + top.label + '</strong> and your weakest is <strong>' + bottom.label + '</strong>.';
    } else if (top) {
        line = 'Keep practicing to round out your profile.';
    }
    if (unmeasured.length) {
        line += ' Not measured yet: <strong>' + unmeasured.join(', ') + '</strong>.';
    }
    document.getElementById('coach-iq').innerText = iq;
    document.getElementById('coach-summary').innerHTML = line;
}

function renderBreakdown(dims) {
    const root = document.getElementById('coach-breakdown');
    root.innerHTML = '';
    dims.forEach(d => {
        const item = document.createElement('div');
        item.className = 'skill-row' + (d.status === 'unmeasured' ? ' unmeasured' : '');
        const pct = d.status === 'unmeasured' ? 0 : d.score;
        item.innerHTML =
            '<div class="skill-row-head"><span class="skill-name">' + d.label + '</span>' +
            '<span class="skill-status">' + statusWord(d) + '</span></div>' +
            '<div class="skill-bar"><div class="skill-bar-fill" style="width:' + pct + '%"></div></div>' +
            '<div class="skill-detail">' + (d.detail || '') + '</div>';
        root.appendChild(item);
    });
}

function renderWeakKeys() {
    const block = document.getElementById('coach-weak-keys');
    const list = document.getElementById('coach-weak-keys-list');
    if (!block || !list || !window.GatorAnalysis) return;
    const a = window.GatorAnalysis.getAnalysis();
    if (!a.ready || !a.weakest.length) {
        block.classList.add('hidden');
        return;
    }
    block.classList.remove('hidden');
    list.innerHTML = a.weakest.slice(0, 5).map(function (s) {
        const label = window.GatorAnalysis.displayChar(s.char);
        return '<li><kbd>' + label.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</kbd>' +
            '<span class="skill-key-acc">' + s.accuracy + '%</span>' +
            '<span class="skill-key-n">' + s.attempts + '</span></li>';
    }).join('');
}

function renderRecommendations(recs) {
    const root = document.getElementById('coach-recs');
    const empty = document.getElementById('coach-recs-empty');
    root.innerHTML = '';
    if (!recs.length) { if (empty) empty.classList.remove('hidden'); return; }
    if (empty) empty.classList.add('hidden');
    recs.forEach(rec => {
        const card = document.createElement('div');
        card.className = 'rec-card';
        card.innerHTML =
            '<div class="rec-head"><span class="rec-dim">' + rec.dim.label + '</span>' +
            '<span class="rec-status">' + statusWord(rec.dim) + '</span></div>' +
            '<p class="rec-reason">' + rec.reason + '</p>' +
            '<a class="rec-cta" href="index.html?lesson=' + encodeURIComponent(rec.lessonId) + '">' +
            '<i class="fa-solid fa-play"></i> ' + rec.lessonTitle + '</a>';
        root.appendChild(card);
    });
}

function setAssessmentCta(hasBaseline) {
    const btn = document.getElementById('assess-btn');
    if (!btn) return;
    btn.href = 'index.html?assess=1';
    btn.innerHTML = '<i class="fa-solid fa-flask"></i> ' + (hasBaseline ? 'Retake assessment' : 'Take the assessment test');
}

function setProgressMeta(baseline, latest, count) {
    const meta = document.getElementById('coach-progress');
    if (!meta) return;
    if (!baseline) { meta.innerHTML = ''; return; }
    if (count < 2 || latest === baseline) {
        meta.innerHTML = 'Baseline set on <strong>' + fmtDate(baseline.t) + '</strong>. Retake the assessment to track progress on a second layer.';
        return;
    }
    const delta = overallScore(snapshotToDims(latest)) - overallScore(snapshotToDims(baseline));
    const sign = delta >= 0 ? '+' : '';
    meta.innerHTML = 'Baseline <strong>' + fmtDate(baseline.t) + '</strong> vs latest <strong>' + fmtDate(latest.t) +
        '</strong> &middot; overall <strong>' + sign + delta + '</strong> points (' + count + ' assessments).';
}

// ---- boot ----------------------------------------------------------------
(function initCoach() {
    const baseline = readJSON('gatortype-coach-baseline', null);
    let snaps = readJSON('gatortype-coach-snapshots', []);
    if (!Array.isArray(snaps)) snaps = [];
    const cumulative = cumulativeDims();
    const hasCumulative = cumulative.some(d => d.status === 'measured');
    const avgWpm = recentAvgWpm(readWpmHistory());

    const emptyState = document.getElementById('coach-empty');
    const report = document.getElementById('coach-report');

    setAssessmentCta(!!baseline);

    // Nothing to show at all.
    if (!baseline && !hasCumulative) {
        if (emptyState) emptyState.classList.remove('hidden');
        if (report) report.classList.add('hidden');
        return;
    }
    if (emptyState) emptyState.classList.add('hidden');
    if (report) report.classList.remove('hidden');

    let reportDims;

    if (baseline) {
        const latest = snaps.length ? snaps[snaps.length - 1] : baseline;
        const datasets = [];

        // Faint progress layers for the in-between assessments (no legend entry).
        for (let i = 1; i < snaps.length - 1; i++) {
            datasets.push(layer('', snapVals(snaps[i]), 'rgba(150,150,150,0.5)', {
                fill: false, width: 1, points: false, order: 5,
            }));
        }
        // Baseline (gold) underneath the latest (blue).
        datasets.push(layer('Baseline', snapVals(baseline), BRAND, {
            bg: 'rgba(226, 183, 20, 0.12)', order: 2,
        }));
        if (latest !== baseline) {
            datasets.push(layer('Latest', snapVals(latest), LATEST_COLOR, {
                bg: 'rgba(74, 158, 255, 0.15)', order: 1,
            }));
        }
        renderRadar(datasets);
        reportDims = snapshotToDims(latest);
        setProgressMeta(baseline, latest, snaps.length);
    } else {
        // No assessment yet: show the cumulative estimate and nudge to baseline.
        renderRadar([layer('Current estimate', cumulative.map(d => d.score), BRAND)]);
        reportDims = cumulative;
        const meta = document.getElementById('coach-progress');
        if (meta) meta.innerHTML = 'This is an estimate from your practice. Take the assessment to set a <strong>baseline</strong> and track progress.';
    }

    renderSummary(reportDims);
    renderBreakdown(reportDims);
    renderWeakKeys();
    renderRecommendations(recommendationsFor(reportDims, avgWpm));
})();
