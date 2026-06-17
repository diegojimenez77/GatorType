// Learning curriculum for GatorType.
// Lessons are grouped by level, from a total beginner to advanced.
// Each lesson is consumed by script.js, which maps `kind` to the typing engine:
//   keys   -> random drills built from the lesson's `keys` character set (letters or digits)
//   fixed    -> ordered tokens from `list` (used for capstone tests; supports uppercase for shift drills)
//   passage  -> coherent prose from `passage` (optionally trimmed to `count` words); use kind medium or hard
//   words  -> random common words (uses the active language)  [difficulty: easy]
//   medium -> coherent prose passages                          [difficulty: medium]
//   hard   -> passages with numbers, symbols and tough words   [difficulty: hard]
//   combos -> random tokens from `list` (bigrams, trigrams, phrases)         [difficulty: easy]
//   code   -> real source-code snippets                        [difficulty: super]
// Optional group fields:
//   track  -> lesson sequence id for "next lesson" (defaults to "course")

// Fixed sequence for the home-row capstone test (home-row letters only: a s d f j k l ;).
var HOME_ROW_FINAL = [
    "fj", "jf", "ffjj", "jjff", "fjfj", "jfjf",
    "dk", "kd", "ddkk", "dkdk", "kdkd",
    "sl", "ls", "slsl", "lsls",
    "a;", ";a", "a;a", ";a;",
    "as", "sa", "ad", "da", "af", "fa", "df", "fd", "jk", "kj", "kl", "lk", "jl", "lj", "sk", "ks",
    "sad", "fad", "lad", "dad", "add", "all", "ask", "sal", "alf", "flak",
    "asdf", "fdsa", "jkl;", ";lkj", "fjdk", "kdfs", "lask", "flask", "salad", "fall", "alas"
];

// Fixed sequence for the top-row capstone test (top-row letters only: q w e r t y u i o p).
var TOP_ROW_FINAL = [
    "ru", "ur", "rruu", "uurr", "ruru", "urur",
    "ei", "ie", "eeii", "iiee", "eiei", "ieie",
    "wo", "ow", "wwoo", "ooww", "woow", "owwo",
    "qp", "pq", "qqpp", "ppqq", "qpqp", "pqpq",
    "ty", "yt", "ttyy", "yytt", "tyty", "ytyt",
    "qw", "we", "er", "rt", "ty", "yu", "ui", "io", "op",
    "po", "oi", "iu", "uy", "yt", "tr", "re", "ew", "wq",
    "type", "pure", "quote", "write", "power", "tower", "tree", "ripe", "rope",
    "wire", "tire", "trip", "pour", "poor", "peer", "poet", "port", "outer",
    "upper", "utter", "quiet", "quite", "queue", "quip", "quit", "riot", "twerp",
    "qwert", "trewq", "yuiop", "poiuy", "qwerty", "ytrewq", "uiop", "poiu", "typewriter"
];

// Fixed sequence for the bottom-row capstone test (bottom-row letters only: z x c v b n m).
var BOTTOM_ROW_FINAL = [
    "vn", "nv", "vvnn", "nnvv", "vnvn", "nvnv",
    "cm", "mc", "ccmm", "mmcc", "cmcm", "mcmc",
    "xc", "cx", "xxcc", "ccxx", "xccx", "xcxc",
    "zb", "bz", "zzbb", "bbzz", "zbzb", "bzbz",
    "zx", "xz", "cv", "vc", "vb", "bv", "bn", "nb", "nm", "mn",
    "mx", "xm", "xv", "vx", "cn", "nc", "vm", "mv", "nx", "xn",
    "zxcv", "vcxz", "cvzx", "xvcz", "bnm", "mnb", "nmb", "bmn", "mbn", "nbm",
    "zxcvb", "bvcxz", "xcvbn", "nbvcx", "zxcvbn", "nbvcxz", "zxcvbnm", "mnbvcxz",
    "zx", "cv", "bn", "mn", "xv", "cn", "vm", "nx", "bz", "zm", "vx", "nc", "mb", "cx"
];

// Word lists for row-mixing practice (letters learned so far: a s d f j k l + q w e r t y u i o p + z x c v b n m).
var ROW_WORDS_HOME_SHORT = [
    "sad", "fad", "lad", "dad", "add", "all", "ask", "sal", "dal", "aka", "ska", "ads", "ass", "al", "fa", "la", "da", "sa", "ad", "af"
];
var ROW_WORDS_HOME_LONG = [
    "fall", "salad", "flask", "alas", "lads", "dads", "adds", "falls", "asks", "alaska", "flak", "alfalfa", "salads", "flasks"
];
var ROW_WORDS_TOP_SHORT = [
    "type", "pure", "tree", "ripe", "rope", "wire", "tire", "trip", "pour", "peer", "true", "rot", "pop", "wet", "wee", "quit", "quip", "riot", "ore", "toe"
];
var ROW_WORDS_TOP_LONG = [
    "quote", "write", "power", "tower", "outer", "upper", "quiet", "quite", "queue", "twerp", "utter", "pyre", "poor", "prop", "prep", "poet", "pore", "port", "typewriter", "puree"
];
var ROW_WORDS_BOTTOM = [
    "van", "vat", "tax", "zap", "mix", "max", "box", "buzz", "numb", "ban", "bin", "mob", "cob", "nab", "vim", "vex", "zip", "zen", "maze", "lazy", "size", "jazz", "fizz", "fuzz", "fan", "fab", "slab", "balm", "salve", "daze", "lava", "veil"
];
var ROW_WORDS_HOME_TOP = [
    "read", "lead", "deal", "seal", "real", "fear", "fare", "dare", "late", "date", "tale", "sake", "fake", "lake", "rate", "risk", "desk", "dial", "soil", "sail", "tail", "rail", "fail", "file", "fire", "life", "like", "side", "idea", "road", "rule", "ease", "seat", "oral", "lore", "rude", "sued", "used", "safe", "sale", "tear", "earl", "leak", "feud", "foul", "paid", "laid", "raid", "reap", "rose", "role", "roll", "slid", "slip", "slot", "spot", "take", "rake", "wake"
];
var ROW_WORDS_HOME_BOTTOM = [
    "van", "jazz", "maze", "lazy", "size", "zeal", "fan", "fab", "slab", "balm", "salve", "daze", "lava", "fizz", "fuzz", "nab", "ban", "divan", "faze", "laze", "raze", "dazzle", "fizzle", "jazzed", "tax", "zap", "balmy", "zeals", "fazed", "lazed", "razed", "salved", "slabs", "balms"
];
var ROW_WORDS_TOP_BOTTOM = [
    "mix", "box", "buzz", "numb", "zoom", "zip", "zen", "vex", "vim", "zone", "zero", "proxy", "ozone", "unbox", "boxer", "movie", "mover", "never", "nerve", "verve", "river", "rover", "cover", "covet", "woven", "tenor", "queen", "voter", "toxin", "remix", "exert", "extra", "extol", "expo"
];
var ROW_WORDS_ALL_SHORT = [
    "tax", "vat", "zap", "zeal", "maze", "lazy", "size", "veal", "salve", "dazzle", "faze", "laze", "raze", "divan", "quartz", "velvet", "blazer", "frozen", "maximize", "analyze", "equalize", "mobilize", "visualize", "verbalize", "neutralize", "stabilize", "normalized", "external", "internal", "vertical"
];
var ROW_WORDS_ALL_LONG = [
    "maximize", "analyze", "equalize", "mobilize", "visualize", "verbalize", "neutralize", "stabilize", "normalized", "external", "internal", "vertical", "realize", "quartz", "velvet", "blazer", "frozen", "salve", "dazzle", "fizzle", "jazzed", "divan", "proximal", "maximal", "minimal", "optimal", "decimal", "localize", "formalize", "finalize"
];

// Fixed capstone: real words that each use home, top, and bottom rows.
var ROW_WORDS_FINAL = [
    "tax", "vat", "zap", "zeal", "maze", "lazy", "size", "veal", "salve", "dazzle",
    "faze", "laze", "raze", "divan", "quartz", "velvet", "blazer", "frozen", "maximize", "analyze",
    "equalize", "mobilize", "visualize", "verbalize", "neutralize", "stabilize", "normalized", "external", "internal", "vertical",
    "realize", "fizzle", "jazzed", "proximal", "maximal", "minimal", "optimal", "decimal", "localize", "formalize"
];

// Shift-key drills: uppercase letters use the opposite-hand shift (highlighted on the keyboard).
var SHIFT_HOME_SINGLES = [
    "A", "S", "D", "F", "J", "K", "L", "F", "J", "A", "S", "D", "K", "L", "D", "F"
];
var SHIFT_HOME_PAIRS = [
    "Aa", "Ss", "Dd", "Ff", "Jj", "Kk", "Ll", "Af", "Sa", "Da", "Fj", "Jk", "Kl", "Lf", "Fa", "Js"
];
var SHIFT_HOME_WORDS = [
    "Sad", "Lad", "Add", "All", "Ask", "Fall", "Salad", "Flask", "Alaska", "Dad", "Fad", "Alas", "Lads", "Fads", "Adds", "Falls", "Asks", "Salads", "Flasks", "Alfalfa"
];
var SHIFT_TOP_SINGLES = [
    "Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "R", "U", "E", "I", "O", "T"
];
var SHIFT_TOP_PAIRS = [
    "Qq", "Ww", "Ee", "Rr", "Tt", "Yy", "Uu", "Ii", "Oo", "Pp", "Er", "Ty", "We", "Io", "Ru", "Po"
];
var SHIFT_TOP_WORDS = [
    "Type", "Pure", "Tree", "Ripe", "Rope", "Wire", "Tire", "Trip", "Quote", "Write", "Power", "Tower", "Quiet", "Queue", "Upper", "Outer", "Utter", "Pyre", "Peer", "Poet"
];
var SHIFT_BOTTOM_SINGLES = [
    "Z", "X", "C", "V", "B", "N", "M", "V", "N", "C", "X", "Z", "B", "M", "V", "N"
];
var SHIFT_BOTTOM_PAIRS = [
    "Zz", "Xx", "Cc", "Vv", "Bb", "Nn", "Mm", "Vn", "Cx", "Bm", "Nv", "Mx", "Zb", "Vc", "Xb", "Nm"
];
var SHIFT_BOTTOM_WORDS = [
    "Van", "Vat", "Tax", "Mix", "Box", "Buzz", "Jazz", "Maze", "Lazy", "Size", "Zeal", "Fan", "Fab", "Slab", "Balmy", "Nab", "Ban", "Mob", "Bin", "Vim"
];
var SHIFT_MIXED_WORDS = [
    "Sad", "Type", "Van", "Quote", "Jazz", "Salad", "Power", "Zeal", "Tax", "Real", "Deal", "Velvet", "Frozen", "Flask", "Writer", "Mixer", "Lazy", "Size", "Fall", "Ask",
    "Pure", "Wire", "Trip", "Buzz", "Maze", "Slab", "Balmy", "Upper", "Quiet", "Maximize", "Analyze", "Dazzle", "Quartz", "Salve", "Divan", "Lava", "Fan", "Fab", "Alaska", "Typewriter"
];

