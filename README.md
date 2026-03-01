# StreamDeck Radio

Modern, responsive single-page web app for managing and playing internet radio streams. Built as a PWA – installable on macOS and iOS.

![Dark Mode](https://img.shields.io/badge/theme-dark%20%2F%20light-yellow)
![PWA](https://img.shields.io/badge/PWA-installable-blue)
![No Dependencies](https://img.shields.io/badge/dependencies-none-green)

## Features

- **Stream Management** – Add, edit, delete and reorder radio stations via drag & drop
- **One-Click Playback** – Tap a station card to start playing, only one stream active at a time
- **Bottom Player Bar** – Sticky player with play/pause/stop and volume control
- **Dark & Light Mode** – Dark mode by default, toggleable via header button
- **Responsive Grid** – 3 columns (desktop), 2 (tablet), 1 (mobile)
- **Animated Equalizer** – Visual indicator on the currently playing station
- **Media Session API** – Lock screen controls on macOS and iOS
- **Import / Export** – Save and restore your station list as JSON
- **PWA Support** – Installable on macOS (Chrome/Safari) and iOS Home Screen
- **Zero Dependencies** – Pure HTML, CSS and JavaScript, no frameworks

## Preset Stations

| Station | Region |
|---|---|
| **Jamm FM** (featured) | Netherlands – Smooth & Funky |
| Deutschlandfunk | Germany – News & Culture |
| NDR 2 | Germany – Pop Hits |
| Bayern 3 | Germany – Pop Hits |
| WDR 2 | Germany – Pop & Info |
| Fritz (rbb) | Germany – Young Radio |

## Quick Start

```bash
git clone https://github.com/anscharf/streamdeck-radio.git
cd streamdeck-radio
python3 -m http.server 8080
```

Open **http://localhost:8080** in your browser.

## Install as App

### macOS (Chrome)
1. Open `http://localhost:8080` in Chrome
2. Click the install icon in the address bar
3. Click **Install**

### macOS (Safari 17+)
1. Open `http://localhost:8080` in Safari
2. Menu: **File → Add to Dock...**

### iOS
1. Open the URL in Safari (same network, use your Mac's IP)
2. Tap **Share → Add to Home Screen**

## Auto-Start Server (macOS)

A LaunchAgent can keep the server running in the background:

```bash
# Start
launchctl load ~/Library/LaunchAgents/com.streamdeck.radio.plist

# Stop
launchctl unload ~/Library/LaunchAgents/com.streamdeck.radio.plist
```

See [DOKUMENTATION.md](DOKUMENTATION.md) for the full setup guide (German).

## Project Structure

```
├── index.html       # Complete app (HTML + CSS + JS)
├── manifest.json    # PWA manifest
├── sw.js            # Service Worker for offline caching
├── start.sh         # Manual start script
└── DOKUMENTATION.md # Full documentation (German)
```

## Architecture

The app is built with three main classes:

- **`AudioEngine`** – HTML5 Audio API wrapper, Media Session integration, state management
- **`StationManager`** – CRUD operations, localStorage persistence, import/export
- **`UIRenderer`** – DOM rendering, event handling, drag & drop, theme switching

## License

MIT
