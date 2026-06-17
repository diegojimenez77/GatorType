let chartInstance = null;

var HEATMAP_ROWS = [
    ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '='],
    ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '[', ']', '\\'],
    ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';', "'"],
    ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/']
];

var CATEGORY_LABELS = {
    letters: 'Letters',
    numbers: 'Numbers',
    punctuation: 'Punctuation',
    symbols: 'Symbols',
    other: 'Other'
};

function renderSkillAnalysis() {
    const card = document.getElementById('skill-analysis-card');
    if (!card || !window.GatorAnalysis) return;

    const a = window.GatorAnalysis.getAnalysis();

    if (!a.ready) {
        const need = a.minRequired || 8;
        const have = a.totalAttempts || 0;
        card.innerHTML =
            '<h3><i class="fa-solid fa-chart-pie"></i> Typing analysis</h3>' +
            '<p class="skill-analysis-empty">Complete a few lessons or tests to unlock key-level analysis. ' +
            '<strong>' + have + '</strong> / ' + need + ' keystrokes recorded so far.</p>' +
            '<a class="path-profile-link" href="learn.html"><i class="fa-solid fa-route"></i> Start learning path</a>';
        return;
    }

    const updated = a.updatedAt
        ? 'Updated ' + new Date(a.updatedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
        : '';

    let catHtml = '';
    ['letters', 'numbers', 'punctuation', 'symbols'].forEach(function (key) {
        const c = a.categories[key];
        if (!c) return;
        const pct = c.measured && c.accuracy != null ? c.accuracy : null;
        const cls = pct == null ? 'na' : pct >= 95 ? 'good' : pct >= 85 ? 'mid' : 'weak';
        catHtml +=
            '<div class="skill-cat-pill skill-cat-' + cls + '">' +
                '<span class="skill-cat-name">' + CATEGORY_LABELS[key] + '</span>' +
                '<span class="skill-cat-val">' + (pct != null ? pct + '%' : '—') + '</span>' +
            '</div>';
    });

    function keyList(items, emptyMsg) {
        if (!items.length) return '<p class="skill-list-empty">' + emptyMsg + '</p>';
        return '<ul class="skill-key-list">' + items.map(function (s) {
            const label = window.GatorAnalysis.displayChar(s.char);
            return '<li><kbd>' + esc(label) + '</kbd><span class="skill-key-acc">' + s.accuracy + '%</span><span class="skill-key-n">' + s.attempts + '</span></li>';
        }).join('') + '</ul>';
    }

    function esc(s) {
        return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    let heatHtml = '<div class="skill-heatmap">';
    HEATMAP_ROWS.forEach(function (row) {
        heatHtml += '<div class="skill-heatmap-row">';
        row.forEach(function (ch) {
            const d = a.heatmap[ch];
            const lvl = d ? d.level : 0;
            const title = d ? esc(ch) + ': ' + d.accuracy + '% (' + d.attempts + ' samples)' : esc(ch) + ': no data';
            heatHtml += '<span class="skill-hm-key hm-lvl-' + lvl + '" title="' + title + '">' + esc(ch === '\\' ? '\\' : ch) + '</span>';
        });
        heatHtml += '</div>';
    });
    heatHtml += '</div>';

    let fingerHtml = '<div class="skill-finger-bars">';
    a.fingers.filter(function (f) { return f.measured; }).forEach(function (f) {
        const pct = f.accuracy || 0;
        fingerHtml +=
            '<div class="skill-finger-row">' +
                '<span class="skill-finger-label">' + esc(f.label) + '</span>' +
                '<div class="skill-finger-track"><div class="skill-finger-fill" style="width:' + pct + '%"></div></div>' +
                '<span class="skill-finger-pct">' + pct + '%</span>' +
            '</div>';
    });
    fingerHtml += '</div>';

    let insightHtml = a.insights.length
        ? '<ul class="skill-insights">' + a.insights.map(function (line) { return '<li>' + line + '</li>'; }).join('') + '</ul>'
        : '';

    let drillHtml = a.drills.length
        ? '<div class="skill-drills">' + a.drills.map(function (d) {
            return '<a class="skill-drill-link" href="index.html?lesson=' + encodeURIComponent(d.id) + '">' +
                '<i class="fa-solid fa-dumbbell"></i> ' + esc(d.title) +
                '<span class="skill-drill-reason">' + esc(d.reason) + '</span></a>';
        }).join('') + '</div>'
        : '';

    card.innerHTML =
        '<div class="skill-analysis-head">' +
            '<h3><i class="fa-solid fa-chart-pie"></i> Typing analysis</h3>' +
            (updated ? '<span class="skill-analysis-updated">' + updated + '</span>' : '') +
        '</div>' +
        '<p class="skill-analysis-sub">Based on ' + a.totalAttempts.toLocaleString() + ' keystrokes across practice, lessons, games, and the learning path.</p>' +
        '<div class="skill-cat-row">' + catHtml + '</div>' +
        insightHtml +
        '<div class="skill-analysis-grid">' +
            '<div class="skill-panel"><h4>Weakest keys</h4>' + keyList(a.weakest, 'Not enough data yet.') + '</div>' +
            '<div class="skill-panel"><h4>Strongest keys</h4>' + keyList(a.strongest, 'Keep practicing to find standouts.') + '</div>' +
        '</div>' +
        '<div class="skill-panel skill-panel-full"><h4>Keyboard heatmap</h4><p class="skill-hm-legend"><span class="hm-lvl--1">weak</span> → <span class="hm-lvl-4">strong</span> · grey = not enough data</p>' + heatHtml + '</div>' +
        '<div class="skill-panel skill-panel-full"><h4>Accuracy by finger</h4>' + fingerHtml + '</div>' +
        (drillHtml ? '<div class="skill-panel skill-panel-full"><h4>Recommended drills</h4>' + drillHtml + '</div>' : '');
}

function renderPathProfileCard() {
    const card = document.getElementById('path-profile-card');
    if (!card || !window.GatorPath) return;

    window.GatorPath.buildPath();
    const stats = window.GatorPath.getPathStats();
    const progress = window.GatorPath.getProgress();

    if (!progress.startedAt && stats.completed === 0) {
        card.classList.add('hidden');
        return;
    }

    card.classList.remove('hidden');
    card.innerHTML =
        '<h3><i class="fa-solid fa-route"></i> Learning path</h3>' +
        '<div class="path-profile-stats">' +
            '<span><strong>' + stats.percent + '%</strong> complete (' + stats.completed + '/' + stats.total + ')</span>' +
            '<span><i class="fa-solid fa-certificate" style="color:#cd7f32"></i> ' + stats.bronze + ' bronze</span>' +
            '<span><i class="fa-solid fa-award" style="color:#9ca3af"></i> ' + stats.silver + ' silver</span>' +
            '<span><i class="fa-solid fa-medal" style="color:#e2b714"></i> ' + stats.gold + ' gold</span>' +
            (stats.eliteBadge ? '<span><i class="fa-solid fa-crown" style="color:#e2b714"></i> Elite Gator</span>' : '') +
        '</div>' +
        '<a class="path-profile-link" href="learn.html">' +
            '<i class="fa-solid fa-arrow-right"></i> ' +
            (stats.eliteBadge ? 'View path' : 'Continue learning path') +
        '</a>';
}

async function loadProfileStats() {
    const authWarning = document.getElementById('auth-warning');
    const profileContent = document.getElementById('profile-content');

    if (!window.Clerk || !window.Clerk.user) {
        authWarning.classList.remove('hidden');
        return;
    }

    if (!supabaseClient) {
        authWarning.innerHTML = "<h2>Database connection missing. Please configure your keys in auth.js.</h2>";
        authWarning.classList.remove('hidden');
        return;
    }

    authWarning.classList.add('hidden');
    profileContent.classList.remove('hidden');
    
    try {
        const userId = window.Clerk.user.id;
        
        // Fetch stats from Supabase
        const { data, error } = await supabaseClient
            .from('typing_stats')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: true });

        if (error) throw error;

        if (data && data.length > 0) {
            calculateAndRenderStats(data);
            renderChart(data);
        } else {
            // No data yet
            document.getElementById('top-wpm').innerText = '0';
            document.getElementById('avg-wpm').innerText = '0';
            document.getElementById('avg-acc').innerText = '0%';
            document.getElementById('total-tests').innerText = '0';
        }

        // Always render the consistency heatmap (empty grid if no data).
        renderConsistency(data || []);

    } catch (error) {
        console.error("Error fetching stats:", error.message);
    }
}