// Fixed capstone: shift practice across home, top, and bottom rows.
var SHIFT_FINAL = [
    "A", "S", "D", "F", "J", "K", "L", "Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P",
    "Z", "X", "C", "V", "B", "N", "M", "Aa", "Ee", "Rr", "Vv", "Nn", "Jj", "Kk",
    "Sad", "Fall", "Ask", "Type", "Pure", "Quote", "Power", "Wire", "Trip", "Upper",
    "Van", "Tax", "Jazz", "Maze", "Buzz", "Zeal", "Mix", "Box", "Slab", "Balmy",
    "Salad", "Writer", "Frozen", "Velvet", "Quartz", "Dazzle", "Maximize", "Analyze", "Realize", "Formalize"
];

// Mixed row + shift word drills. Difficulty rises each lesson: shorter → longer words,
// more row changes, and more shift use. Letters: a s d f j k l + q w e r t y u i o p + z x c v b n m.
var MIXED_L1 = [
    "Sad", "Lad", "Add", "All", "Ask", "Dad", "Fad", "Alf", "Sal", "Dal", "Ads", "Ass", "Fa", "La", "Da", "Sa", "Ad", "Af"
];
var MIXED_L2 = [
    "Type", "Pure", "Tree", "Ripe", "Rope", "Wire", "Tire", "Trip", "True", "Peer", "Pyre", "Ore", "Toe", "Rot", "Pop", "Wet", "Wee", "Quit", "Quip", "Riot"
];
var MIXED_L3 = [
    "Van", "Vat", "Tax", "Mix", "Box", "Zap", "Jazz", "Maze", "Lazy", "Size", "Zeal", "Fan", "Fab", "Slab", "Nab", "Ban", "Vim", "Vex", "Zip", "Zen"
];
var MIXED_L4 = [
    "Real", "Deal", "Safe", "Lake", "Read", "Lead", "Seal", "Tail", "Fail", "Fire", "Life", "Like", "Idea", "Road", "Rule", "Tear", "Salve", "Dazzle", "Tax", "Zeal", "Lava", "Faze", "Raze", "Laze"
];
var MIXED_L5 = [
    "Salad", "Flask", "Quote", "Write", "Power", "Tower", "Quiet", "Queue", "Upper", "Outer", "Utter", "Alaska", "Balmy", "Divan", "Frozen", "Velvet", "Blazer", "Quartz", "Fizzle", "Jazzed"
];
var MIXED_L6 = [
    "Typewriter", "Alfalfa", "Maximize", "Analyze", "Realize", "Equalize", "Mobilize", "Visualize", "Verbalize", "Neutralize", "Stabilize", "Normalized", "Formalize", "Localize", "Proximal", "Maximal", "Minimal", "Optimal", "Decimal", "External"
];
var MIXED_L7 = [
    "Typewriter", "Alfalfa", "Maximize", "Analyze", "Equalize", "Mobilize", "Visualize", "Verbalize", "Neutralize", "Stabilize", "Normalized", "Formalize", "Localize", "Finalize", "External", "Internal", "Vertical", "Proximal", "Maximal", "Optimal", "Minimal", "Decimal", "Realize", "Dazzle"
];
var MIXED_L8 = [
    "Sad", "Type", "Van", "Tax", "Real", "Deal", "Pure", "Power", "Jazz", "Size", "Fall", "Ask", "Quote", "Write", "Zeal", "Maze", "Safe", "Lake", "Quiet", "Upper", "Frozen", "Velvet", "Salve", "Mix", "Flask", "Outer", "Peer", "Wire", "Trip", "Box"
];
var MIXED_L9 = [
    "Typewriter", "Maximize", "Visualize", "Neutralize", "Formalize", "Alaska", "Velvet", "Quartz", "Blazer", "Frozen", "Dazzle", "Realize", "Analyze", "Equalize", "Salve", "Divan", "Balmy", "Upper", "Quiet", "Quote", "Mobilize", "Verbalize", "Stabilize", "Normalized", "Localize", "Proximal", "External", "Internal", "Vertical", "Finalize"
];
var MIXED_L10 = [
    "Formalize", "Normalize", "Visualize", "Verbalize", "Neutralize", "Stabilize", "Maximize", "Minimal", "Optimal", "Proximal", "Decimal", "External", "Internal", "Vertical", "Localize", "Finalize", "Typewriter", "Alfalfa", "Jazzed", "Dazzle", "Equalize", "Mobilize", "Analyze", "Realize", "Normalized", "Quartz", "Velvet", "Blazer", "Frozen", "Salve", "Divan", "Maximal", "Optimal", "Internalize", "Externalize", "Verticalize"
];

// Fixed capstone: escalating mixed row + shift words across the full module.
var MIXED_FINAL = [
    "Sad", "Type", "Van", "Real", "Salad", "Quote", "Frozen", "Velvet", "Tax", "Zeal",
    "Typewriter", "Alaska", "Maximize", "Analyze", "Quartz", "Blazer", "Dazzle", "Salve", "Divan", "Balmy",
    "Equalize", "Mobilize", "Visualize", "Verbalize", "Neutralize", "Stabilize", "Normalized", "Formalize", "Localize", "Finalize",
    "External", "Internal", "Vertical", "Proximal", "Maximal", "Minimal", "Optimal", "Decimal", "Realize", "Jazzed",
    "Formalize", "Normalize", "Typewriter", "Alfalfa", "Maximize", "Visualize", "Neutralize", "Externalize", "Internalize", "Verticalize"
];

// Number-row drills (digits 1 2 3 4 5 6 7 8 9 0 on the top number row).
var NUMBERS_PAIRS = [
    "12", "23", "34", "45", "56", "67", "78", "89", "90", "01",
    "14", "25", "36", "47", "58", "69", "10", "29", "38", "47",
    "15", "26", "37", "48", "59", "16", "27", "38", "49", "50"
];

// Fixed capstone: every digit, pairs, sequences, and longer number runs.
var NUMBERS_FINAL = [
    "1", "2", "3", "4", "5", "6", "7", "8", "9", "0",
    "10", "12", "23", "34", "45", "56", "67", "78", "89", "90",
    "123", "456", "789", "012", "345", "678", "901", "234", "567", "890",
    "1234", "5678", "9012", "3456", "7890", "1357", "2468", "9753", "8642", "7531",
    "12345", "67890", "13579", "24680", "10293", "84756", "19283", "74650",
    "2024", "2025", "1999", "2001", "100", "500", "1000", "314159", "271828",
    "1234567890", "9876543210", "5551234567", "8675309", "123456789", "987654321"
];

// Symbol drills (US QWERTY). Shifted characters require the shift key (highlighted on the keyboard).
var SYM_PERIOD_COMMA = [".", ",", ".", ",", ".,", ",.", "..", ",,", ".", ",", ",.", ".,", ".", ",", "..", ",", "."];
var SYM_SEMICOLON = [";", ";", ";", ";;", ";", ";;", ";", ";", ";;", ";", ";", ";;", ";", ";", ";;", ";"];
var SYM_COLON = [":", ":", ":", "::", ":", "::", ":", ":", "::", ":", ":", "::", ":", ":", "::", ":", ":"];
var SYM_APOSTROPHE_QUOTE = ["'", "'", "'", "''", "'", '"', '"', '"', '""', "'", '"', "'", '"', "''", '""', "'", '"'];
var SYM_SLASH_QUESTION = ["/", "?", "/", "?", "//", "??", "/?", "?/", "/", "?", "//", "??", "/?", "?/", "/", "?"];
var SYM_HYPHEN_UNDERSCORE = ["-", "_", "-", "_", "--", "__", "-_", "_-", "-", "_", "--", "__", "-_", "_-", "-", "_"];
var SYM_EQUALS_PLUS = ["=", "+", "=", "+", "==", "++", "=+", "+=", "=", "+", "==", "++", "=+", "+=", "=", "+"];
var SYM_BRACKETS = ["[", "]", "[", "]", "[]", "][", "[", "]", "[]", "][", "[", "]", "[]", "][", "[", "]"];
var SYM_BRACES = ["{", "}", "{", "}", "{}", "}{", "{", "}", "{}", "}{", "{", "}", "{}", "}{", "{", "}"];
var SYM_BACKSLASH_PIPE = ["\\", "|", "\\", "|", "\\|", "|\\", "\\", "|", "\\|", "|\\", "\\", "|", "\\|", "|\\", "\\", "|"];
var SYM_BACKTICK_TILDE = ["`", "~", "`", "~", "`~", "~`", "`", "~", "`~", "~`", "`", "~", "`~", "~`", "`", "~"];
var SYM_EXCLAMATION = ["!", "!", "!", "!!", "!!!", "!", "!!", "!", "!!!", "!!", "!", "!", "!!", "!!!", "!", "!!"];
var SYM_AT = ["@", "@", "@", "@@", "@", "@@", "@", "@", "@@", "@", "@", "@@", "@", "@", "@@", "@"];
var SYM_HASH = ["#", "#", "#", "##", "###", "#", "##", "#", "###", "##", "#", "#", "##", "###", "#", "##"];
var SYM_DOLLAR = ["$", "$", "$", "$$", "$", "$$", "$", "$", "$$", "$", "$", "$$", "$", "$", "$$", "$"];
var SYM_PERCENT = ["%", "%", "%", "%%", "%", "%%", "%", "%", "%%", "%", "%", "%%", "%", "%", "%%", "%"];
var SYM_CARET = ["^", "^", "^", "^^", "^", "^^", "^", "^", "^^", "^", "^", "^^", "^", "^", "^^", "^"];
var SYM_AMPERSAND = ["&", "&", "&", "&&", "&", "&&", "&", "&", "&&", "&", "&", "&&", "&", "&", "&&", "&"];
var SYM_ASTERISK = ["*", "*", "*", "**", "***", "*", "**", "*", "***", "**", "*", "*", "**", "***", "*", "**"];
var SYM_PARENTHESES = ["(", ")", "(", ")", "()", ")(", "(", ")", "()", ")(", "(", ")", "()", ")(", "(", ")"];
var SYM_LESS_GREATER = ["<", ">", "<", ">", "<>", "><", "<", ">", "<>", "><", "<", ">", "<>", "><", "<", ">"];
var SYM_PAIRS = [
    ",.", ";:", "':", '";', "/?", "-_", "=+", "[]", "{}", "\\|", "`~", "!?", "@#", "$%", "^&", "*(", ")_", "<>", "..", "!!", "@@", "##", "$$", "%%", "^^", "&&", "**", "()", "<>", "??", "++", "--", "[[", "]]", "{{", "}}", "||", "~~", "``", ",;", ".:", "?/", "!.", "@.", "#.", "$.", "%.", "&.", "*.", "(.", ").", "<.", ">."
];
var SYM_COMBOS = [
    "...", "!!!", "???", "@@@", "###", "$$$", "%%%", "***", "(()", "))", "[[]", "{{}", "<>", "+=", "-=", "&&", "||", "~~", "``", ",,", ";;", "::", '""', "''", "/.", "?/", "!?", "@#", "$%", "^&", "*()", "[]", "{}", "|\\", "`~", "<>", "..,", ";:", "?!", "!@#", "$%^", "&*(", ")_+", "=-", "[[", "]]", "{{", "}}", "||", "~~", "``"
];

