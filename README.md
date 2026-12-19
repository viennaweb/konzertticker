# Konzertticker Wien – Progressive Web App

Wien-Termine von Paula Carolina, Grossstadtgeflüster, Die Ärzte, Bilderbuch, Beatsteaks, Cordoba78, Voodoo Jürgens, Der Nino aus Wien und Uche Yara, dazu kleinere Acts mit ähnlichem Sound („Entdeckungen“). Ohne Build-Schritt und ohne Abhängigkeiten, läuft auch offline.

## Aufbau

```
index.html              Seitengerüst, bindet CSS/JS ein, registriert den Service Worker
css/style.css           Gestaltung (Hell/Dunkel über light-dark())
css/fonts.css           Schriften Anton + Work Sans, lokal eingebunden (keine Google-Anfragen)
js/daten.js             DIE DATEN: STAND, G (Termine), N (ohne Termin), E (Entdeckungen)
js/app.js               Logik: Filter, Ticketliste, Zeitleiste, Spotify-Knopf
fonts/                  woff2-Dateien
icons/                  App-Icons (192, 512, maskable, Apple)
manifest.webmanifest    Name, Farben, Icons, Startseite
sw.js                   Service Worker (Offline-Cache)
```

## Termine aktualisieren

Nur `js/daten.js` ersetzen bzw. bearbeiten. Die Felder sind oben in der Datei erklärt; `STAND` ist das Datum, das in der Kopfzeile steht.
Die Seite, `daten.js` und `app.js` holt sich die App immer zuerst aus dem Netz. Neue Termine erscheinen also beim nächsten Öffnen der App (mit Internet).
Bei Änderungen an Gestaltung, Icons oder Schriften in `sw.js` die Konstante `VERSION` hochzählen.

## Lokal starten

```bash
python3 -m http.server 8080
# im Browser: http://localhost:8080
```

## Online stellen (GitHub Pages)

1. Repository öffentlich stellen (GitHub Pages ist im Gratis-Konto nur für öffentliche Repositories verfügbar).
2. Settings → Pages → Source „Deploy from a branch“, Branch `main` / `(root)`.
3. Nach etwa einer Minute erreichbar unter `https://viennaweb.github.io/konzertticker/`.

## Auf Android installieren

1. Die Adresse in **Chrome** öffnen.
2. Im Menü (⋮) **„App installieren“** bzw. „Zum Startbildschirm hinzufügen“ wählen.
3. Die App startet danach vom Startbildschirm im Vollbild und läuft auch offline.

## Gespeicherte Einstellungen

Die Filter-Einstellungen liegen im localStorage des Geräts unter `kt-wien`.
