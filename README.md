# Alex — Offline-First Conversation Companion

Alex is a calm, respectful conversation companion built as an installable Progressive Web App (React + TypeScript + Vite + Tailwind CSS). It helps users practice texting, find sincere compliments, and build communication confidence without manipulation, scripted tricks, or automatic messaging.

## What Works Right Now (Local & Offline)

- **Daily Quote Card**: Displays a bundled collection of 14 local quotes with 4 calm photographic backgrounds, readable scrims, save-to-favorites, deterministic daily rotation, and fallback quote safety.
- **Offline Coaching & Practice**: Covers all 5 core modes—*Starting a conversation*, *Keeping it going*, *Asking someone out*, *Replying to messages*, and *Handling awkward moments*—across 4 tones (*Warm*, *Playful*, *Direct*, *Calm*), with explanations of why each message works, editable personalization, simulated follow-up replies, and local draft saving.
- **Sincere Compliments Library**: Filterable and searchable compliment ideas focused on effort, choices, humor, kindness, curiosity, and presence, including when a compliment fits and how to respond gracefully if it is not welcomed.
- **Conversation & Texting Lessons**: 5 short lessons with *Instead / Try this* comparisons, interactive branching role-play, and local completion tracking.
- **Privacy Controls**: Drafts, notes, saved quotes, saved compliments, lesson progress, and settings live strictly in `localStorage`. Includes a two-step **Clear local data** reset.
- **PWA Offline Caching**: Configured with `vite-plugin-pwa`, Web App Manifest, PNG icons (`192x192`, `512x512`, `512x512` maskable, `180x180` Apple touch icon), and Workbox runtime caching for quote backgrounds and fonts.

## What Is NOT Connected / Requires Additional Setup

To keep Alex honest and transparent:

1. **Firebase Cloud Sync & Authentication (Not Configured)**: Firebase setup was declined during generation, so the Firebase SDK is **not** installed or active. There is no cloud database, remote quote syncing, or user sign-in in this build.
2. **Bundled On-Device Language Model (Not Bundled)**: Alex checks whether the browser exposes an experimental on-device model (e.g., Chromium `LanguageModel` / Prompt API), but does **not** bundle a downloadable LLM or call a cloud AI API. All coaching responses are clearly labeled **offline guidance, templates, and practice scenarios**.
3. **Optional Cloud AI Coaching (Not Active)**: If you later want generative replies, run them behind a consent-gated server-side route using `GEMINI_API_KEY` (never embed private keys in client code), and ask users explicitly before sending any conversation text.

## Running Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

Type-check:

```bash
npm run lint
```

## Optional Future Firebase Setup

If you decide to add Firebase later for syncing public quotes and optional preferences:

1. Install the client SDK:
   ```bash
   npm install firebase
   ```
2. Create a Firebase project and add only **client-side** config variables to `.env` (never commit service-account JSON keys or admin secrets):
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`
   - `VITE_FIREBASE_DATABASE_ID`
3. Enable Google Sign-In in Firebase Authentication only if you add user-synced preferences.
4. Keep practice drafts and personal notes on-device by default. Do not transmit conversation text to Firestore without explicit opt-in notice and consent.
5. Start from restrictive Firestore security rules and review/test them before deploying:

```rules
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Public curated quotes (read-only for clients; update via admin/CMS)
    match /quotes/{quoteId} {
      allow read: if true;
      allow write: if false;
    }

    // Optional per-user preferences (only when Firebase Auth is enabled)
    match /users/{userId}/settings/preferences {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }

    // Default deny everything else
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

6. Pass remote quote arrays through `validateAndDedupeQuotes()` in `src/lib/storage.ts` so malformed documents cannot corrupt the offline cache.

## Offline Testing Checklist

- Open Alex once while online so the service worker precaches the app shell and assets.
- In browser DevTools → **Network**, switch to **Offline** and reload.
- Verify the calm offline banner appears and that Home, Practice, Compliments, Lessons, and Settings remain usable with saved data intact.
- For iOS Safari home-screen install: tap **Share → Add to Home Screen** (uses `/apple-touch-icon.png`).
