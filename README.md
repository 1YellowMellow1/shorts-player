# Shorts Player

Schlanke, algorithmusfreie Hochkant-Kurzvideo-Web-App (PWA) mit kuratierten YouTube-Embeds.
Es werden **keine Videodateien** lokal gespeichert oder hochgeladen — alle Clips laufen live über die offizielle YouTube IFrame Player API (`youtube-nocookie.com`).

## Funktionen
- Kuratierte Themen-Filter: Alle, Maschinen, Glocken, Autos (300 geprüfte 9:16-Shorts, frisch gemischt beim Öffnen)
- Flüssiges Hochkant-Wischkarussell (Live-Mitziehen am Finger), Mausrad & Pfeiltasten
- Transparentes Schutz-Overlay gegen versehentliches Wegklicken ins offene YouTube
- Anti-Vorschlag-Auto-Loop: springt kurz vor Clip-Ende automatisch zurück
- Spiele-Auswahl (Spiel-Symbol oben): öffnet eine lesefreie 2×2-Auswahl mit vier großen Bild-Karten (Waschmaschine, Glockenturm, Waschanlage, Kaboomeow) — alle vier Spiele laufen komplett ohne Internet
- Waschmaschinen-Spiel: 12 Wäschestücke mit Flecken (6 pro Runde), Waschmittel-Flaschen und Pod mit ausfahrbarer Schublade, drei Programme, Temperaturwahl (20/40/60 Grad mit Dampf), Spülgang, Schleuderregler, Trommellicht, drei Maschinen-Looks und interaktive Wäscheleine. Ohne Punkte und Zeitdruck, alle Grafiken und Töne entstehen im Browser, ohne Internet spielbar
- Glockenturm-Spiel (Glockenstube): drei Bronze-Glocken mit Pendel- und Klöppelphysik (Stimmung a⁰–c¹–e¹), Handläuten an geflochtenen Seilen mit roten Quasten, Motor-Schalter, gestaffeltes Vollgeläut, anklickbare Turmuhr mit Viertel-/Stundenschlag, äußerer Schlaghammer, bewegliche Schallluken (hörbarer Filter), Tageszeiten (Morgen/Mittag/Abendrot/Sternennacht), Turm-Laterne und vorbeifliegende Vögel. Realistischer Glockenklang über 11 Bronze-Moden und Stereo-Kirchturmhall (WebAudio, ohne Audiodateien)
- Waschanlagen-Spiel (Portalwaschanlage): acht schmutzige Vektor-Fahrzeuge (sechs pro Runde, u. a. Kleinwagen, Kombi, Geländewagen, Feuerwehrauto mit Blaulicht, Pickup, Retro-Käfer, Kipper, Lieferbus) mit vier getrennten Schmutz-/Zustandsschichten, neun Phasen (Wählen, Einfahrt, Programm/Schaum, Vorwäsche, Aktivschaum, Dach-/Seiten-/Felgenbürsten, Klarspülen mit Unterboden & Wachs, Gebläse-Trockner, Glanz-Ausfahrt), drei Programmen, vier Schaum-Looks (inkl. Regenbogen), direkter Stations-Wahl, Tempo-Regler, Extra-Schaum, LED-Lichtshow und drei Hallen-Looks. Besonderes Highlight: jederzeitiger Wechsel zwischen Außenansicht in der Waschhalle und Innenansicht durch die Windschutzscheibe mit Scheibenwischern, Hup-Lenkrad und weichem Innenraum-Klangfilter (WebAudio, ohne Audiodateien)
- Kaboomeow-Spiel: eigenständiges Saugroboter-Spiel im isolierten Vollbild-Rahmen mit 3D-/2D-Umschalter, ohne Internet spielbar (Offline-Cache über Service Worker)
- Privates Offline-Foto- & Video-Album (Bilderrahmen-Symbol oben): ruhige Vollbild- und Raster-Ansicht mit Wischgesten, Video-Wiedergabe, Diashow und Offline-Wiedergabe. Alle Fotos und Videos werden ausschließlich lokal im Browser (`IndexedDB`) auf dem Gerät gespeichert; Eltern fügen sie im geschützten Elternbereich (Tab „Album“) über die normale Medienauswahl hinzu (Fotos werden automatisch auf Bildschirmgröße skaliert)
- Geschützter Elternbereich (Menü-Symbol 2,5 s gedrückt halten + Rechenaufgabe)
- Im Elternbereich: neue YouTube-/Shorts-Links per oEmbed hinzufügen, Lautstärke pro Clip, Ausblenden/Löschen, eigenes Foto- & Video-Album befüllen/verwalten, lokales Spiel-Diagnose-Protokoll (Fehler, Spielstarts, Dauer & Hänger zum Kopieren), JSON-Backup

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