// Fixed capstone: every US QWERTY symbol, pairs, and common combinations.
var SYMBOLS_FINAL = [
    ".", ",", ";", ":", "'", '"', "/", "?", "-", "_", "=", "+",
    "[", "]", "{", "}", "\\", "|", "`", "~", "!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "<", ">",
    ".,", ";:", "/?", "-_", "=+", "[]", "{}", "\\|", "`~", "!?", "@#", "$%", "^&", "*(", ")_", "<>",
    "...", "!!!", "???", "@@@", "###", "$$$", "%%%", "***", "^^^", "&&&", "(()", "))", "[[]", "{{}", "<>",
    "+=", "-=", "&&", "||", "~~", "``", ",,", ";;", "::", '""', "''", "!@#", "$%^", "&*(", ")_+", "=-",
    "[{}]", "<=>", "\\//", "??!", "..,", ";:'", '/?"', "-_=", "+*()", "`~!", "@#$", "%^&", "*()", "[]{}"
];

// Foundations review — progressive drills combining home, top, bottom rows, shift, numbers, and symbols.
var FOUNDATIONS_L1 = [
    "fj", "asd", "jkl", "asdf", "sad", "fall", "salad", "ask", "dad", "lad", "flask", "alfalfa", "adds", "falls", "aka", "alaska"
];
var FOUNDATIONS_L2 = [
    "ru", "qwert", "yuiop", "type", "pure", "tree", "ripe", "rope", "wire", "quote", "write", "power", "tower", "quiet", "upper", "typewriter"
];
var FOUNDATIONS_L3 = [
    "vn", "zxcv", "bnm", "van", "vat", "tax", "mix", "box", "jazz", "maze", "lazy", "size", "zeal", "buzz", "slab", "balmy"
];
var FOUNDATIONS_L4 = [
    "tax", "real", "deal", "safe", "lake", "type", "van", "mix", "fire", "zeal", "size", "quote", "read", "lead", "frozen", "velvet", "salve", "dazzle", "flask", "alaska"
];
var FOUNDATIONS_L5 = [
    "salad", "flask", "alaska", "typewriter", "alfalfa", "maximize", "analyze", "equalize", "frozen", "velvet", "quartz", "blazer", "formalize", "visualize", "hello", "the", "world", "quick", "brown", "typing"
];
var FOUNDATIONS_L6 = [
    "Sad", "Type", "Van", "Quote", "Frozen", "Velvet", "Alaska", "Real", "Zeal", "Maximize", "Hello", "The", "World", "Quick", "Typing", "Salad", "Flask", "Power", "Quiet", "Upper"
];
var FOUNDATIONS_L7 = [
    "123", "type", "456", "van", "2024", "salad", "100", "quote", "50", "mix", "7890", "frozen", "314", "tax", "8675309", "7", "ask", "90", "power", "2025", "3", "deal", "500", "zeal", "12345", "Hello", "42", "Write", "99", "Box"
];
var FOUNDATIONS_L8 = [
    "ask.", "type?", "van,", "done!", "hi.", "tax;", "mix:", "fall.", "go!", "ok?", "end.", "run!", "yes,", "no.", "Hello.", "Quote?", "done;", "type:", "mix!", "Van."
];
var FOUNDATIONS_L9 = [
    "100%", "$50", "Tax!", "Type?", "3.14", "(ok)", "50/50", "Van.", "Quote:", "2024!", "Mix&mix", "Price:$50", "Year2024", "Hello!", "3+5", "10%", "a@b", "x=7", "9*3", "Q&A", "done!", "100!", "50?", "$100", "2.5", "ok:)", "tax,", "mix?", "type!", "van;"
];
var FOUNDATIONS_L10 = [
    "user@mail.com", "100%", "off", "Hello,", "world!", "Price:$50", "3+4=7", "Type2024!", "Frozen?", "Maximize!", "(test)", "a.b@c", "50%off!", "Quote:done", "Van-Tax", "Mix&Match", "tax@50", "2024.", "done!?", "hello@you", "3.14ok", "Ask.Type", "100%Tax", "Quote;done", "Van2024", "Mix&Type", "Hello!2024", "Price=100", "Type@van", "Frozen!", "Maximize?"
];

// Fixed capstone: full foundations — rows, shift, numbers, and symbols at peak difficulty.
var FOUNDATIONS_FINAL = [
    "asdf", "jkl", "qwert", "yuiop", "zxcv", "bnm", "sad", "type", "van", "tax",
    "salad", "quote", "frozen", "maximize", "hello", "the", "world", "typewriter",
    "Sad", "Type", "Van", "Quote", "Hello", "Frozen", "Maximize", "Alaska",
    "123", "456", "2024", "100", "7890", "314", "8675309", "12345", "500", "99",
    "ask.", "type?", "van,", "done!", "Hello.", "Quote:", "mix;", "fall!",
    "100%", "$50", "3.14", "(ok)", "50/50", "3+5=8", "Tax!", "Type?", "2024!",
    "user@mail.com", "100%", "off", "Hello,", "world!", "Price:$50", "Van-Tax",
    "Mix&Match", "Quote:done", "Type2024!", "Maximize?", "Frozen!", "a@b.c",
    "hello@you", "50%off!", "3+4=7", "Ask.Type", "tax@50", "done!?", "Price=100"
];

// Total Beginner — full alphabet (a–z including g and h), building toward words.
var TB_BIGRAMS = [
    "th", "he", "in", "er", "an", "re", "on", "at", "en", "nd", "st", "es", "or", "te", "of", "ed", "is", "it", "al", "ar", "to", "nt", "ng", "se", "ha", "as", "ou", "io", "le", "ve"
];
var TB_TRIGRAMS = [
    "the", "and", "for", "are", "but", "not", "you", "all", "can", "had", "her", "was", "one", "our", "out", "day", "get", "has", "him", "his", "how", "man", "new", "now", "old", "see", "way", "who", "boy", "did"
];
var ALPHABET_FINAL = [
    "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m",
    "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z",
    "ab", "cd", "ef", "gh", "ij", "kl", "mn", "op", "qr", "st", "uv", "wx", "yz",
    "abc", "def", "ghi", "jkl", "mno", "pqr", "stu", "vwx", "yz",
    "the", "and", "for", "you", "all", "can", "had", "her", "was", "not",
    "quick", "brown", "fox", "jumps", "lazy", "dog", "pack", "my", "box", "with",
    "abcdefghijklmnopqrstuvwxyz"
];

// Beginner word drills — common English words, increasing in length and difficulty.
var BEGINNER_L1 = [
    "a", "I", "to", "in", "on", "at", "or", "by", "up", "go", "no", "so", "we", "he", "it", "as", "if", "do", "be", "of", "is", "an", "us", "me", "my"
];
var BEGINNER_L2 = [
    "the", "and", "for", "you", "was", "had", "her", "not", "but", "can", "all", "any", "day", "get", "his", "how", "man", "new", "now", "old", "see", "use", "who", "way", "may", "say", "she", "too", "out", "our"
];
var BEGINNER_L3 = [
    "that", "with", "have", "this", "from", "they", "been", "were", "said", "each", "when", "them", "then", "some", "time", "very", "just", "only", "come", "what", "your", "more", "will", "home", "long", "make", "like", "into", "over", "take"
];
var BEGINNER_L4 = [
    "about", "after", "first", "never", "other", "think", "would", "there", "their", "which", "could", "where", "these", "those", "world", "still", "every", "great", "being", "under", "while", "might", "found", "house", "place", "learn", "early", "group", "young", "story"
];
var BEGINNER_L5 = [
    "people", "before", "should", "little", "number", "because", "between", "another", "without", "during", "public", "follow", "change", "family", "system", "around", "enough", "though", "always", "father", "mother", "ground", "second", "almost", "really", "school", "having", "trying", "opened", "closed"
];
var BEGINNER_L6 = [
    "make", "take", "give", "know", "think", "come", "want", "look", "use", "find", "work", "call", "try", "ask", "need", "feel", "leave", "mean", "keep", "begin", "seem", "help", "show", "hear", "play", "run", "move", "live", "write", "stand"
];
var BEGINNER_L7 = [
    "house", "place", "world", "school", "family", "mother", "father", "friend", "water", "money", "night", "story", "country", "city", "group", "student", "teacher", "problem", "question", "program", "business", "service", "member", "office", "market", "garden", "letter", "brother", "sister", "doctor"
];
var BEGINNER_L8 = [
    "another", "because", "through", "between", "important", "different", "following", "something", "national", "question", "children", "business", "remember", "anything", "everyone", "together", "sometimes", "however", "example", "several", "already", "whether", "thought", "friends", "reading", "writing", "morning", "evening", "brought", "started"
];
var BEGINNER_L9 = [
    "something", "everything", "understand", "important", "experience", "education", "development", "information", "community", "continue", "different", "especially", "themselves", "without", "another", "nothing", "someone", "together", "following", "national", "questions", "probably", "actually", "already", "beautiful", "wonderful", "carefully", "completely", "certainly", "definitely"
];
var BEGINNER_L10 = [
    "international", "relationship", "opportunity", "development", "understand", "education", "information", "government", "experience", "community", "technology", "environment", "organization", "individual", "particular", "especially", "difficult", "necessary", "available", "different", "important", "everything", "something", "themselves", "university", "department", "attention", "conditions", "production", "population"
];

// Fixed capstone: beginner words from every difficulty level.
var BEGINNER_FINAL = [
    "a", "I", "to", "in", "on", "the", "and", "for", "you", "was",
    "that", "with", "have", "this", "from", "about", "after", "first", "never", "other",
    "people", "before", "should", "little", "number", "because", "between", "another", "without", "during",
    "make", "take", "give", "know", "think", "house", "place", "world", "school", "family",
    "another", "because", "through", "important", "different", "something", "everything", "understand", "community", "experience",
    "international", "relationship", "opportunity", "development", "education", "information", "government", "technology", "environment", "organization"
];

// Intermediate prose passages (English). Each lesson types a longer excerpt; kind hard adds numbers.
var IP_OLD_HOUSE =
    "The old house stood at the end of the lane, silent and patient. Margaret pushed open the heavy door, and the scent of dust and forgotten years rushed out to greet her. Every shadow felt familiar, and every creak of the floor was a whispered memory of a childhood she had tried so hard to forget.";
