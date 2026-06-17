// Skill analysis — strengths, weaknesses, and drill recommendations from char analytics.
(function () {
    var MIN = 8;
    var MIN_STRONG = 20;

    var ROW_MAP = {
        'q': 'top', 'w': 'top', 'e': 'top', 'r': 'top', 't': 'top', 'y': 'top', 'u': 'top', 'i': 'top', 'o': 'top', 'p': 'top',
        'a': 'home', 's': 'home', 'd': 'home', 'f': 'home', 'g': 'home', 'h': 'home', 'j': 'home', 'k': 'home', 'l': 'home',
        'z': 'bottom', 'x': 'bottom', 'c': 'bottom', 'v': 'bottom', 'b': 'bottom', 'n': 'bottom', 'm': 'bottom',
        '1': 'numbers', '2': 'numbers', '3': 'numbers', '4': 'numbers', '5': 'numbers',
        '6': 'numbers', '7': 'numbers', '8': 'numbers', '9': 'numbers', '0': 'numbers'
    };

    var DRILL_BY_CATEGORY = {
        letters: { id: 'sp-bg-1', title: 'Short Words sprint', reason: 'Rebuild letter accuracy with common words.' },
        numbers: { id: 'nu-1', title: 'Numbers · Left Hand', reason: 'Drill the number row starting with 1–5.' },
        punctuation: { id: 'i-1', title: 'Intermediate prose', reason: 'Practice commas, periods, and capitals in sentences.' },
        symbols: { id: 'sy-1', title: 'Symbols · Period & Comma', reason: 'Start with the most common symbols.' },
        other: { id: 'sp-bg-1', title: 'Accuracy First', reason: 'Slow down and focus on precision.' }
    };

    var DRILL_BY_CHAR = {
        'q': { id: 'hr-7', title: 'Home Row · Pinkies' },
        'a': { id: 'hr-7', title: 'Home Row · Pinkies' },
        'z': { id: 'br-7', title: 'Bottom Row · Pinkies' },
        'p': { id: 'tr-7', title: 'Top Row · Pinkies' },
        ';': { id: 'hr-5', title: 'Home Row · Ring fingers' },
        '@': { id: 'sy-13', title: 'Symbols · At Sign' },
        '#': { id: 'sy-14', title: 'Symbols · Hash' },
        '$': { id: 'sy-15', title: 'Symbols · Dollar' },
        '%': { id: 'sy-16', title: 'Symbols · Percent' },
        '^': { id: 'sy-17', title: 'Symbols · Caret' },
        '&': { id: 'sy-18', title: 'Symbols · Ampersand' },
        '*': { id: 'sy-19', title: 'Symbols · Asterisk' },
        '(': { id: 'sy-20', title: 'Symbols · Parentheses' },
        ')': { id: 'sy-20', title: 'Symbols · Parentheses' }
    };

    function ga() { return window.GatorAnalytics; }

    function charStats(p) {
        var out = [];
        Object.keys(p.chars || {}).forEach(function (ch) {
            var e = p.chars[ch];
            if (!e || !e.attempts) return;
            var acc = Math.round((e.correct / e.attempts) * 100);
            out.push({
                char: ch,
                attempts: e.attempts,
                correct: e.correct,
                errors: e.attempts - e.correct,
                accuracy: acc,
                category: ga().categorizeChar(ch),
                finger: ga().fingerMap[ch] || ga().fingerMap[ch.toLowerCase()] || 'unknown',
                row: ROW_MAP[ch] || ROW_MAP[ch.toLowerCase()] || 'other'
            });
        });
        return out;
    }

    function categoryScores(all) {
        var buckets = { letters: [0, 0], numbers: [0, 0], punctuation: [0, 0], symbols: [0, 0], other: [0, 0] };
        all.forEach(function (s) {
            var b = buckets[s.category] || buckets.other;
            b[0] += s.attempts;
            b[1] += s.correct;
        });
        var out = {};
        Object.keys(buckets).forEach(function (k) {
            var pair = buckets[k];
            out[k] = {
                attempts: pair[0],
                accuracy: pair[0] >= MIN ? Math.round((pair[1] / pair[0]) * 100) : null,
                measured: pair[0] >= MIN
            };
        });
        return out;
    }

    function fingerScores(all) {
        var map = {};
        all.forEach(function (s) {
            if (s.finger === 'unknown') return;
            if (!map[s.finger]) map[s.finger] = [0, 0];
            map[s.finger][0] += s.attempts;
            map[s.finger][1] += s.correct;
        });
        return Object.keys(map).map(function (finger) {
            var pair = map[finger];
            return {
                finger: finger,
                label: finger.replace('-', ' '),
                attempts: pair[0],
                accuracy: pair[0] >= MIN ? Math.round((pair[1] / pair[0]) * 100) : null,
                measured: pair[0] >= MIN
            };
        }).sort(function (a, b) {
            if (a.measured !== b.measured) return a.measured ? -1 : 1;
            return (a.accuracy || 0) - (b.accuracy || 0);
        });
    }

    function topConfusions(p, limit) {
        limit = limit || 5;
        var list = [];
        Object.keys(p.confusions || {}).forEach(function (key) {
            list.push({ pair: key, count: p.confusions[key] });
        });
        return list.sort(function (a, b) { return b.count - a.count; }).slice(0, limit);
    }

    function pickDrills(weakest, categories) {
        var drills = [];
        var seen = {};

        weakest.slice(0, 3).forEach(function (s) {
            var d = DRILL_BY_CHAR[s.char] || DRILL_BY_CHAR[s.char.toLowerCase()];
            if (d && !seen[d.id]) {
                seen[d.id] = true;
                drills.push({ id: d.id, title: d.title, reason: 'Target weak key: ' + displayChar(s.char) });
            }
        });

        var catOrder = ['symbols', 'numbers', 'punctuation', 'letters'];
        catOrder.forEach(function (cat) {
            var c = categories[cat];
            if (c && c.measured && c.accuracy !== null && c.accuracy < 92 && DRILL_BY_CATEGORY[cat] && !seen[DRILL_BY_CATEGORY[cat].id]) {
                seen[DRILL_BY_CATEGORY[cat].id] = true;
                drills.push({
                    id: DRILL_BY_CATEGORY[cat].id,
                    title: DRILL_BY_CATEGORY[cat].title,
                    reason: DRILL_BY_CATEGORY[cat].reason
                });
            }
        });

        return drills.slice(0, 4);
    }

    function displayChar(ch) {
        if (ch === ' ') return 'space';
        if (ch === '\n') return 'enter';
        return ch;
    }

    function escHtml(s) {
        return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function buildInsights(weakest, strongest, fingers, confusions, categories) {
        var lines = [];
        if (weakest.length) {
            var w = weakest[0];
            lines.push('Your weakest key is <strong>' + escHtml(displayChar(w.char)) + '</strong> at ' + w.accuracy + '% (' + w.attempts + ' samples).');
        }
        if (strongest.length) {
            var st = strongest[0];
            lines.push('Your strongest key is <strong>' + escHtml(displayChar(st.char)) + '</strong> at ' + st.accuracy + '%.');
        }
        var measuredFingers = fingers.filter(function (f) { return f.measured; });
        if (measuredFingers.length >= 2) {
            var weakF = measuredFingers[0];
            var strongF = measuredFingers[measuredFingers.length - 1];
            lines.push('<strong>' + escHtml(weakF.label) + '</strong> is your weakest finger (' + weakF.accuracy + '%); <strong>' + escHtml(strongF.label) + '</strong> is strongest (' + strongF.accuracy + '%).');
        }
        if (categories.symbols && categories.symbols.measured && categories.letters && categories.letters.measured) {
            if (categories.symbols.accuracy < categories.letters.accuracy - 8) {
                lines.push('Symbols (' + categories.symbols.accuracy + '%) lag behind letters (' + categories.letters.accuracy + '%).');
            }
        }
        if (confusions.length) {
            lines.push('Common slip: <strong>' + escHtml(confusions[0].pair.replace('->', ' \u2192 ')) + '</strong> (' + confusions[0].count + ' times).');
        }
        return lines;
    }

    function heatmapData(all) {
        var map = {};
        all.forEach(function (s) {
            map[s.char] = {
                accuracy: s.accuracy,
                attempts: s.attempts,
                level: s.attempts < MIN ? 0 : s.accuracy >= 98 ? 4 : s.accuracy >= 95 ? 3 : s.accuracy >= 90 ? 2 : s.accuracy >= 80 ? 1 : -1
            };
        });
        return map;
    }

    function getAnalysis() {
        if (!ga()) return { ready: false, totalAttempts: 0 };

        var p = ga().getProfile();
        var total = ga().totalAttempts(p);
        if (total < MIN) {
            return { ready: false, totalAttempts: total, minRequired: MIN };
        }

        var all = charStats(p);
        var measured = all.filter(function (s) { return s.attempts >= MIN; });
        var weakest = measured.slice().sort(function (a, b) { return a.accuracy - b.accuracy || b.errors - a.errors; });
        var strongest = measured.filter(function (s) { return s.accuracy >= 95 && s.attempts >= MIN_STRONG; })
            .sort(function (a, b) { return b.accuracy - a.accuracy || b.attempts - a.attempts; });

        var categories = categoryScores(all);
        var fingers = fingerScores(all);
        var confusions = topConfusions(p);
        var insights = buildInsights(weakest.slice(0, 5), strongest.slice(0, 5), fingers, confusions, categories);
        var drills = pickDrills(weakest, categories);

        return {
            ready: true,
            totalAttempts: total,
            updatedAt: p.updatedAt,
            categories: categories,
            weakest: weakest.slice(0, 8),
            strongest: strongest.slice(0, 8),
            fingers: fingers,
            confusions: confusions,
            insights: insights,
            drills: drills,
            heatmap: heatmapData(all),
            sources: p.sources || {}
        };
    }

    window.GatorAnalysis = {
        getAnalysis: getAnalysis,
        displayChar: displayChar,
        MIN_SAMPLES: MIN
    };
})();
