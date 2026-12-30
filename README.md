# Shorts Player

Schlanke, algorithmusfreie Hochkant-Kurzvideo-Web-App (PWA) mit kuratierten YouTube-Embeds.
Es werden **keine Videodateien** lokal gespeichert oder hochgeladen — alle Clips laufen live über die offizielle YouTube IFrame Player API (`youtube-nocookie.com`).

## Funktionen
- Kuratierte Themen-Filter: Alle, Maschinen, Glocken, Autos (300 geprüfte 9:16-Shorts, frisch gemischt beim Öffnen)
- Flüssiges Hochkant-Wischkarussell (Live-Mitziehen am Finger), Mausrad & Pfeiltasten
- Transparentes Schutz-Overlay gegen versehentliches Wegklicken ins offene YouTube
- Anti-Vorschlag-Auto-Loop: springt kurz vor Clip-Ende automatisch zurück
- Waschmaschinen-Spiel (Spiel-Symbol oben): Wäsche einräumen, Waschmittel wählen, Tür zu, drei Programme, selbst geregeltes Schleudern, Wäscheleine. Ohne Punkte und Zeitdruck, alle Grafiken und Töne entstehen im Browser, ohne Internet spielbar
- Optionale Runden-Pause (Standard: 12 Clips) mit geschütztem Elternbereich (Schloss 2,5 s gedrückt halten + Rechenaufgabe)
- Im Elternbereich: neue YouTube-/Shorts-Links per oEmbed hinzufügen, Lautstärke pro Clip, Ausblenden/Löschen, JSON-Backup

## Befehle
```bash
npm start          # Lokaler Testserver auf http://127.0.0.1:3088
npm test           # Unit-Tests (node --test)
npm run verify-clips  # Alle 300 Standard-Clips über YouTube-oEmbed prüfen
npm run build:publish # Bereinigtes Static-Paket nach dist/ bauen (Zero-Leak-Scan)
```

## Hinweise
- Installation als Vollbild-PWA („Zum Startbildschirm hinzufügen“) in Android Chrome erfordert HTTPS (z. B. GitHub Pages).
- Da keine Videodateien zwischengespeichert werden, ist zum Abspielen eine Internetverbindung nötig.