var IP_LIGHT =
    "Light behaves as both a wave and a particle, a strange duality that puzzled scientists for generations. When a beam strikes the surface of calm water, part of it bends inward while the rest reflects away, scattering slowly into the gentle colors we know as a rainbow.";
var IP_DEEP_SEA =
    "Beneath the quiet sea, strange creatures drift through the dark, glowing softly like distant stars. They have never seen the sun, and yet they thrive, feeding on the gentle rain of life that falls slowly from the bright world far above them.";
var IP_SNOW_VILLAGE =
    "Snow fell silently over the little mountain village, covering the rooftops in soft white blankets. Smoke curled from the chimneys, and the windows glowed with warm golden light. In the square, children laughed and chased each other, their breath rising like tiny clouds into the freezing air.";
var IP_PAINTER =
    "Every morning the old painter walked down to the shore with his easel and brushes. He believed the sea was never the same twice, that its colors changed with every passing hour. People said he was strange, but he only smiled, for he had learned to see beauty where others saw merely water and stone.";
var IP_AUTUMN_BIRDS =
    "When autumn arrives, the birds gather in great restless flocks, sensing the coming cold. They rise together into the pale sky and turn toward the south, guided by something ancient and unseen. Across mountains and oceans they travel, never doubting the long and difficult road ahead.";
var IP_LIBRARY =
    "The library was quiet after midnight, lit only by a single lamp upon the desk. Rows of silent books waited patiently in the dark, holding within them countless lives and distant worlds. To open one was to step gently through a doorway into another time, another mind, another dream.";
var IP_PLANTS =
    "Plants capture the energy of sunlight and transform it into the sugars that feed their growth. Through tiny pores in their leaves they breathe, releasing the oxygen that fills our air. In this quiet and tireless process lies the foundation of nearly every living thing upon the earth.";
var IP_LETTER =
    "She wrote the letter slowly, choosing each word as if it were the last she would ever send. She told him of the garden, of the rain, of the long evenings when she missed him most. Then she folded the page, held it against her heart, and placed it in a drawer she would never open again.";
var IP_RIVER =
    "The river begins as a thin trickle high among the cold and silent peaks. Slowly it gathers strength, joining streams and falling over stones, until it becomes a broad and steady current. At last it reaches the sea, carrying with it the memory of every mountain it has left behind. The lighthouse stood alone upon the cliff, watching over the dark sea night after night. Its light turned without rest, warning the ships of the danger of the hidden rocks.";
var IP_MOON =
    "In 1969, humanity achieved the unthinkable: 3 astronauts traveled nearly 384,000 kilometers to reach the Moon. The voyage lasted about 76 hours, and the spacecraft reached speeds above 39,000 km/h - an extraordinary triumph of engineering, courage, and relentless curiosity.";

// Fixed capstone: prose tokens sampled from every intermediate passage.
var INTERMEDIATE_FINAL = [
    "The", "old", "house", "stood", "at", "the", "end", "of", "the", "lane,",
    "Light", "behaves", "as", "both", "a", "wave", "and", "a", "particle,",
    "Beneath", "the", "quiet", "sea,", "strange", "creatures", "drift", "through", "the", "dark,",
    "Snow", "fell", "silently", "over", "the", "little", "mountain", "village,",
    "Every", "morning", "the", "old", "painter", "walked", "down", "to", "the", "shore",
    "When", "autumn", "arrives,", "the", "birds", "gather", "in", "great", "restless", "flocks,",
    "The", "library", "was", "quiet", "after", "midnight,", "lit", "only", "by", "a", "single", "lamp",
    "Plants", "capture", "the", "energy", "of", "sunlight", "and", "transform", "it",
    "She", "wrote", "the", "letter", "slowly,", "choosing", "each", "word", "as", "if",
    "The", "river", "begins", "as", "a", "thin", "trickle", "high", "among", "the", "cold",
    "In", "1969,", "humanity", "achieved", "the", "unthinkable:", "3", "astronauts", "traveled", "nearly", "384,000", "kilometers"
];

// Advanced passages — numbers, symbols, and dense prose (English).
var AP_MOON =
    "In 1969, humanity achieved the unthinkable: 3 astronauts traveled nearly 384,000 kilometers to reach the Moon. The voyage lasted about 76 hours, and the spacecraft reached speeds above 39,000 km/h - an extraordinary triumph of engineering, courage, and relentless curiosity.";
var AP_LAB =
    "The laboratory processed 1,250 samples across 18 months, detecting concentrations as small as 0.003 milligrams. Their findings, published in Volume 42 (March 2021), questioned decades of assumptions about photosynthesis, respiration, and the fragile equilibrium of living ecosystems.";
var AP_PYRAMID =
    "The Great Pyramid of Giza, built around 2560 B.C., originally rose to a height of 146.6 meters. It contained roughly 2,300,000 stone blocks, each weighing between 2 and 15 tons. For nearly 3,800 years it remained the tallest structure ever made by human hands.";
var AP_LIGHT =
    "Light travels at exactly 299,792 kilometers per second, a limit that nothing in the universe can exceed. Sunlight, for example, requires about 8 minutes and 20 seconds to cross the 150,000,000 kilometers between the Sun and our small, fragile planet.";
var AP_MARKET =
    "On Monday the index fell by 3.7%, erasing nearly $1.2 billion in value within 6 hours. Analysts warned that inflation, now above 8%, could force the central bank to raise interest rates by 0.5% before the end of the year.";
var AP_MARATHON =
    "The marathon covers exactly 42.195 kilometers, a distance that tests both body and will. In 2018, the record was lowered to 2 hours, 1 minute, and 39 seconds - an average pace of roughly 21 km/h, sustained without pause across the entire grueling course.";
var AP_HEART =
    "The human heart beats about 100,000 times each day, pumping nearly 7,500 liters of blood through 100,000 kilometers of vessels. Meanwhile, the body replaces millions of cells every second, a silent renewal that continues, unnoticed, for some 80 years.";
var AP_CLIMATE =
    "Global temperatures have risen by roughly 1.1 degrees since 1880, and sea levels climb nearly 3.3 millimeters each year. Scientists warn that exceeding 1.5 degrees could displace 200,000,000 people and threaten the survival of countless fragile species.";
var AP_PROCESSOR =
    "A modern processor performs billions of operations per second, switching transistors barely 5 nanometers wide. In 1956, a single megabyte of storage weighed over 900 kilograms; today, a device smaller than a coin holds 1,000,000 times as much.";
var AP_ROMAN =
    "At its height, around 117 A.D., the Roman Empire stretched across 5,000,000 square kilometers and ruled nearly 60,000,000 people. Its roads, totaling more than 400,000 kilometers, bound together 3 continents under a single, restless, and ambitious power.";

// Fixed capstone: data-rich prose and code tokens from every advanced lesson.
var ADVANCED_FINAL = [
    "In", "1969,", "humanity", "achieved", "the", "unthinkable:", "3", "astronauts", "384,000", "kilometers",
    "The", "laboratory", "processed", "1,250", "samples", "across", "18", "months,", "0.003", "milligrams.",
    "The", "Great", "Pyramid", "of", "Giza,", "2560", "B.C.,", "146.6", "meters.", "2,300,000", "blocks",
    "Light", "travels", "at", "exactly", "299,792", "kilometers", "per", "second,", "150,000,000", "kilometers",
    "On", "Monday", "the", "index", "fell", "by", "3.7%,", "erasing", "nearly", "$1.2", "billion", "within", "6", "hours.",
    "The", "marathon", "covers", "exactly", "42.195", "kilometers,", "2", "hours,", "1", "minute,", "39", "seconds",
    "The", "human", "heart", "beats", "about", "100,000", "times", "each", "day,", "7,500", "liters", "of", "blood",
    "Global", "temperatures", "have", "risen", "by", "roughly", "1.1", "degrees", "since", "1880,", "3.3", "millimeters",
    "A", "modern", "processor", "performs", "billions", "of", "operations", "per", "second,", "5", "nanometers", "wide.",
    "At", "its", "height,", "around", "117", "A.D.,", "5,000,000", "square", "kilometers", "and", "60,000,000", "people.",
    "function", "fibonacci(n)", "{", "if", "(n", "<=", "1)", "return", "n;",
    "const", "nums", "=", "[1,", "2,", "3,", "4,", "5];", "nums.reduce((acc,", "n)", "=>", "acc", "+", "n,", "0);",
    "for", "(let", "i", "=", "0;", "i", "<", "arr.length;", "i++)", "{", "if", "(arr[i]", "%", "2", "===", "0)", "{"
];