function calculateAndRenderStats(data) {
    let maxWpm = 0;
    let sumWpm = 0;
    let sumAcc = 0;

    data.forEach(stat => {
        if (stat.wpm > maxWpm) maxWpm = stat.wpm;
        sumWpm += stat.wpm;
        sumAcc += stat.accuracy;
    });

    const avgWpm = Math.round(sumWpm / data.length);
    const avgAcc = Math.round(sumAcc / data.length);

    document.getElementById('top-wpm').innerText = maxWpm;
    document.getElementById('avg-wpm').innerText = avgWpm;
    document.getElementById('avg-acc').innerText = `${avgAcc}%`;
    document.getElementById('total-tests').innerText = data.length;
}

function renderChart(data) {
    const ctx = document.getElementById('wpmChart').getContext('2d');
    
    // Prepare data
    const labels = data.map((stat, index) => {
        const date = new Date(stat.created_at);
        return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    });
    const wpmData = data.map(stat => stat.wpm);

    // Chart.js dark mode defaults
    Chart.defaults.color = '#646669';
    Chart.defaults.font.family = "'Inter', sans-serif";

    if (chartInstance) {
        chartInstance.destroy();
    }

    chartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'WPM',
                data: wpmData,
                borderColor: '#e2b714',
                backgroundColor: 'rgba(226, 183, 20, 0.1)',
                borderWidth: 2,
                pointBackgroundColor: '#e2b714',
                pointBorderColor: '#0f1115',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6,
                fill: true,
                tension: 0.3 // Smooth curves
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: '#2c2e31',
                    titleColor: '#d1d0c5',
                    bodyColor: '#e2b714',
                    padding: 10,
                    cornerRadius: 4,
                    displayColors: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(100, 102, 105, 0.1)',
                        drawBorder: false,
                    },
                    ticks: {
                        padding: 10
                    }
                },
                x: {
                    grid: {
                        display: false,
                        drawBorder: false,
                    },
                    ticks: {
                        maxTicksLimit: 10
                    }
                }
            }
        }
    });
}

