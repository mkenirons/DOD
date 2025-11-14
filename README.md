# Google OAuth Demo (Passport)

Simple Node.js Express app that demonstrates logging in with Google via Passport.js. After signing in it displays a small profile page that says "You are logged in".

Setup
1. Create a Google OAuth Client ID and Client Secret at https://console.developers.google.com/ (OAuth consent and Credentials). Set the authorized redirect URI to `http://localhost:3000/auth/google/callback`.
2. Copy `.env.example` to `.env` and fill `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`.

Install and run
```bash
npm install
npm start
```

Open http://localhost:3000 and click "Sign in with Google".

Files
- `index.js`: Express app and Passport setup
- `views/`: EJS templates
- `.env.example`: example environment variables

Notes
- This is a minimal demo. For production use secure session storage and proper error handling.
# DOD