window.LESSONS = [
    {
        level: "Home Row",
        icon: "fa-house",
        track: "home-row",
        desc: "Master a s d f j k l ; before leaving the home row. Ten drills, then one final test.",
        lessons: [
            { id: "hr-1", title: "Index Fingers · F & J", desc: "anchor keys f and j", kind: "keys", keys: "fj", count: 24 },
            { id: "hr-2", title: "Index Drills · FJ Repeats", desc: "build index-finger memory", kind: "keys", keys: "fj", count: 28 },
            { id: "hr-3", title: "Left Hand · A S D F", desc: "full left home row", kind: "keys", keys: "asdf", count: 24 },
            { id: "hr-4", title: "Right Hand · J K L ;", desc: "full right home row", kind: "keys", keys: "jkl;", count: 24 },
            { id: "hr-5", title: "Middle Fingers · D & K", desc: "reach d and k without looking", kind: "keys", keys: "dk", count: 26 },
            { id: "hr-6", title: "Ring Fingers · S & L", desc: "reach s and l smoothly", kind: "keys", keys: "sl", count: 26 },
            { id: "hr-7", title: "Pinkies · A & ;", desc: "stretch to a and semicolon", kind: "keys", keys: "a;", count: 26 },
            { id: "hr-8", title: "Left Hand · Mixed", desc: "left-side combinations", kind: "keys", keys: "asdf", count: 30 },
            { id: "hr-9", title: "Right Hand · Mixed", desc: "right-side combinations", kind: "keys", keys: "jkl;", count: 30 },
            { id: "hr-10", title: "Both Hands · Full Row", desc: "a s d f j k l ; together", kind: "keys", keys: "asdfjkl;", count: 35 },
            {
                id: "hr-final",
                title: "Home Row Final Test",
                desc: "fixed test — every home-row key, focus on accuracy",
                kind: "fixed",
                final: true,
                count: HOME_ROW_FINAL.length,
                list: HOME_ROW_FINAL
            }
        ]
    },
    {
        level: "Top Row",
        icon: "fa-arrow-up",
        track: "top-row",
        desc: "Master q w e r t y u i o p after the home row. Ten drills, then one final test.",
        lessons: [
            { id: "tr-1", title: "Index Fingers · R & U", desc: "anchor keys r and u", kind: "keys", keys: "ru", count: 24 },
            { id: "tr-2", title: "Index Drills · RU Repeats", desc: "build index-finger reach", kind: "keys", keys: "ru", count: 28 },
            { id: "tr-3", title: "Left Hand · Q W E R T", desc: "full left top row", kind: "keys", keys: "qwert", count: 24 },
            { id: "tr-4", title: "Right Hand · Y U I O P", desc: "full right top row", kind: "keys", keys: "yuiop", count: 24 },
            { id: "tr-5", title: "Middle Fingers · E & I", desc: "reach e and i on the top row", kind: "keys", keys: "ei", count: 26 },
            { id: "tr-6", title: "Ring Fingers · W & O", desc: "reach w and o smoothly", kind: "keys", keys: "wo", count: 26 },
            { id: "tr-7", title: "Pinkies · Q & P", desc: "stretch to q and p", kind: "keys", keys: "qp", count: 26 },
            { id: "tr-8", title: "Left Hand · Mixed", desc: "left-side top-row combinations", kind: "keys", keys: "qwert", count: 30 },
            { id: "tr-9", title: "Right Hand · Mixed", desc: "right-side top-row combinations", kind: "keys", keys: "yuiop", count: 30 },
            { id: "tr-10", title: "Both Hands · Full Row", desc: "q w e r t y u i o p together", kind: "keys", keys: "qwertyuiop", count: 35 },
            {
                id: "tr-final",
                title: "Top Row Final Test",
                desc: "fixed test — every top-row key, focus on accuracy",
                kind: "fixed",
                final: true,
                count: TOP_ROW_FINAL.length,
                list: TOP_ROW_FINAL
            }
        ]
    },
    {
        level: "Bottom Row",
        icon: "fa-arrow-down",
        track: "bottom-row",
        desc: "Master z x c v b n m after the top row. Ten drills, then one final test.",
        lessons: [
            { id: "br-1", title: "Index Fingers · V & N", desc: "anchor keys v and n", kind: "keys", keys: "vn", count: 24 },
            { id: "br-2", title: "Index Drills · VN Repeats", desc: "build index-finger reach", kind: "keys", keys: "vn", count: 28 },
            { id: "br-3", title: "Left Hand · Z X C V", desc: "full left bottom row", kind: "keys", keys: "zxcv", count: 24 },
            { id: "br-4", title: "Right Hand · B N M", desc: "full right bottom row", kind: "keys", keys: "bnm", count: 24 },
            { id: "br-5", title: "Middle Fingers · C & M", desc: "reach c and m on the bottom row", kind: "keys", keys: "cm", count: 26 },
            { id: "br-6", title: "Ring Fingers · X & B", desc: "reach x and b smoothly", kind: "keys", keys: "xb", count: 26 },
            { id: "br-7", title: "Pinkies · Z & M", desc: "stretch to z and m", kind: "keys", keys: "zm", count: 26 },
            { id: "br-8", title: "Left Hand · Mixed", desc: "left-side bottom-row combinations", kind: "keys", keys: "zxcv", count: 30 },
            { id: "br-9", title: "Right Hand · Mixed", desc: "right-side bottom-row combinations", kind: "keys", keys: "bnm", count: 30 },
            { id: "br-10", title: "Both Hands · Full Row", desc: "z x c v b n m together", kind: "keys", keys: "zxcvbnm", count: 35 },
            {
                id: "br-final",
                title: "Bottom Row Final Test",
                desc: "fixed test — every bottom-row key, focus on accuracy",
                kind: "fixed",
                final: true,
                count: BOTTOM_ROW_FINAL.length,
                list: BOTTOM_ROW_FINAL
            }
        ]
    },
    {
        level: "Row Words",
        icon: "fa-font",
        track: "row-words",
        desc: "Type real words using the home, top, and bottom rows. Ten word drills, then one final test.",
        lessons: [
            { id: "rw-1", title: "Home Row Words · Short", desc: "short words on a s d f j k l", kind: "words", list: ROW_WORDS_HOME_SHORT, count: 20 },
            { id: "rw-2", title: "Home Row Words · Longer", desc: "longer home-row words", kind: "words", list: ROW_WORDS_HOME_LONG, count: 25 },
            { id: "rw-3", title: "Top Row Words · Short", desc: "short words on q w e r t y u i o p", kind: "words", list: ROW_WORDS_TOP_SHORT, count: 20 },
            { id: "rw-4", title: "Top Row Words · Longer", desc: "longer top-row words", kind: "words", list: ROW_WORDS_TOP_LONG, count: 25 },
            { id: "rw-5", title: "Bottom Row Words", desc: "words that reach down to z x c v b n m", kind: "words", list: ROW_WORDS_BOTTOM, count: 22 },
            { id: "rw-6", title: "Home + Top Words", desc: "jump between home and top rows", kind: "words", list: ROW_WORDS_HOME_TOP, count: 28 },
            { id: "rw-7", title: "Home + Bottom Words", desc: "reach from home row down to the bottom", kind: "words", list: ROW_WORDS_HOME_BOTTOM, count: 25 },
            { id: "rw-8", title: "Top + Bottom Words", desc: "jump between top and bottom rows", kind: "words", list: ROW_WORDS_TOP_BOTTOM, count: 25 },
            { id: "rw-9", title: "All Rows · Short", desc: "short words spanning every row", kind: "words", list: ROW_WORDS_ALL_SHORT, count: 28 },
            { id: "rw-10", title: "All Rows · Longer", desc: "longer words spanning every row", kind: "words", list: ROW_WORDS_ALL_LONG, count: 30 },
            {
                id: "rw-final",
                title: "Row Words Final Test",
                desc: "fixed test — real words using home, top, and bottom rows",
                kind: "fixed",
                final: true,
                count: ROW_WORDS_FINAL.length,
                list: ROW_WORDS_FINAL
            }
        ]
    },
    {
        level: "Shift Key",
        icon: "fa-arrow-up-right-dots",
        track: "shift-rows",
        desc: "Learn shift with capitals on the home, top, and bottom rows. Ten drills, then one final test.",
        lessons: [
            { id: "sh-1", title: "Home Row · Capitals", desc: "shift + A S D F J K L", kind: "fixed", list: SHIFT_HOME_SINGLES, count: 16 },
            { id: "sh-2", title: "Home Row · Shift Pairs", desc: "capital then lowercase, same key", kind: "fixed", list: SHIFT_HOME_PAIRS, count: 16 },
            { id: "sh-3", title: "Home Row · Capital Words", desc: "capitalized home-row words", kind: "fixed", list: SHIFT_HOME_WORDS, count: 20 },
            { id: "sh-4", title: "Top Row · Capitals", desc: "shift + Q W E R T Y U I O P", kind: "fixed", list: SHIFT_TOP_SINGLES, count: 16 },
            { id: "sh-5", title: "Top Row · Shift Pairs", desc: "capital then lowercase, top row", kind: "fixed", list: SHIFT_TOP_PAIRS, count: 16 },
            { id: "sh-6", title: "Top Row · Capital Words", desc: "capitalized top-row words", kind: "fixed", list: SHIFT_TOP_WORDS, count: 20 },
            { id: "sh-7", title: "Bottom Row · Capitals", desc: "shift + Z X C V B N M", kind: "fixed", list: SHIFT_BOTTOM_SINGLES, count: 16 },
            { id: "sh-8", title: "Bottom Row · Shift Pairs", desc: "capital then lowercase, bottom row", kind: "fixed", list: SHIFT_BOTTOM_PAIRS, count: 16 },
            { id: "sh-9", title: "Bottom Row · Capital Words", desc: "capitalized bottom-row words", kind: "fixed", list: SHIFT_BOTTOM_WORDS, count: 20 },
            { id: "sh-10", title: "All Rows · Capital Words", desc: "mixed capitals across every row", kind: "fixed", list: SHIFT_MIXED_WORDS, count: 28 },
            {
                id: "sh-final",
                title: "Shift Key Final Test",
                desc: "fixed test — capitals on home, top, and bottom rows",
                kind: "fixed",
                final: true,
                count: SHIFT_FINAL.length,
                list: SHIFT_FINAL
            }
        ]
    },
    {
        level: "Mixed Mastery",
        icon: "fa-layer-group",
        track: "mixed-mastery",
        desc: "Combine all rows with the shift key. Words get longer and harder each lesson, ending in a final test.",
        lessons: [
            { id: "mx-1", title: "Level 1 · Home Row Caps", desc: "short capitalized home-row words", kind: "fixed", list: MIXED_L1, count: 18 },
            { id: "mx-2", title: "Level 2 · Top Row Caps", desc: "short capitalized top-row words", kind: "fixed", list: MIXED_L2, count: 20 },
            { id: "mx-3", title: "Level 3 · Bottom Row Caps", desc: "short words reaching every row", kind: "fixed", list: MIXED_L3, count: 20 },
            { id: "mx-4", title: "Level 4 · Row Crossovers", desc: "medium words jumping between rows", kind: "fixed", list: MIXED_L4, count: 22 },
            { id: "mx-5", title: "Level 5 · Longer Words", desc: "5–7 letters with shift on every word", kind: "fixed", list: MIXED_L5, count: 24 },
            { id: "mx-6", title: "Level 6 · Advanced Length", desc: "longer multi-row words", kind: "fixed", list: MIXED_L6, count: 26 },
            { id: "mx-7", title: "Level 7 · Expert Length", desc: "8+ letter words with full row reach", kind: "fixed", list: MIXED_L7, count: 28 },
            { id: "mx-8", title: "Level 8 · Rapid Switches", desc: "fast changes between rows and capitals", kind: "fixed", list: MIXED_L8, count: 30 },
            { id: "mx-9", title: "Level 9 · Complex Words", desc: "long, demanding capitalized words", kind: "fixed", list: MIXED_L9, count: 32 },
            { id: "mx-10", title: "Level 10 · Maximum Difficulty", desc: "hardest words in the module", kind: "fixed", list: MIXED_L10, count: 35 },
            {
                id: "mx-final",
                title: "Mixed Mastery Final Test",
                desc: "fixed test — all rows, shift key, full difficulty range",
                kind: "fixed",
                final: true,
                count: MIXED_FINAL.length,
                list: MIXED_FINAL
            }
        ]
    },
    {
        level: "Numbers",
        icon: "fa-hashtag",
        track: "numbers",
        desc: "Learn the number row 1 2 3 4 5 6 7 8 9 0. Ten drills, then one final test.",
        lessons: [
            { id: "nu-1", title: "Left Hand · 1 2 3 4 5", desc: "digits on the left side of the row", kind: "keys", keys: "12345", count: 24 },
            { id: "nu-2", title: "Right Hand · 6 7 8 9 0", desc: "digits on the right side of the row", kind: "keys", keys: "67890", count: 24 },
            { id: "nu-3", title: "Index Digits · 4 & 7", desc: "reach 4 and 7 without looking", kind: "keys", keys: "47", count: 26 },
            { id: "nu-4", title: "Middle Digits · 3 & 8", desc: "reach 3 and 8 smoothly", kind: "keys", keys: "38", count: 26 },
            { id: "nu-5", title: "Ring Digits · 2 & 9", desc: "reach 2 and 9 on the number row", kind: "keys", keys: "29", count: 26 },
            { id: "nu-6", title: "Pinkies · 1 & 0", desc: "stretch to 1 and 0", kind: "keys", keys: "10", count: 26 },
            { id: "nu-7", title: "Left Hand · Mixed", desc: "left-side digit combinations", kind: "keys", keys: "12345", count: 30 },
            { id: "nu-8", title: "Right Hand · Mixed", desc: "right-side digit combinations", kind: "keys", keys: "67890", count: 30 },
            { id: "nu-9", title: "Digit Pairs", desc: "two-digit sequences across the row", kind: "fixed", list: NUMBERS_PAIRS, count: 28 },
            { id: "nu-10", title: "Full Number Row", desc: "1 2 3 4 5 6 7 8 9 0 together", kind: "keys", keys: "0123456789", count: 35 },
            {
                id: "nu-final",
                title: "Numbers Final Test",
                desc: "fixed test — every digit, pairs, and number sequences",
                kind: "fixed",
                final: true,
                count: NUMBERS_FINAL.length,
                list: NUMBERS_FINAL
            }
        ]
    },
    {
        level: "Symbols",
        icon: "fa-at",
        track: "symbols",
        desc: "Learn every symbol on the US keyboard — with and without shift. Twenty-three drills, then one final test.",
        lessons: [
            { id: "sy-1", title: "Period & Comma", desc: ". and , — no shift", kind: "fixed", list: SYM_PERIOD_COMMA, count: 16 },
            { id: "sy-2", title: "Semicolon", desc: "; — home row, no shift", kind: "fixed", list: SYM_SEMICOLON, count: 16 },
            { id: "sy-3", title: "Colon", desc: ": — shift + semicolon", kind: "fixed", list: SYM_COLON, count: 16 },
            { id: "sy-4", title: "Apostrophe & Quote", desc: "' and \" — shift for double quote", kind: "fixed", list: SYM_APOSTROPHE_QUOTE, count: 16 },
            { id: "sy-5", title: "Slash & Question", desc: "/ and ? — shift for question mark", kind: "fixed", list: SYM_SLASH_QUESTION, count: 16 },
            { id: "sy-6", title: "Hyphen & Underscore", desc: "- and _ — shift for underscore", kind: "fixed", list: SYM_HYPHEN_UNDERSCORE, count: 16 },
            { id: "sy-7", title: "Equals & Plus", desc: "= and + — shift for plus", kind: "fixed", list: SYM_EQUALS_PLUS, count: 16 },
            { id: "sy-8", title: "Brackets", desc: "[ and ] — no shift", kind: "fixed", list: SYM_BRACKETS, count: 16 },
            { id: "sy-9", title: "Braces", desc: "{ and } — shift + brackets", kind: "fixed", list: SYM_BRACES, count: 16 },
            { id: "sy-10", title: "Backslash & Pipe", desc: "\\ and | — shift for pipe", kind: "fixed", list: SYM_BACKSLASH_PIPE, count: 16 },
            { id: "sy-11", title: "Backtick & Tilde", desc: "` and ~ — shift for tilde", kind: "fixed", list: SYM_BACKTICK_TILDE, count: 16 },
            { id: "sy-12", title: "Exclamation", desc: "! — shift + 1", kind: "fixed", list: SYM_EXCLAMATION, count: 16 },
            { id: "sy-13", title: "At Sign", desc: "@ — shift + 2", kind: "fixed", list: SYM_AT, count: 16 },
            { id: "sy-14", title: "Hash", desc: "# — shift + 3", kind: "fixed", list: SYM_HASH, count: 16 },
            { id: "sy-15", title: "Dollar", desc: "$ — shift + 4", kind: "fixed", list: SYM_DOLLAR, count: 16 },
            { id: "sy-16", title: "Percent", desc: "% — shift + 5", kind: "fixed", list: SYM_PERCENT, count: 16 },
            { id: "sy-17", title: "Caret", desc: "^ — shift + 6", kind: "fixed", list: SYM_CARET, count: 16 },
            { id: "sy-18", title: "Ampersand", desc: "& — shift + 7", kind: "fixed", list: SYM_AMPERSAND, count: 16 },
            { id: "sy-19", title: "Asterisk", desc: "* — shift + 8", kind: "fixed", list: SYM_ASTERISK, count: 16 },
            { id: "sy-20", title: "Parentheses", desc: "( and ) — shift + 9 and 0", kind: "fixed", list: SYM_PARENTHESES, count: 16 },
            { id: "sy-21", title: "Less & Greater", desc: "< and > — shift + comma and period", kind: "fixed", list: SYM_LESS_GREATER, count: 16 },
            { id: "sy-22", title: "Symbol Pairs", desc: "rapid two-symbol combinations", kind: "fixed", list: SYM_PAIRS, count: 30 },
            { id: "sy-23", title: "Symbol Combos", desc: "triples and common symbol clusters", kind: "fixed", list: SYM_COMBOS, count: 30 },
            {
                id: "sy-final",
                title: "Symbols Final Test",
                desc: "fixed test — every symbol, pairs, and combinations",
                kind: "fixed",
                final: true,
                count: SYMBOLS_FINAL.length,
                list: SYMBOLS_FINAL
            }
        ]
    },
    {
        level: "Foundations Review",
        icon: "fa-certificate",
        track: "foundations-review",
        desc: "Put it all together — rows, shift, numbers, and symbols. Ten escalating drills, then one final test.",
        lessons: [
            { id: "fd-1", title: "Level 1 · Home Row", desc: "home-row drills and words", kind: "fixed", list: FOUNDATIONS_L1, count: 16 },
            { id: "fd-2", title: "Level 2 · Top Row", desc: "top-row drills and words", kind: "fixed", list: FOUNDATIONS_L2, count: 16 },
            { id: "fd-3", title: "Level 3 · Bottom Row", desc: "bottom-row drills and words", kind: "fixed", list: FOUNDATIONS_L3, count: 16 },
            { id: "fd-4", title: "Level 4 · All Rows Easy", desc: "short words across every row", kind: "fixed", list: FOUNDATIONS_L4, count: 20 },
            { id: "fd-5", title: "Level 5 · All Rows Medium", desc: "longer words and full alphabet", kind: "fixed", list: FOUNDATIONS_L5, count: 22 },
            { id: "fd-6", title: "Level 6 · Shift Key", desc: "capitalized words on every row", kind: "fixed", list: FOUNDATIONS_L6, count: 24 },
            { id: "fd-7", title: "Level 7 · Numbers", desc: "digits mixed with row words", kind: "fixed", list: FOUNDATIONS_L7, count: 28 },
            { id: "fd-8", title: "Level 8 · Symbols", desc: "punctuation attached to words", kind: "fixed", list: FOUNDATIONS_L8, count: 28 },
            { id: "fd-9", title: "Level 9 · Numbers & Symbols", desc: "prices, percents, and combos", kind: "fixed", list: FOUNDATIONS_L9, count: 30 },
            { id: "fd-10", title: "Level 10 · Full Integration", desc: "emails, equations, and complex tokens", kind: "fixed", list: FOUNDATIONS_L10, count: 32 },
            {
                id: "fd-final",
                title: "Foundations Final Test",
                desc: "fixed test — everything from the foundations course",
                kind: "fixed",
                final: true,
                count: FOUNDATIONS_FINAL.length,
                list: FOUNDATIONS_FINAL
            }
        ]
    },
    {
        level: "Total Beginner",
        icon: "fa-seedling",
        track: "total-beginner",
        desc: "Learn the full alphabet a–z, including g and h. Ten drills, then one final test.",
        lessons: [
            { id: "tb-1", title: "First Letters · A–M", desc: "a b c d e f g h i j k l m", kind: "keys", keys: "abcdefghijklm", count: 24 },
            { id: "tb-2", title: "Last Letters · N–Z", desc: "n o p q r s t u v w x y z", kind: "keys", keys: "nopqrstuvwxyz", count: 24 },
            { id: "tb-3", title: "Middle Keys · G & H", desc: "the center keys between home and top rows", kind: "keys", keys: "gh", count: 26 },
            { id: "tb-4", title: "Vowels · A E I O U", desc: "every vowel on the keyboard", kind: "keys", keys: "aeiou", count: 26 },
            { id: "tb-5", title: "Left Hand · All Letters", desc: "every letter typed with the left hand", kind: "keys", keys: "qwertasdfgzxcvb", count: 28 },
            { id: "tb-6", title: "Right Hand · All Letters", desc: "every letter typed with the right hand", kind: "keys", keys: "yuiophjklbnm", count: 28 },
            { id: "tb-7", title: "Common Pairs", desc: "frequent two-letter combinations", kind: "fixed", list: TB_BIGRAMS, count: 28 },
            { id: "tb-8", title: "Common Triplets", desc: "three-letter chunks from everyday words", kind: "fixed", list: TB_TRIGRAMS, count: 28 },
            { id: "tb-9", title: "Full Alphabet · Mixed", desc: "random drills across a–z", kind: "keys", keys: "abcdefghijklmnopqrstuvwxyz", count: 35 },
            { id: "tb-10", title: "Full Alphabet · Longer", desc: "longer random drills across a–z", kind: "keys", keys: "abcdefghijklmnopqrstuvwxyz", count: 40 },
            {
                id: "tb-final",
                title: "Alphabet Final Test",
                desc: "fixed test — every letter, pairs, and the full alphabet",
                kind: "fixed",
                final: true,
                count: ALPHABET_FINAL.length,
                list: ALPHABET_FINAL
            }
        ]
    },
    {
        level: "Beginner",
        icon: "fa-feather",
        track: "beginner",
        desc: "Turn keys into real words — from two-letter basics to longer everyday vocabulary. Ten drills, then one final test.",
        lessons: [
            { id: "b-1", title: "Level 1 · Two-Letter Words", desc: "the shortest common words", kind: "fixed", list: BEGINNER_L1, count: 20 },
            { id: "b-2", title: "Level 2 · Three-Letter Words", desc: "essential three-letter words", kind: "fixed", list: BEGINNER_L2, count: 22 },
            { id: "b-3", title: "Level 3 · Four-Letter Words", desc: "building speed with four letters", kind: "fixed", list: BEGINNER_L3, count: 24 },
            { id: "b-4", title: "Level 4 · Five-Letter Words", desc: "common five-letter words", kind: "fixed", list: BEGINNER_L4, count: 26 },
            { id: "b-5", title: "Level 5 · Six-Letter Words", desc: "six-letter everyday words", kind: "fixed", list: BEGINNER_L5, count: 28 },
            { id: "b-6", title: "Level 6 · Common Verbs", desc: "verbs you type every day", kind: "fixed", list: BEGINNER_L6, count: 28 },
            { id: "b-7", title: "Level 7 · Common Nouns", desc: "nouns from daily life", kind: "fixed", list: BEGINNER_L7, count: 30 },
            { id: "b-8", title: "Level 8 · Longer Words", desc: "seven- and eight-letter words", kind: "fixed", list: BEGINNER_L8, count: 32 },
            { id: "b-9", title: "Level 9 · Everyday Vocabulary", desc: "longer words in common use", kind: "fixed", list: BEGINNER_L9, count: 34 },
            { id: "b-10", title: "Level 10 · Advanced Beginner", desc: "longest words before intermediate", kind: "fixed", list: BEGINNER_L10, count: 36 },
            {
                id: "b-final",
                title: "Beginner Final Test",
                desc: "fixed test — words from every beginner level",
                kind: "fixed",
                final: true,
                count: BEGINNER_FINAL.length,
                list: BEGINNER_FINAL
            }
        ]
    },
    {
        level: "Intermediate",
        icon: "fa-book-open",
        track: "intermediate",
        desc: "Type real sentences with capitals, commas, and natural rhythm. Ten prose drills, then one final test.",
        lessons: [
            { id: "i-1", title: "Level 1 · The Old House", desc: "short prose with punctuation", kind: "medium", passage: IP_OLD_HOUSE, count: 32 },
            { id: "i-2", title: "Level 2 · Light & Rainbows", desc: "science prose, longer flow", kind: "medium", passage: IP_LIGHT, count: 38 },
            { id: "i-3", title: "Level 3 · The Deep Sea", desc: "descriptive sentences at length", kind: "medium", passage: IP_DEEP_SEA, count: 40 },
            { id: "i-4", title: "Level 4 · Snow Village", desc: "scene-setting with commas", kind: "medium", passage: IP_SNOW_VILLAGE, count: 44 },
            { id: "i-5", title: "Level 5 · The Painter", desc: "character prose and rhythm", kind: "medium", passage: IP_PAINTER, count: 46 },
            { id: "i-6", title: "Level 6 · Autumn Birds", desc: "longer narrative sentences", kind: "medium", passage: IP_AUTUMN_BIRDS, count: 48 },
            { id: "i-7", title: "Level 7 · Midnight Library", desc: "full passage with capitals", kind: "medium", passage: IP_LIBRARY, count: 50 },
            { id: "i-8", title: "Level 8 · Plants & Oxygen", desc: "expository prose at length", kind: "medium", passage: IP_PLANTS, count: 52 },
            { id: "i-9", title: "Level 9 · The Letter", desc: "emotional prose with punctuation", kind: "medium", passage: IP_LETTER, count: 55 },
            { id: "i-10", title: "Level 10 · River & Lighthouse", desc: "longest medium prose before numbers", kind: "medium", passage: IP_RIVER, count: 65 },
            {
                id: "i-final",
                title: "Intermediate Final Test",
                desc: "fixed test — prose from every intermediate passage, including numbers",
                kind: "fixed",
                final: true,
                count: INTERMEDIATE_FINAL.length,
                list: INTERMEDIATE_FINAL
            }
        ]
    },
    {
        level: "Advanced",
        icon: "fa-fire",
        track: "advanced",
        desc: "Master numbers, symbols, dense prose, and source code. Ten escalating drills, then one final test.",
        lessons: [
            { id: "a-1", title: "Level 1 · Moon Landing", desc: "dates, commas, and large numbers", kind: "hard", passage: AP_MOON, count: 38 },
            { id: "a-2", title: "Level 2 · Laboratory Data", desc: "decimals, parentheses, and percentages", kind: "hard", passage: AP_LAB, count: 40 },
            { id: "a-3", title: "Level 3 · Ancient Architecture", desc: "B.C. dates and millions of blocks", kind: "hard", passage: AP_PYRAMID, count: 42 },
            { id: "a-4", title: "Level 4 · Speed of Light", desc: "exact figures and scientific notation", kind: "hard", passage: AP_LIGHT, count: 44 },
            { id: "a-5", title: "Level 5 · Market Report", desc: "currency, percents, and finance terms", kind: "hard", passage: AP_MARKET, count: 46 },
            { id: "a-6", title: "Level 6 · Marathon Record", desc: "times, decimals, and km/h pace", kind: "hard", passage: AP_MARATHON, count: 48 },
            { id: "a-7", title: "Level 7 · Human Body", desc: "large counts and medical vocabulary", kind: "hard", passage: AP_HEART, count: 50 },
            { id: "a-8", title: "Level 8 · Climate Science", desc: "degrees, sea levels, and big numbers", kind: "hard", passage: AP_CLIMATE, count: 52 },
            { id: "a-9", title: "Level 9 · Computing Power", desc: "nanometers, storage, and tech prose", kind: "hard", passage: AP_PROCESSOR, count: 54 },
            { id: "a-10", title: "Level 10 · Source Code", desc: "real code snippets with symbols", kind: "code", count: 55 },
            {
                id: "a-final",
                title: "Advanced Final Test",
                desc: "fixed test — data-rich prose and code from every advanced lesson",
                kind: "fixed",
                final: true,
                count: ADVANCED_FINAL.length,
                list: ADVANCED_FINAL
            }
        ]
    }
];