// GitHub-style practice consistency heatmap.
// Intensity per day = number of tests/lessons completed that day.
function renderConsistency(data) {
    const grid = document.getElementById('hm-grid');
    const months = document.getElementById('hm-months');
    const countEl = document.getElementById('consistency-count');
    if (!grid || !months) return;

    const pad = n => (n < 10 ? '0' + n : '' + n);
    const keyOf = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());

    // Count completions per local day.
    const counts = new Map();
    data.forEach(row => {
        if (!row.created_at) return;
        const k = keyOf(new Date(row.created_at));
        counts.set(k, (counts.get(k) || 0) + 1);
    });

    const bucket = c => (c <= 0 ? 0 : c <= 2 ? 1 : c <= 4 ? 2 : c <= 6 ? 3 : 4);

    const today = new Date(); today.setHours(0, 0, 0, 0);
    const windowStart = new Date(today); windowStart.setDate(windowStart.getDate() - 364);
    // Pad to whole weeks: start on the Sunday on/before the window start,
    // end on the Saturday on/after today.
    const start = new Date(windowStart); start.setDate(start.getDate() - start.getDay());
    const end = new Date(today); end.setDate(end.getDate() + (6 - end.getDay()));

    const weeks = [];
    let week = [];
    let activeDays = 0;
    let totalTests = 0;
    let streak = 0, longest = 0;

    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
        const inRange = d >= windowStart && d <= today;
        const count = inRange ? (counts.get(keyOf(d)) || 0) : 0;
        if (inRange && count > 0) { activeDays++; totalTests += count; }
        if (inRange) {
            if (count > 0) { streak++; longest = Math.max(longest, streak); }
            else streak = 0;
        }
        week.push({ date: new Date(d), inRange, count, level: bucket(count) });
        if (week.length === 7) { weeks.push(week); week = []; }
    }
    if (week.length) weeks.push(week);

    if (countEl) {
        countEl.textContent = activeDays + (activeDays === 1 ? ' day practiced' : ' days practiced') +
            ' in the last year';
    }

    // Cells (column-major: each week is a column of 7 days).
    grid.innerHTML = '';
    months.innerHTML = '';
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    let lastMonth = -1;

    weeks.forEach(col => {
        // Month label for this column, shown when the month changes.
        const firstInRange = col.find(day => day.inRange) || col[0];
        const m = firstInRange.date.getMonth();
        const label = document.createElement('span');
        label.className = 'hm-month';
        if (m !== lastMonth) { label.textContent = monthNames[m]; lastMonth = m; }
        months.appendChild(label);

        col.forEach(day => {
            const cell = document.createElement('span');
            cell.className = 'hm-cell';
            if (!day.inRange) {
                cell.classList.add('hm-empty');
            } else {
                cell.classList.add('lvl-' + day.level);
                const tip = day.count === 1 ? '1 test' : day.count + ' tests';
                cell.title = tip + ' on ' +
                    day.date.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
            }
            grid.appendChild(cell);
        });
    });
}

// Path progress + skill analysis (local) — always render; auth stats load separately.
if (window.GatorPath) renderPathProfileCard();
renderSkillAnalysis();

// Hook into the load event of Clerk
// Wait for window.isClerkLoaded to be true (which is set in auth.js after Clerk.load finishes)
const checkAuthInterval = setInterval(() => {
    if (window.isClerkLoaded) {
        clearInterval(checkAuthInterval);
        loadProfileStats();
    }
}, 100);
