# Rustify — Spotify companion for Windows 10

Starter project for a Windows 10 (64-bit) desktop client built with Rust + Tauri 2.
It uses Spotify's official OAuth Authorization Code with PKCE flow and Web API.
It is **not** a complete Spotify audio player: Spotify's Web API does not provide
general-purpose playback of the full catalog. Playback control depends on Spotify's
supported playback APIs, an eligible Premium account, and an active Spotify player.

## Requirements
- Windows 10 64-bit
- Rust stable (`rustup`)
- Node.js LTS + npm
- Microsoft C++ Build Tools
- Microsoft Edge WebView2 Runtime
- A Spotify Developer app and its Client ID

## Configure Spotify
1. Create an app in the Spotify Developer Dashboard.
2. Add this Redirect URI exactly: `http://127.0.0.1:8888/callback`
3. Copy the Client ID into `src-tauri/tauri.conf.json` under `app.windows[0].title`? No:
   set `VITE_SPOTIFY_CLIENT_ID` in a `.env` file at the project root.
4. Keep the app in Development Mode and add your Spotify account as an allowed user if required.

## Run
```powershell
npm install
npm run tauri dev
```

## Build
```powershell
npm run tauri build
```

## Notes
- Never enter your Spotify password into Rustify. Sign-in happens on Spotify's own page.
- The PKCE flow is started from the app. This starter opens Spotify authorization in the system browser.
- Spotify API scopes are limited to profile, private playlists, and saved tracks in this starter.
- Do not use unofficial endpoints, user tokens, or mechanisms intended to bypass Spotify restrictions.