// Speed-building drill data (English-based letter patterns, used by "combo" lessons).
// Bigrams and trigrams are the most frequent letter sequences in English; drilling
// them trains the finger transitions that actually limit raw speed.
var BIGRAMS = ["th", "he", "in", "er", "an", "re", "on", "at", "en", "nd", "ti", "es", "or", "te", "of", "ed", "is", "it", "al", "ar", "st", "to", "nt", "ng", "se", "ha", "as", "ou", "io", "le", "ve", "co", "me", "de", "hi", "ri", "ro", "ic", "ne", "ea", "ra", "ce", "li", "ch", "ll", "be", "ma", "si", "om", "ur"];
var TRIGRAMS = ["the", "and", "ing", "ion", "tio", "ent", "ati", "for", "her", "ter", "hat", "tha", "ere", "ate", "his", "con", "res", "ver", "all", "ons", "nce", "men", "ith", "ted", "ers", "pro", "thi", "wit", "are", "ess", "not", "ive", "was", "ect", "rea", "com", "eve", "per", "int", "est"];
var PHRASES = ["of the", "in the", "to the", "on the", "and the", "for the", "at the", "with the", "it is", "this is", "that is", "there is", "there are", "as well", "as soon as", "in order to", "more than", "by the way", "at the end", "such as", "one of the", "part of the", "a lot of", "out of the", "based on the", "in front of", "as much as", "for example", "on the other hand", "at the same time"];

