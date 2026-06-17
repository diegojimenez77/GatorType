// Template for local runtime config.
// 1. Copy this file to `config.js` (which is gitignored).
// 2. Replace the placeholder values with your own project keys.
//
// These are PUBLIC client keys (Clerk publishable key + Supabase anon key).
// They are sent to the browser and are not secrets. Real access control is
// enforced by Supabase Row Level Security and Clerk's allowed domains.
window.APP_CONFIG = {
    CLERK_PUBLISHABLE_KEY: 'YOUR_CLERK_PUBLISHABLE_KEY',
    SUPABASE_URL: 'https://YOUR_SUPABASE_PROJECT.supabase.co',
    SUPABASE_ANON_KEY: 'YOUR_SUPABASE_ANON_KEY'
};
