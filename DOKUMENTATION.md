# StreamDeck Radio – Dokumentation

## Dateistruktur

```
~/Programmierung_lokal/stream/
├── index.html          # Komplette App (HTML + CSS + JavaScript)
├── manifest.json       # PWA-Manifest (Name, Icon, Theme)
├── sw.js               # Service Worker (Offline-Caching)
├── start.sh            # Manuelles Start-Script
└── .claude/
    └── launch.json     # Dev-Server-Konfiguration (Claude Code)
```

Zusätzlich installiert:
```
~/Library/LaunchAgents/com.streamdeck.radio.plist   # Auto-Start-Dienst
```

---

## Installation als Web-App

### Voraussetzung
Der lokale Server muss laufen (siehe Abschnitt "Server-Verwaltung").

### Chrome (empfohlen)
1. Öffne **http://localhost:8080** in Chrome
2. Klicke auf das **Install-Icon** in der Adressleiste (kleines Monitor-Symbol mit Pfeil)
3. Bestätige mit **"Installieren"**
4. Die App erscheint im **Launchpad** und kann ins **Dock** gezogen werden

### Safari (macOS Sonoma 14+)
1. Öffne **http://localhost:8080** in Safari
2. Menü: **Ablage → Zum Dock hinzufügen...**
3. Name bestätigen → **"Hinzufügen"**

### iOS (iPhone/iPad)
1. Öffne die URL im **Safari** (gleiche WLAN-Netzwerk nötig, URL: `http://<Mac-IP>:8080`)
2. Tippe auf **Teilen** (□↑) → **Zum Home-Bildschirm**
3. Name bestätigen → **"Hinzufügen"**

> **Tipp iOS:** Um die Mac-IP zu finden: Systemeinstellungen → Netzwerk → WLAN → Details → IP-Adresse

---

## Server-Verwaltung

### Automatischer Start (LaunchAgent)
Der Server startet automatisch bei jedem Login und läuft im Hintergrund auf **Port 8080**.

| Aktion | Befehl |
|---|---|
| Status prüfen | `launchctl list \| grep streamdeck` |
| Dienst stoppen | `launchctl unload ~/Library/LaunchAgents/com.streamdeck.radio.plist` |
| Dienst starten | `launchctl load ~/Library/LaunchAgents/com.streamdeck.radio.plist` |
| Logs anzeigen | `cat /tmp/streamdeck-radio.log` |
| Fehler anzeigen | `cat /tmp/streamdeck-radio.err` |

### Manueller Start (ohne LaunchAgent)
```bash
cd ~/Programmierung_lokal/stream
./start.sh
```
Beenden mit `Ctrl+C`.

### Port-Konflikt
Falls Port 8080 belegt ist, den laufenden Prozess finden und beenden:
```bash
lsof -i :8080
kill <PID>
```

---

## Funktionsübersicht

### Sender
- **Hinzufügen:** Klick auf **+** im Header
- **Bearbeiten:** Klick auf das Stift-Symbol (✎) auf der Sender-Karte
- **Löschen:** Klick auf das Papierkorb-Symbol (🗑) auf der Sender-Karte
- **Sortieren:** Karten per Drag & Drop verschieben
- **Abspielen:** Klick auf die Sender-Karte

### Menü (☰)
- **Senderliste exportieren:** Speichert alle Sender als JSON-Datei
- **Senderliste importieren:** Lädt eine zuvor exportierte JSON-Datei
- **Werkseinstellungen:** Setzt alle Sender auf die 6 Standard-Sender zurück

### Player (Bottom-Bar)
- **Play/Pause:** Großer runder Button
- **Stopp:** Kleiner Button links daneben (beendet den Stream komplett)
- **Lautstärke:** Schieberegler rechts (Klick auf das Lautsprecher-Symbol zum Muten)

### Theme
- **Darkmode** ist Standard
- Umschalten über den Mond/Sonnen-Button im Header

---

## Vorkonfigurierte Sender

| Sender | Stream-URL |
|---|---|
| **Jamm FM** (Hauptsender) | `https://ats.jammfm.nl:9221/jammfm` |
| Deutschlandfunk | `https://st01.dlf.de/dlf/01/128/mp3/stream.mp3` |
| NDR 2 | `https://icecast.ndr.de/ndr/ndr2/niedersachsen/mp3/128/stream.mp3` |
| Bayern 3 | `https://dispatcher.rndfnk.com/br/br3/live/mp3/mid` |
| WDR 2 | `https://wdr-wdr2-rheinland.icecastssl.wdr.de/wdr/wdr2/rheinland/mp3/128/stream.mp3` |
| Fritz (rbb) | `https://dispatcher.rndfnk.com/rbb/rbbfritz/live/mp3/mid` |

---

## Daten & Speicherung

- Alle Sender werden im **localStorage** des Browsers gespeichert
- Das Theme (Dark/Light) wird ebenfalls im localStorage gespeichert
- **Kein Account, kein Cloud-Sync** – alles bleibt lokal
- Bei Neuinstallation oder Löschen der Browser-Daten: Werkseinstellungen werden geladen

### Backup
Regelmäßig die Senderliste über **Menü → Exportieren** als JSON sichern.

---

## Deinstallation

### App entfernen
- **Chrome:** Rechtsklick auf App → "Deinstallieren"
- **Safari:** App aus dem Dock ziehen und im Finder unter `~/Applications/` löschen

### Server-Dienst entfernen
```bash
launchctl unload ~/Library/LaunchAgents/com.streamdeck.radio.plist
rm ~/Library/LaunchAgents/com.streamdeck.radio.plist
```

### Dateien entfernen
```bash
rm -rf ~/Programmierung_lokal/stream
```
