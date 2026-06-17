// Apply the saved theme as early as possible so it persists across every page.
(function applySavedTheme() {
    try {
        const saved = localStorage.getItem('typeflow-theme') || 'midnight';
        document.documentElement.setAttribute('data-theme', saved);
    } catch (e) { /* localStorage unavailable */ }
})();

// Minimal non-blocking toast so auth/database failures are visible to the user
// instead of being swallowed silently in the console.
function showAuthNotice(message) {
    let toast = document.getElementById('auth-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'auth-toast';
        toast.className = 'auth-toast';
        document.body.appendChild(toast);
    }
    toast.innerText = message;
    toast.classList.add('visible');
    clearTimeout(showAuthNotice._t);
    showAuthNotice._t = setTimeout(() => toast.classList.remove('visible'), 5000);
}

// ==========================================
// CONFIGURATION
// Keys are loaded at runtime from config.js via window.APP_CONFIG.
// Copy config.example.js to config.js and fill in your project values.
// These are public client keys (publishable / anon), not secrets.
// ==========================================
const APP_CONFIG = window.APP_CONFIG || {};
const CLERK_PUBLISHABLE_KEY = APP_CONFIG.CLERK_PUBLISHABLE_KEY || 'YOUR_CLERK_PUBLISHABLE_KEY';
const SUPABASE_URL = APP_CONFIG.SUPABASE_URL || 'https://YOUR_SUPABASE_PROJECT.supabase.co';
const SUPABASE_ANON_KEY = APP_CONFIG.SUPABASE_ANON_KEY || 'YOUR_SUPABASE_ANON_KEY';
// Pin Clerk JS — avoid @latest (supply-chain risk on every page load).
const CLERK_JS_VERSION = '6.17.0';

let supabaseClient = null;

// GitHub Pages serves project sites from /RepoName/. Clerk needs absolute app URLs.
function getAppBasePath() {
    const segments = window.location.pathname.split('/').filter(Boolean);
    if (segments.length === 0) return '';
    const first = segments[0];
    return first.endsWith('.html') ? '' : `/${first}`;
}

function appUrl(relativePath) {
    const base = getAppBasePath();
    const path = relativePath.startsWith('/') ? relativePath : `/${relativePath}`;
    const pathname = `${base}${path}` || '/';
    if (window.location.origin && window.location.origin !== 'null') {
        return new URL(pathname, window.location.origin).href;
    }
    return pathname;
}

function isGitHubPages() {
    return window.location.hostname.endsWith('github.io');
}

function clerkSetupHelp() {
    return 'Clerk must allow this site. In Clerk Dashboard copy your sk_test_ secret key, then run: .\\scripts\\configure-clerk-github-pages.ps1';
}

const SIGN_IN_URL = appUrl('login.html');
const SIGN_UP_URL = appUrl('signup.html');
const HOME_URL = appUrl('index.html');

// Initialize the Supabase client using Clerk's native Third-Party Auth integration.
// Supabase calls the `accessToken` callback before each request to fetch a fresh
// Clerk session token and validates it via Clerk's JWKS. This replaces the
// deprecated (April 2025) JWT-template approach that shared the project's JWT
// secret and set a single, never-refreshed Authorization header.
function initSupabase() {
    if (!SUPABASE_URL || !SUPABASE_ANON_KEY || SUPABASE_URL.includes('YOUR_SUPABASE') || SUPABASE_ANON_KEY.includes('YOUR_SUPABASE')) {
        console.warn("Supabase keys are missing. Please configure config.js.");
        return;
    }
    supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
        accessToken: async () => {
            try {
                return window.Clerk?.session ? (await window.Clerk.session.getToken()) : null;
            } catch (e) {
                return null;
            }
        }
    });
    console.log("Supabase initialized with Clerk Third-Party Auth.");
}

// Dynamically load Clerk JS
// Decode the publishable key to get the correct Clerk Frontend API URL
// This is required to load the UI components properly, as standard CDNs break dynamic imports.
let frontendApi = 'clerk.com';
try {
    const base64Str = CLERK_PUBLISHABLE_KEY.split('_')[2];
    frontendApi = atob(base64Str).replace('$', '');
} catch (e) {
    console.error("Invalid Clerk Publishable Key format.");
}

const script = document.createElement('script');
script.setAttribute('data-clerk-publishable-key', CLERK_PUBLISHABLE_KEY);
script.async = true;
script.src = `https://${frontendApi}/npm/@clerk/clerk-js@${CLERK_JS_VERSION}/dist/clerk.browser.js`;
script.crossOrigin = 'anonymous';

