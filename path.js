// Learning path: ordered journey from zero to Elite typist.
// Depends on lessons.js (LESSONS, WPM_TIERS). Consumed by learn.js and script.js.

(function () {
    var STORAGE_KEY = 'gatortype-path-progress';
    var TIER_RANK = { none: 0, bronze: 1, silver: 2, gold: 3 };

    // Foundations module order (track id or speed tier id).
    var PATH_MODULE_ORDER = [
        { type: 'course', track: 'home-row', phase: 1, phaseName: 'Keyboard basics' },
        { type: 'course', track: 'top-row', phase: 1, phaseName: 'Keyboard basics' },
        { type: 'course', track: 'bottom-row', phase: 1, phaseName: 'Keyboard basics' },
        { type: 'course', track: 'row-words', phase: 1, phaseName: 'Keyboard basics' },
        { type: 'course', track: 'shift-rows', phase: 1, phaseName: 'Keyboard basics' },
        { type: 'course', track: 'numbers', phase: 2, phaseName: 'Numbers & symbols' },
        { type: 'course', track: 'symbols', phase: 2, phaseName: 'Numbers & symbols' },
        { type: 'course', track: 'total-beginner', phase: 3, phaseName: 'Words & integration' },
        { type: 'course', track: 'beginner', phase: 3, phaseName: 'Words & integration' },
        { type: 'course', track: 'mixed-mastery', phase: 3, phaseName: 'Words & integration' },
        { type: 'course', track: 'foundations-review', phase: 3, phaseName: 'Words & integration' },
        { type: 'course', track: 'intermediate', phase: 4, phaseName: 'Real text' },
        { type: 'course', track: 'advanced', phase: 4, phaseName: 'Real text' },
        { type: 'speed', id: 'wpm-beginner', phase: 5, phaseName: 'Speed to Elite' },
        { type: 'speed', id: 'wpm-average', phase: 5, phaseName: 'Speed to Elite' },
        { type: 'speed', id: 'wpm-proficient', phase: 5, phaseName: 'Speed to Elite' },
        { type: 'speed', id: 'wpm-advanced', phase: 5, phaseName: 'Speed to Elite' },
        { type: 'speed', id: 'wpm-expert', phase: 5, phaseName: 'Speed to Elite' },
        { type: 'speed', id: 'wpm-elite', phase: 5, phaseName: 'Speed to Elite' }
    ];

    // WPM thresholds by lesson kind / speed tier.
    var WPM_KEYS = { silver: 15, gold: 25 };
    var WPM_DEFAULT = { silver: 30, gold: 40 };
    var WPM_BY_SPEED = {
        'wpm-beginner': { silver: 20, gold: 30 },
        'wpm-average': { silver: 35, gold: 45 },
        'wpm-proficient': { silver: 50, gold: 60 },
        'wpm-advanced': { silver: 70, gold: 80 },
        'wpm-expert': { silver: 90, gold: 105 },
        'wpm-elite': { silver: 110, gold: 120 }
    };

    var ACC_BRONZE = 90;
    var ACC_SILVER = 97;
    var ACC_GOLD = 100;

    var _pathBuilt = false;
    var _learningPath = [];
    var _pathModules = [];
    var _pathIndexById = {};

    function findCourseGroup(track) {
        return (window.LESSONS || []).find(function (g) { return g.track === track; }) || null;
    }

    function findSpeedTier(id) {
        return (window.WPM_TIERS || []).find(function (t) { return t.id === id; }) || null;
    }

    function wpmThresholds(entry) {
        if (entry.kind === 'keys') return WPM_KEYS;
        if (entry.speedTierId && WPM_BY_SPEED[entry.speedTierId]) return WPM_BY_SPEED[entry.speedTierId];
        return WPM_DEFAULT;
    }

    function buildPath() {
        if (_pathBuilt) return;
        _pathBuilt = true;
        _learningPath = [];
        _pathModules = [];
        _pathIndexById = {};

        PATH_MODULE_ORDER.forEach(function (spec, modIdx) {
            var group = null;
            var lessons = [];
            var moduleId = '';
            var moduleName = '';
            var icon = 'fa-circle';
            var desc = '';

            if (spec.type === 'course') {
                group = findCourseGroup(spec.track);
                if (!group) return;
                moduleId = spec.track;
                moduleName = group.level;
                icon = group.icon || icon;
                desc = group.desc || '';
                lessons = group.lessons;
            } else {
                group = findSpeedTier(spec.id);
                if (!group) return;
                moduleId = spec.id;
                moduleName = group.name + ' speed';
                icon = group.icon || icon;
                desc = group.desc || '';
                lessons = group.lessons;
            }

            var mod = {
                id: moduleId,
                name: moduleName,
                icon: icon,
                desc: desc,
                phase: spec.phase,
                phaseName: spec.phaseName,
                type: spec.type,
                speedTierId: spec.type === 'speed' ? spec.id : null,
                lessons: [],
                startIndex: _learningPath.length
            };

            lessons.forEach(function (lesson) {
                var entry = {
                    id: lesson.id,
                    title: lesson.title,
                    desc: lesson.desc || '',
                    final: !!lesson.final,
                    kind: lesson.kind || 'words',
                    moduleId: moduleId,
                    moduleName: moduleName,
                    moduleIcon: icon,
                    phase: spec.phase,
                    phaseName: spec.phaseName,
                    type: spec.type,
                    speedTierId: spec.type === 'speed' ? spec.id : null,
                    pathIndex: _learningPath.length
                };
                _learningPath.push(entry);
                _pathIndexById[entry.id] = entry.pathIndex;
                mod.lessons.push(entry);
            });

            mod.endIndex = _learningPath.length - 1;
            mod.finalId = mod.lessons.length ? mod.lessons[mod.lessons.length - 1].id : null;
            _pathModules.push(mod);
        });
    }

    function emptyProgress() {
        return { v: 1, startedAt: null, lessons: {}, finalBadgeAt: null };
    }

    function getProgress() {
        buildPath();
        try {
            var raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return emptyProgress();
            var p = JSON.parse(raw);
            if (!p || typeof p !== 'object') return emptyProgress();
            if (!p.lessons || typeof p.lessons !== 'object') p.lessons = {};
            return p;
        } catch (e) {
            return emptyProgress();
        }
    }

    function saveProgress(p) {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(p)); } catch (e) { /* ignore */ }
    }

    function getLessonRecord(lessonId) {
        var p = getProgress();
        return p.lessons[lessonId] || null;
    }

    function getLessonTier(lessonId) {
        var rec = getLessonRecord(lessonId);
        if (!rec || !rec.tier || rec.tier === 'none') return 'none';
        return rec.tier;
    }

    function computeTier(entry, wpm, accuracy) {
        if (accuracy < ACC_BRONZE) return 'none';
        var wpms = wpmThresholds(entry);
        var keysOnly = entry.kind === 'keys';

        if (accuracy >= ACC_GOLD && (keysOnly || wpm >= wpms.gold)) return 'gold';
        if (accuracy >= ACC_SILVER && (keysOnly || wpm >= wpms.silver)) return 'silver';
        return 'bronze';
    }

    function tierRank(tier) {
        return TIER_RANK[tier] || 0;
    }

    function recordLessonResult(lessonId, result) {
        buildPath();
        var idx = _pathIndexById[lessonId];
        if (idx == null) return { tier: 'none', upgraded: false, previous: 'none' };

        var entry = _learningPath[idx];
        var wpm = result.wpm || 0;
        var accuracy = result.accuracy || 0;
        var newTier = computeTier(entry, wpm, accuracy);

        var p = getProgress();
        if (!p.startedAt) p.startedAt = Date.now();
        var prev = p.lessons[lessonId];
        var prevTier = prev && prev.tier && prev.tier !== 'none' ? prev.tier : 'none';

        if (newTier === 'none') {
            if (prev) {
                prev.attempts = (prev.attempts || 1) + 1;
                prev.at = Date.now();
                prev.lastWpm = wpm;
                prev.lastAccuracy = accuracy;
            } else {
                p.lessons[lessonId] = {
                    tier: 'none',
                    wpm: wpm,
                    accuracy: accuracy,
                    lastWpm: wpm,
                    lastAccuracy: accuracy,
                    at: Date.now(),
                    attempts: 1
                };
            }
            saveProgress(p);
            return { tier: 'none', upgraded: false, previous: prevTier, entry: entry };
        }

        var bestTier = newTier;
        if (prev && prev.tier && prev.tier !== 'none' && tierRank(prev.tier) > tierRank(newTier)) {
            bestTier = prev.tier;
        }

        var upgraded = tierRank(bestTier) > tierRank(prevTier);
        p.lessons[lessonId] = {
            tier: bestTier,
            wpm: Math.max(prev ? (prev.wpm || 0) : 0, wpm),
            accuracy: Math.max(prev ? (prev.accuracy || 0) : 0, accuracy),
            lastWpm: wpm,
            lastAccuracy: accuracy,
            at: Date.now(),
            attempts: (prev ? (prev.attempts || 0) : 0) + 1
        };

        if (checkEliteBadge(p)) p.finalBadgeAt = p.finalBadgeAt || Date.now();
        saveProgress(p);

        return {
            tier: bestTier,
            upgraded: upgraded,
            previous: prevTier,
            entry: entry
        };
    }

    function isLessonUnlocked(lessonId) {
        buildPath();
        var idx = _pathIndexById[lessonId];
        if (idx == null) return true;
        if (idx === 0) return true;
        var prev = _learningPath[idx - 1];
        return tierRank(getLessonTier(prev.id)) >= tierRank('bronze');
    }

    function getNextPathLesson(fromId) {
        buildPath();
        if (!fromId) {
            for (var i = 0; i < _learningPath.length; i++) {
                if (tierRank(getLessonTier(_learningPath[i].id)) < tierRank('bronze')) {
                    return _learningPath[i];
                }
            }
            return null;
        }
        var idx = _pathIndexById[fromId];
        if (idx == null) return getNextPathLesson(null);
        for (var j = idx + 1; j < _learningPath.length; j++) {
            if (isLessonUnlocked(_learningPath[j].id)) return _learningPath[j];
        }
        return null;
    }

    function getContinueLesson() {
        buildPath();
        var next = getNextPathLesson(null);
        if (next) return next;
        if (_learningPath.length) return _learningPath[_learningPath.length - 1];
        return null;
    }

    function moduleProgress(mod) {
        var done = 0;
        var badges = { bronze: 0, silver: 0, gold: 0 };
        mod.lessons.forEach(function (l) {
            var t = getLessonTier(l.id);
            if (tierRank(t) >= tierRank('bronze')) done++;
            if (t !== 'none') badges[t]++;
        });
        return {
            done: done,
            total: mod.lessons.length,
            badges: badges,
            finalTier: mod.finalId ? getLessonTier(mod.finalId) : 'none',
            cleared: mod.finalId ? tierRank(getLessonTier(mod.finalId)) >= tierRank('bronze') : false
        };
    }

    function getPathStats() {
        buildPath();
        var completed = 0;
        var bronze = 0;
        var silver = 0;
        var gold = 0;
        _learningPath.forEach(function (l) {
            var t = getLessonTier(l.id);
            if (tierRank(t) >= tierRank('bronze')) completed++;
            if (t === 'bronze') bronze++;
            if (t === 'silver') silver++;
            if (t === 'gold') gold++;
        });
        return {
            total: _learningPath.length,
            completed: completed,
            percent: _learningPath.length ? Math.round((completed / _learningPath.length) * 100) : 0,
            bronze: bronze,
            silver: silver,
            gold: gold,
            eliteBadge: hasEliteBadge()
        };
    }

    function checkEliteBadge(p) {
        buildPath();
        p = p || getProgress();
        for (var i = 0; i < _learningPath.length; i++) {
            if (tierRank(getLessonTierFromProgress(p, _learningPath[i].id)) < tierRank('bronze')) return false;
        }
        for (var m = 0; m < _pathModules.length; m++) {
            var mod = _pathModules[m];
            if (mod.finalId && tierRank(getLessonTierFromProgress(p, mod.finalId)) < tierRank('silver')) return false;
        }
        return tierRank(getLessonTierFromProgress(p, 'sp-el-final')) >= tierRank('gold');
    }

    function getLessonTierFromProgress(p, lessonId) {
        var rec = p.lessons[lessonId];
        return rec && rec.tier ? rec.tier : 'none';
    }

    function hasEliteBadge() {
        var p = getProgress();
        return !!p.finalBadgeAt || checkEliteBadge(p);
    }

    function isPathMode() {
        try {
            return new URLSearchParams(window.location.search).get('path') === '1';
        } catch (e) {
            return false;
        }
    }

    function lessonUrl(lessonId, pathMode) {
        var q = '?lesson=' + encodeURIComponent(lessonId);
        if (pathMode) q += '&path=1';
        return 'index.html' + q;
    }

    function pathStartUrl() {
        var lesson = getContinueLesson();
        return lesson ? lessonUrl(lesson.id, true) : 'index.html';
    }

    function badgeLabel(tier) {
        if (tier === 'gold') return 'Gold';
        if (tier === 'silver') return 'Silver';
        if (tier === 'bronze') return 'Bronze';
        return '';
    }

    function badgeIcon(tier) {
        if (tier === 'gold') return 'fa-medal';
        if (tier === 'silver') return 'fa-award';
        if (tier === 'bronze') return 'fa-certificate';
        return '';
    }

    function tierMessage(tier, upgraded) {
        if (tier === 'none') return 'Reach 90% accuracy to earn a badge and unlock the next lesson.';
        if (!upgraded) return 'Keep practicing — beat your best badge tier!';
        if (tier === 'gold') return 'Perfect accuracy and speed — Gold badge earned!';
        if (tier === 'silver') return 'Strong performance — Silver badge earned!';
        return 'Lesson cleared — Bronze badge earned!';
    }

    window.GatorPath = {
        buildPath: buildPath,
        getLearningPath: function () { buildPath(); return _learningPath.slice(); },
        getModules: function () { buildPath(); return _pathModules.slice(); },
        getProgress: getProgress,
        getLessonRecord: getLessonRecord,
        getLessonTier: getLessonTier,
        recordLessonResult: recordLessonResult,
        isLessonUnlocked: isLessonUnlocked,
        getNextPathLesson: getNextPathLesson,
        getContinueLesson: getContinueLesson,
        moduleProgress: moduleProgress,
        getPathStats: getPathStats,
        hasEliteBadge: hasEliteBadge,
        isPathMode: isPathMode,
        lessonUrl: lessonUrl,
        pathStartUrl: pathStartUrl,
        badgeLabel: badgeLabel,
        badgeIcon: badgeIcon,
        tierMessage: tierMessage,
        ACC_BRONZE: ACC_BRONZE,
        ACC_SILVER: ACC_SILVER,
        ACC_GOLD: ACC_GOLD
    };
})();
