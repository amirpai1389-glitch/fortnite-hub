# fortnite-hub
Fortnite Item Shop and season history website

## Email verification setup

The login page uses Supabase Auth email OTPs. Email delivery is inactive until a
Supabase project is configured:

1. Enable the Email provider in the Supabase project's Authentication settings.
2. Set the **Magic Link** email template to display the one-time token using
   `{{ .Token }}` (and configure the signup confirmation template to use the
   token too, if signup confirmation is enabled).
3. Add the deployed site URL to the project's allowed redirect/site URLs.
4. Put the project URL and its public anon/publishable key in `auth-config.js`.
   Never use a Supabase service-role key in browser code.

The client uses Supabase's `signInWithOtp` and `verifyOtp` APIs. Enable Row Level
Security for any tables added later; the browser key is public by design.

After code verification, the page returns to the home page and shows the
account's selected built-in gaming avatar in the navigation bar. Gallery image
selection is currently preview-only; registration requires one of the built-in
avatars so the profile can be persisted in Supabase user metadata.