// Speed-tier capstone lists (fixed tokens — no spaces).
var SPEED_BG_FINAL = [
    "the", "be", "of", "and", "a", "to", "in", "he", "it", "that",
    "for", "on", "is", "was", "at", "by", "or", "as", "an", "we",
    "th", "he", "in", "er", "an", "re", "on", "at", "en", "nd",
    "asdf", "jkl;", "fj", "dk", "sl", "a;"
];
var SPEED_AV_FINAL = [
    "the", "be", "of", "and", "a", "to", "in", "that", "for", "with",
    "have", "this", "from", "they", "would", "there", "about", "which", "when", "make",
    "th", "he", "in", "er", "on", "at", "st", "to", "nt", "ng",
    "of", "the", "in", "the", "to", "the", "on", "the", "and", "the"
];
var SPEED_PR_FINAL = [
    "the", "and", "ing", "ion", "tio", "ent", "ati", "for", "her", "ter",
    "that", "with", "have", "this", "from", "they", "been", "were", "said", "each",
    "of", "the", "in", "the", "it", "is", "there", "is", "as", "well",
    "more", "than", "by", "the", "way", "for", "example", "at", "the", "end"
];
var SPEED_AD_FINAL = [
    "The", "old", "house", "stood", "at", "the", "end", "of", "the", "lane,",
    "Light", "behaves", "as", "both", "a", "wave", "and", "a", "particle,",
    "of", "the", "in", "the", "to", "the", "on", "the", "and", "the",
    "In", "1969,", "humanity", "achieved", "the", "unthinkable:", "3", "astronauts", "384,000", "kilometers"
];
var SPEED_EX_FINAL = [
    "In", "1969,", "humanity", "achieved", "the", "unthinkable:", "3", "astronauts", "384,000", "kilometers",
    "The", "laboratory", "processed", "1,250", "samples", "across", "18", "months,", "0.003", "milligrams.",
    "Light", "travels", "at", "exactly", "299,792", "kilometers", "per", "second,",
    "On", "Monday", "the", "index", "fell", "by", "3.7%,", "erasing", "nearly", "$1.2", "billion",
    "The", "human", "heart", "beats", "about", "100,000", "times", "each", "day,"
];
var SPEED_EL_FINAL = [
    "function", "fibonacci(n)", "{", "if", "(n", "<=", "1)", "return", "n;",
    "const", "nums", "=", "[1,", "2,", "3,", "4,", "5];", "nums.reduce((acc,", "n)", "=>", "acc", "+", "n,", "0);",
    "In", "1969,", "humanity", "achieved", "the", "unthinkable:", "384,000", "kilometers",
    "A", "modern", "processor", "performs", "billions", "of", "operations", "per", "second,",
    "At", "its", "height,", "around", "117", "A.D.,", "5,000,000", "square", "kilometers", "and", "60,000,000", "people."
];

