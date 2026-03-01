#!/bin/bash
# StreamDeck Radio – Lokalen Server starten
cd "$(dirname "$0")"
echo "StreamDeck Radio läuft auf http://localhost:8080"
echo "Zum Beenden: Ctrl+C"
python3 -m http.server 8080
