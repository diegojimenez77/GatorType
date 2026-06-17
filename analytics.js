// Per-character keystroke analytics — shared across practice, lessons, games, and assessment.
(function () {
    var STORAGE_KEY = 'gatortype-char-profile';
    var CAP_PER_CHAR = 2000;
    var CAP_CONFUSION = 400;
    var CAP_SOURCE = 50000;

    var fingerMap = {
        'q': 'left-pinky', 'a': 'left-pinky', 'z': 'left-pinky', '1': 'left-pinky', '!': 'left-pinky', '`': 'left-pinky', '~': 'left-pinky',
        'w': 'left-ring', 's': 'left-ring', 'x': 'left-ring', '2': 'left-ring', '@': 'left-ring',
        'e': 'left-middle', 'd': 'left-middle', 'c': 'left-middle', '3': 'left-middle', '#': 'left-middle',
        'r': 'left-index', 'f': 'left-index', 'v': 'left-index', '4': 'left-index', '$': 'left-index',
        't': 'left-index', 'g': 'left-index', 'b': 'left-index', '5': 'left-index', '%': 'left-index',
        'y': 'right-index', 'h': 'right-index', 'n': 'right-index', '6': 'right-index', '^': 'right-index',
        'u': 'right-index', 'j': 'right-index', 'm': 'right-index', '7': 'right-index', '&': 'right-index',
        'i': 'right-middle', 'k': 'right-middle', ',': 'right-middle', '8': 'right-middle', '*': 'right-middle', '<': 'right-middle',
        'o': 'right-ring', 'l': 'right-ring', '.': 'right-ring', '9': 'right-ring', '(': 'right-ring', '>': 'right-ring',
        'p': 'right-pinky', ';': 'right-pinky', '/': 'right-pinky', '0': 'right-pinky', ')': 'right-pinky',
        '-': 'right-pinky', '_': 'right-pinky', '=': 'right-pinky', '+': 'right-pinky', '[': 'right-pinky', '{': 'right-pinky',
        ']': 'right-pinky', '}': 'right-pinky', "'": 'right-pinky', '"': 'right-pinky', '\\': 'right-pinky', '|': 'right-pinky',
        ':': 'right-pinky', '?': 'right-pinky',
        ' ': 'thumb'
    };

    function emptyProfile() {
        return { v: 1, updatedAt: null, chars: {}, confusions: {}, sources: {} };
    }

    function getProfile() {
        try {
            var raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return emptyProfile();
            var p = JSON.parse(raw);
            if (!p || typeof p !== 'object') return emptyProfile();
            if (!p.chars) p.chars = {};
            if (!p.confusions) p.confusions = {};
            if (!p.sources) p.sources = {};
            return p;
        } catch (e) {
            return emptyProfile();
        }
    }

    function saveProfile(p) {
        p.updatedAt = Date.now();
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(p)); } catch (e) { /* ignore */ }
    }

    function categorizeChar(ch) {
        if (/[0-9]/.test(ch)) return 'numbers';
        if (/[.,;:!?'"`\-\u00bf\u00a1\u2013\u2014\u2026\u00ab\u00bb\u201c\u201d\u2018\u2019]/.test(ch)) return 'punctuation';
        if (/[@#$%^&*()_+=\[\]{}|\\/<>~]/.test(ch)) return 'symbols';
        if (/[a-zA-Z]/.test(ch)) return 'letters';
        return 'other';
    }

    function charKey(ch) {
        if (!ch || typeof ch !== 'string') return '';
        return ch.length === 1 ? ch : ch;
    }

    function scalePair(pair, cap) {
        var a = pair[0], c = pair[1];
        if (a > cap) {
            var f = cap / a;
            return [Math.round(a * f), Math.round(c * f)];
        }
        return [a, c];
    }

    function mergeCharEntry(prev, correct) {
        var attempts = (prev ? prev.attempts : 0) + 1;
        var corr = (prev ? prev.correct : 0) + (correct ? 1 : 0);
        var scaled = scalePair([attempts, corr], CAP_PER_CHAR);
        return { attempts: scaled[0], correct: scaled[1], errors: scaled[0] - scaled[1] };
    }

    function recordKeystroke(expected, typed, correct, meta) {
        meta = meta || {};
        var exp = charKey(expected);
        if (!exp) return;

        var p = getProfile();
        p.chars[exp] = mergeCharEntry(p.chars[exp], !!correct);

        var src = meta.source || 'practice';
        p.sources[src] = (p.sources[src] || 0) + 1;
        if (p.sources[src] > CAP_SOURCE) {
            Object.keys(p.sources).forEach(function (k) {
                p.sources[k] = Math.round(p.sources[k] * 0.9);
            });
        }

        if (!correct && typed && typed !== exp) {
            var tk = charKey(typed);
            if (tk) {
                var pairKey = exp + '->' + tk;
                p.confusions[pairKey] = (p.confusions[pairKey] || 0) + 1;
                var totalConf = 0;
                Object.keys(p.confusions).forEach(function (k) { totalConf += p.confusions[k]; });
                if (totalConf > CAP_CONFUSION) {
                    Object.keys(p.confusions).forEach(function (k) {
                        p.confusions[k] = Math.round(p.confusions[k] * 0.85);
                    });
                }
            }
        }

        saveProfile(p);
    }

    function recordMissed(expected, meta) {
        recordKeystroke(expected, '', false, meta);
    }

    function totalAttempts(p) {
        p = p || getProfile();
        var n = 0;
        Object.keys(p.chars).forEach(function (k) { n += p.chars[k].attempts || 0; });
        return n;
    }

    function inferTypingSource(opts) {
        opts = opts || {};
        if (opts.assessmentMode) return 'assess';
        if (opts.pathMode) return 'path';
        if (opts.activeLesson) return 'lesson';
        return 'practice';
    }

    window.GatorAnalytics = {
        getProfile: getProfile,
        recordKeystroke: recordKeystroke,
        recordMissed: recordMissed,
        categorizeChar: categorizeChar,
        fingerMap: fingerMap,
        inferTypingSource: inferTypingSource,
        totalAttempts: totalAttempts,
        MIN_SAMPLES: 8
    };
})();