// WPM-based progression. Ranges are grounded in 2026 typing-speed benchmarks
// (global average is ~40 WPM; ~50-70 WPM meets most professional minimums;
// 70-90 is top ~10%; 90-120 top ~5%; 120+ is competitive/top ~1%).
// Each tier's lessons are speed drills meant to push you into the next tier.
window.WPM_TIERS = [
    {
        id: "wpm-beginner",
        name: "Beginner",
        min: 0, max: 30,
        icon: "fa-shoe-prints",
        goal: "Reach 30 WPM",
        desc: "Below ~30 WPM. Build accuracy and home-row fluency first, then let speed follow. Ten drills, then one final test.",
        lessons: [
            { id: "sp-bg-1", title: "Level 1 · Short Words", desc: "most common words, no rush", kind: "words", count: 15 },
            { id: "sp-bg-2", title: "Level 2 · Word Flow", desc: "slightly longer common-word runs", kind: "words", count: 18 },
            { id: "sp-bg-3", title: "Level 3 · Index Keys", desc: "f and j anchor drills", kind: "keys", keys: "fj", count: 22 },
            { id: "sp-bg-4", title: "Level 4 · Left Home Row", desc: "a s d f combinations", kind: "keys", keys: "asdf", count: 24 },
            { id: "sp-bg-5", title: "Level 5 · Right Home Row", desc: "j k l ; combinations", kind: "keys", keys: "jkl;", count: 24 },
            { id: "sp-bg-6", title: "Level 6 · Full Home Row", desc: "a s d f j k l ; together", kind: "keys", keys: "asdfjkl;", count: 28 },
            { id: "sp-bg-7", title: "Level 7 · Common Bigrams", desc: "th, he, in, er...", kind: "combos", list: BIGRAMS, count: 25 },
            { id: "sp-bg-8", title: "Level 8 · Bigram Bursts", desc: "faster two-letter transitions", kind: "combos", list: BIGRAMS, count: 30 },
            { id: "sp-bg-9", title: "Level 9 · Simple Prose", desc: "short coherent sentences", kind: "medium", count: 28 },
            { id: "sp-bg-10", title: "Level 10 · Word Sprint", desc: "common words at a steady pace", kind: "words", count: 32 },
            {
                id: "sp-bg-final",
                title: "Beginner Speed Final Test",
                desc: "fixed test — common words, home row, and bigrams",
                kind: "fixed",
                final: true,
                count: SPEED_BG_FINAL.length,
                list: SPEED_BG_FINAL
            }
        ]
    },
    {
        id: "wpm-average",
        name: "Average",
        min: 30, max: 50,
        icon: "fa-person-walking",
        goal: "Reach 50 WPM",
        desc: "Around the global average (~40 WPM). Drill frequent words, letter pairs, and rhythm. Ten drills, then one final test.",
        lessons: [
            { id: "sp-av-1", title: "Level 1 · Top Words", desc: "high-frequency word runs", kind: "words", count: 30 },
            { id: "sp-av-2", title: "Level 2 · Word Endurance", desc: "longer common-word stretches", kind: "words", count: 35 },
            { id: "sp-av-3", title: "Level 3 · Bigram Drills", desc: "smooth two-letter transitions", kind: "combos", list: BIGRAMS, count: 32 },
            { id: "sp-av-4", title: "Level 4 · Bigram Sprints", desc: "faster bigram bursts", kind: "combos", list: BIGRAMS, count: 38 },
            { id: "sp-av-5", title: "Level 5 · Simple Sentences", desc: "coherent prose for rhythm", kind: "medium", count: 35 },
            { id: "sp-av-6", title: "Level 6 · Longer Prose", desc: "extended narrative flow", kind: "medium", count: 42 },
            { id: "sp-av-7", title: "Level 7 · Phrase Starters", desc: "of the, in the, to the...", kind: "combos", list: PHRASES, count: 35 },
            { id: "sp-av-8", title: "Level 8 · Phrase Flow", desc: "common phrase combinations", kind: "combos", list: PHRASES, count: 40 },
            { id: "sp-av-9", title: "Level 9 · Word Sprint", desc: "sustained common-word speed", kind: "words", count: 40 },
            { id: "sp-av-10", title: "Level 10 · Prose Sprint", desc: "full sentences at pace", kind: "medium", count: 45 },
            {
                id: "sp-av-final",
                title: "Average Speed Final Test",
                desc: "fixed test — words, bigrams, and phrases",
                kind: "fixed",
                final: true,
                count: SPEED_AV_FINAL.length,
                list: SPEED_AV_FINAL
            }
        ]
    },
    {
        id: "wpm-proficient",
        name: "Proficient",
        min: 50, max: 70,
        icon: "fa-person-running",
        goal: "Reach 70 WPM",
        desc: "50-70 WPM meets most professional minimums (top ~25%). Train sprints, trigrams, and phrases. Ten drills, then one final test.",
        lessons: [
            { id: "sp-pr-1", title: "Level 1 · Word Sprints", desc: "longer common-word runs", kind: "words", count: 40 },
            { id: "sp-pr-2", title: "Level 2 · Extended Words", desc: "sustained word bursts", kind: "words", count: 45 },
            { id: "sp-pr-3", title: "Level 3 · Trigram Drills", desc: "the, and, ing, ion...", kind: "combos", list: TRIGRAMS, count: 35 },
            { id: "sp-pr-4", title: "Level 4 · Trigram Sprints", desc: "faster three-letter flows", kind: "combos", list: TRIGRAMS, count: 42 },
            { id: "sp-pr-5", title: "Level 5 · Everyday Phrases", desc: "of the, in the, it is...", kind: "combos", list: PHRASES, count: 40 },
            { id: "sp-pr-6", title: "Level 6 · Phrase Sprints", desc: "rapid common phrase runs", kind: "combos", list: PHRASES, count: 45 },
            { id: "sp-pr-7", title: "Level 7 · Word Endurance", desc: "high-volume word drill", kind: "words", count: 50 },
            { id: "sp-pr-8", title: "Level 8 · Word Marathon", desc: "longest common-word stretch", kind: "words", count: 55 },
            { id: "sp-pr-9", title: "Level 9 · Prose Flow", desc: "coherent passages at speed", kind: "medium", count: 50 },
            { id: "sp-pr-10", title: "Level 10 · Prose Sprint", desc: "extended narrative at pace", kind: "medium", count: 55 },
            {
                id: "sp-pr-final",
                title: "Proficient Speed Final Test",
                desc: "fixed test — trigrams, phrases, and word flow",
                kind: "fixed",
                final: true,
                count: SPEED_PR_FINAL.length,
                list: SPEED_PR_FINAL
            }
        ]
    },
    {
        id: "wpm-advanced",
        name: "Advanced",
        min: 70, max: 90,
        icon: "fa-gauge-high",
        goal: "Reach 90 WPM",
        desc: "70-90 WPM is fast (top ~10%). Push flow, punctuation, and phrase bursts. Ten drills, then one final test.",
        lessons: [
            { id: "sp-ad-1", title: "Level 1 · Flow & Rhythm", desc: "longer narrative passages", kind: "medium", count: 50 },
            { id: "sp-ad-2", title: "Level 2 · Extended Prose", desc: "sustained sentence flow", kind: "medium", count: 55 },
            { id: "sp-ad-3", title: "Level 3 · Punctuation Speed", desc: "commas, periods, capitals", kind: "hard", count: 45 },
            { id: "sp-ad-4", title: "Level 4 · Data & Numbers", desc: "numbers and symbols in prose", kind: "hard", count: 50 },
            { id: "sp-ad-5", title: "Level 5 · Phrase Bursts", desc: "rapid common phrases", kind: "combos", list: PHRASES, count: 45 },
            { id: "sp-ad-6", title: "Level 6 · Phrase Endurance", desc: "long phrase sprint runs", kind: "combos", list: PHRASES, count: 50 },
            { id: "sp-ad-7", title: "Level 7 · Prose Marathon", desc: "long coherent passages", kind: "medium", count: 60 },
            { id: "sp-ad-8", title: "Level 8 · Dense Prose", desc: "demanding narrative text", kind: "medium", count: 65 },
            { id: "sp-ad-9", title: "Level 9 · Hard Sprint", desc: "punctuation and numbers at pace", kind: "hard", count: 55 },
            { id: "sp-ad-10", title: "Level 10 · Mixed Challenge", desc: "prose and data combined", kind: "hard", count: 60 },
            {
                id: "sp-ad-final",
                title: "Advanced Speed Final Test",
                desc: "fixed test — prose, phrases, and numbers",
                kind: "fixed",
                final: true,
                count: SPEED_AD_FINAL.length,
                list: SPEED_AD_FINAL
            }
        ]
    },
    {
        id: "wpm-expert",
        name: "Expert",
        min: 90, max: 120,
        icon: "fa-bolt",
        goal: "Reach 120 WPM",
        desc: "90-120 WPM is very fast (top ~5%). Sustain speed over dense, demanding text. Ten drills, then one final test.",
        lessons: [
            { id: "sp-ex-1", title: "Level 1 · Dense Passages", desc: "long, demanding texts", kind: "hard", count: 55 },
            { id: "sp-ex-2", title: "Level 2 · Hard Endurance", desc: "extended data-rich prose", kind: "hard", count: 60 },
            { id: "sp-ex-3", title: "Level 3 · Numbers & Symbols", desc: "figures, percents, and currency", kind: "hard", count: 55 },
            { id: "sp-ex-4", title: "Level 4 · Scientific Prose", desc: "exact numbers and tough words", kind: "hard", count: 60 },
            { id: "sp-ex-5", title: "Level 5 · Prose Flow", desc: "long narrative at high speed", kind: "medium", count: 65 },
            { id: "sp-ex-6", title: "Level 6 · Prose Marathon", desc: "extended coherent passages", kind: "medium", count: 70 },
            { id: "sp-ex-7", title: "Level 7 · Hard Sprint", desc: "dense text bursts", kind: "hard", count: 60 },
            { id: "sp-ex-8", title: "Level 8 · Data Marathon", desc: "sustained numbers and symbols", kind: "hard", count: 70 },
            { id: "sp-ex-9", title: "Level 9 · Long Prose", desc: "maximum narrative length", kind: "medium", count: 75 },
            { id: "sp-ex-10", title: "Level 10 · Full Hard Sprint", desc: "longest demanding passage", kind: "hard", count: 75 },
            {
                id: "sp-ex-final",
                title: "Expert Speed Final Test",
                desc: "fixed test — dense prose with numbers and symbols",
                kind: "fixed",
                final: true,
                count: SPEED_EX_FINAL.length,
                list: SPEED_EX_FINAL
            }
        ]
    },
    {
        id: "wpm-elite",
        name: "Elite",
        min: 120, max: Infinity,
        icon: "fa-crown",
        goal: "120+ WPM · top 1%",
        desc: "120+ WPM is competitive/world-class (top ~1%). Maintain accuracy at extreme speed. Ten drills, then one final test.",
        lessons: [
            { id: "sp-el-1", title: "Level 1 · Code Sprints", desc: "symbol-heavy source code", kind: "code", count: 45 },
            { id: "sp-el-2", title: "Level 2 · Code Endurance", desc: "longer code token runs", kind: "code", count: 55 },
            { id: "sp-el-3", title: "Level 3 · Hard Marathon", desc: "dense data-rich text", kind: "hard", count: 70 },
            { id: "sp-el-4", title: "Level 4 · Hard Endurance", desc: "extended demanding prose", kind: "hard", count: 80 },
            { id: "sp-el-5", title: "Level 5 · Prose Marathon", desc: "long narrative at full speed", kind: "medium", count: 80 },
            { id: "sp-el-6", title: "Level 6 · Mixed Mastery", desc: "long mixed passages", kind: "medium", count: 85 },
            { id: "sp-el-7", title: "Level 7 · Code Burst", desc: "rapid symbol transitions", kind: "code", count: 60 },
            { id: "sp-el-8", title: "Level 8 · Data Sprint", desc: "numbers and symbols at pace", kind: "hard", count: 85 },
            { id: "sp-el-9", title: "Level 9 · Ultimate Prose", desc: "maximum-length narrative", kind: "medium", count: 90 },
            { id: "sp-el-10", title: "Level 10 · Code Marathon", desc: "longest code token stretch", kind: "code", count: 70 },
            {
                id: "sp-el-final",
                title: "Elite Speed Final Test",
                desc: "fixed test — code, numbers, and dense prose",
                kind: "fixed",
                final: true,
                count: SPEED_EL_FINAL.length,
                list: SPEED_EL_FINAL
            }
        ]
    }
];
