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
- Glockenturm-Spiel (Glockenstube & Fernansicht): drei Bronze-Glocken mit Pendel- und Klöppelphysik (Stimmung a⁰–c¹–e¹), Handläuten an geflochtenen Seilen mit roten Quasten, Motor-Schalter, gestaffeltes Vollgeläut, anklickbare Turmuhr mit Viertel-/Stundenschlag, äußerer Schlaghammer, bewegliche Schallluken (hörbarer Filter), Tageszeiten (Morgen/Mittag/Abendrot/Sternennacht), Turm-Laterne und aus den Schallluken fliegende Vögel. Umschaltbare Außenansicht aus der Ferne mit ganzem Kirchturm und kleinem Kirchenschiff in weiter Landschaft, live hinter den Schallluken mitschwingenden Glocken, synchroner Außen-Turmuhr, drehbarem Wetterhahn, beleuchteten Dorf- und Kirchenfenstern, acht einzeln ein- und ausschaltbaren kombinierbaren Wettern (Wolken, Regen, Gewitter mit Blitz und Donner, Schnee mit Schneehauben, Hagel, Wind/Sturm, Nebel, Regenbogen), direkter Finger-Interaktion (Blitze selbst zünden, Blitzableiter-Treffer, Windböen wischen, Nebel freireiben, Schneelawine vom Dach schütteln, Platzregen/Hagel-Salven, klingender Regenbogen, Sonnenstrahlen und Sternschnuppen) sowie weicher Distanz-Akustik (Luftdämpfung, weiter Hall & prozedurale Wettergeräusche). Realistischer Glockenklang über 11 Bronze-Moden und Stereo-Kirchturmhall (WebAudio, ohne Audiodateien)
- Waschanlagen-Spiel (Selbstbedienungs-Portalwaschanlage): acht vorwärts fahrende, vorgerenderte 3D-Fahrzeuge (u. a. Kleinwagen, Kombi, Geländewagen, Feuerwehrauto mit Blaulicht, Pickup, Retro-Käfer, Kipper, Lieferbus) mit weicher Dachlinie, Normalen-Lack, 2-Ebenen-Rädern, fransiger Rauschmasken-Schmutzebene (max. 15 Hz), 16-Frame-Textilwalze, dichtem 3-Größen-Schaum (max. 8 Blasen), echtem wellenverzerrtem Boden-Spiegelbild, dauerhafter Innenansicht-Scheibe und adaptiver 3-Stufen-Qualität (`js/carwash-art.js`, `js/carwash-fx.js`, `js/carwash.js`, Partikel-Pool max. 180). Direkt über die 8-Fahrzeuge-Klappe wählbar. Kein automatischer Ablauf — jedes Teil wird frei über das 2×6-Schaltpult einzeln ein-/ausgeschaltet und kombiniert: Hochdruck-Wasser, Aktivschaum (Weiß/Rosa/Blau/Regenbogen), Dach- & Seitenbürsten, Felgenbürsten, Unterboden/Wachs und Gebläse-Trockner. Das Waschportal lässt sich direkt mit dem Finger über das Auto ziehen, per Links-/Rechts-Taste halten oder per zuschaltbarem Pendel-Motor fahren; Rolltor und nächstes Fahrzeug sind jederzeit steuerbar. Echtes räumliches Putzen über 10 Zonen, einzelne Flecken und beide Räder — nur dort, wo das Portal drüberfährt, wird geschäumt, gebürstet, gespült und getrocknet. Inklusive Außenansicht und Innenansicht durch die Windschutzscheibe (Scheibenwischer, Hup-Lenkrad, Innenraum-Klangfilter), LED-Lichtshow, drei Hallen-Looks und prozeduralem WebAudio (6 Dauer-Loops, ohne Audiodateien)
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
- Automatische App-Updates: Die installierte PWA prüft im Hintergrund regelmäßig (mit `updateViaCache: 'none'`, bei Rückkehr in die App, beim Online-Gehen und beim Öffnen des Spiele-Menüs) auf neue Versionen und lädt erst leise neu, sobald kein Spiel, Album oder Elternbereich offen ist.
- Da keine Videodateien zwischengespeichert werden, ist zum Abspielen eine Internetverbindung nötig.
