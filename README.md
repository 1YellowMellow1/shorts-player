# Shorts Player

Schlanke, algorithmusfreie Hochkant-Kurzvideo-Web-App (PWA) mit kuratierten YouTube-Embeds.
Es werden **keine Videodateien** lokal gespeichert oder hochgeladen — alle Clips laufen live über die offizielle YouTube IFrame Player API (`youtube-nocookie.com`).

## Funktionen
- Kuratierte Themen-Filter: Alle, Maschinen, Glocken, Autos (300 geprüfte 9:16-Shorts, frisch gemischt beim Öffnen)
- Flüssiges Hochkant-Wischkarussell (Live-Mitziehen am Finger), Mausrad & Pfeiltasten
- Transparentes Schutz-Overlay gegen versehentliches Wegklicken ins offene YouTube
- Anti-Vorschlag-Auto-Loop: springt kurz vor Clip-Ende automatisch zurück
- Waschmaschinen-Spiel (Spiel-Symbol oben): 12 Wäschestücke mit Flecken (6 pro Runde), Waschmittel-Flaschen und Pod mit ausfahrbarer Schublade, drei Programme, Temperaturwahl (20/40/60 Grad mit Dampf), Spülgang, Schleuderregler, Trommellicht, drei Maschinen-Looks und interaktive Wäscheleine. Ohne Punkte und Zeitdruck, alle Grafiken und Töne entstehen im Browser, ohne Internet spielbar
- Kaboomeow-Spiel (Katzen-Symbol oben): eigenständiges Saugroboter-Spiel im isolierten Vollbild-Rahmen mit 3D-/2D-Umschalter, ohne Internet spielbar (Offline-Cache über Service Worker)
- Geschützter Elternbereich (Menü-Symbol 2,5 s gedrückt halten + Rechenaufgabe)
- Im Elternbereich: neue YouTube-/Shorts-Links per oEmbed hinzufügen, Lautstärke pro Clip, Ausblenden/Löschen, JSON-Backup

## Befehle
```bash
npm start          # Lokaler Testserver auf http://127.0.0.1:3088
npm test           # Unit-Tests (node --test)
npm run verify-clips  # Alle 300 Standard-Clips über YouTube-oEmbed prüfen
npm run sync:kaboomeow # Aktuellen Kaboomeow-Build nach games/kaboomeow/ kopieren
npm run build:publish # Bereinigtes Static-Paket nach dist/ bauen (Zero-Leak-Scan)
```

## Hinweise
- Installation als Vollbild-PWA („Zum Startbildschirm hinzufügen“) in Android Chrome erfordert HTTPS (z. B. GitHub Pages).
- Da keine Videodateien zwischengespeichert werden, ist zum Abspielen eine Internetverbindung nötig.