script.addEventListener('load', async function () {
    if (!CLERK_PUBLISHABLE_KEY || CLERK_PUBLISHABLE_KEY.includes('YOUR_CLERK')) {
        console.warn("Clerk Publishable Key is missing. Please configure config.js.");
        showAuthNotice("Sign-in is not configured. Missing Clerk publishable key.");
        return;
    }

    try {
        await window.Clerk.load({
            signInUrl: SIGN_IN_URL,
            signUpUrl: SIGN_UP_URL,
            afterSignInUrl: HOME_URL,
            afterSignUpUrl: HOME_URL,
            appearance: {
                variables: {
                    colorPrimary: '#e2b714',
                    colorBackground: '#2c2e31',
                    colorText: '#d1d0c5',
                    colorInputBackground: '#0f1115',
                    colorInputText: '#d1d0c5',
                }
            }
        });

        // Initialize Supabase once Clerk is ready. The accessToken callback
        // resolves to null when signed out (requests run as anon) and to a fresh
        // Clerk token when signed in (requests run as authenticated).
        initSupabase();

        const userButtonDiv = document.getElementById('clerk-user-button');
        const loginBtn = document.getElementById('login-btn');

        if (window.Clerk.user) {
            // User is logged in
            if (loginBtn) loginBtn.style.display = 'none';
            if (userButtonDiv) window.Clerk.mountUserButton(userButtonDiv);

            // Redirect to index if on auth pages
            if (window.location.pathname.includes('login.html') || window.location.pathname.includes('signup.html')) {
                window.location.href = HOME_URL;
            }
        } else {
            // User is not logged in
            const signInDiv = document.getElementById('sign-in');
            const signUpDiv = document.getElementById('sign-up');

            if (signInDiv) {
                if (isGitHubPages()) {
                    // Dev instances on github.io need hosted sign-in + URL session sync configured once.
                    window.Clerk.redirectToSignIn({
                        signInFallbackRedirectUrl: HOME_URL,
                        signUpFallbackRedirectUrl: HOME_URL,
                    });
                } else {
                    window.Clerk.mountSignIn(signInDiv, {
                        signUpUrl: SIGN_UP_URL,
                        fallbackRedirectUrl: HOME_URL,
                    });
                }
            } else if (signUpDiv) {
                if (isGitHubPages()) {
                    window.Clerk.redirectToSignUp({
                        signInFallbackRedirectUrl: HOME_URL,
                        signUpFallbackRedirectUrl: HOME_URL,
                    });
                } else {
                    window.Clerk.mountSignUp(signUpDiv, {
                        signInUrl: SIGN_IN_URL,
                        fallbackRedirectUrl: HOME_URL,
                    });
                }
            } else if (loginBtn) {
                loginBtn.addEventListener('click', () => {
                    window.location.href = SIGN_IN_URL;
                });
            }
        }
        
        // Signal that auth and database are fully initialized
        window.isClerkLoaded = true;
    } catch (err) {
        console.error("Error loading Clerk:", err);
        const clerkMsg = err?.errors?.[0]?.long_message || err?.message || '';
        if (clerkMsg.includes('dev_browser') || clerkMsg.includes('Browser unauthenticated')) {
            showAuthNotice(clerkSetupHelp());
        } else {
            showAuthNotice("Sign-in is unavailable right now. Please try again later.");
        }
    }
});

script.addEventListener('error', () => {
    console.error("Failed to load Clerk script.");
    showAuthNotice("Sign-in is unavailable right now. Please try again later.");
});

document.body.appendChild(script);

// Function to save stats called by script.js
window.saveStatsToSupabase = async function (wpm, accuracy, totalChars) {
    if (!supabaseClient) {
        console.log("Supabase not initialized (user not logged in or missing keys). Skipping save.");
        return;
    }

    if (!window.Clerk || !window.Clerk.user) {
        return;
    }

    const wpmVal = Math.round(Number(wpm));
    const accVal = Math.round(Number(accuracy));
    const charsVal = Math.round(Number(totalChars));
    if (!Number.isFinite(wpmVal) || wpmVal < 0 || wpmVal > 500) return;
    if (!Number.isFinite(accVal) || accVal < 0 || accVal > 100) return;
    if (!Number.isFinite(charsVal) || charsVal < 0) return;

    try {
        const userId = window.Clerk.user.id;

        const { data, error } = await supabaseClient
            .from('typing_stats')
            .insert([
                {
                    user_id: userId,
                    wpm: wpmVal,
                    accuracy: accVal,
                    total_chars: charsVal
                }
            ]);

        if (error) throw error;
        console.log("Stats saved to Supabase successfully!");
    } catch (error) {
        console.error("Error saving stats to Supabase:", error.message);
        showAuthNotice("Couldn't save your result. Your stats may not be recorded.");
    }
};
