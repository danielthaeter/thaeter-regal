# Unser Regal – Fotobücher & Familienplaner 2027

Web-App für iPad (Wand) und iPhone. In diesem Repository liegt **nur Programmcode** – keine Fotos, keine Termine.
Alle Familiendaten liegen im **privaten** Repository `thaeter-regal-daten` und werden nach Eingabe des Zugangs geladen.

## Einrichten auf einem Gerät
1. Seite in Safari öffnen: `https://danielthaeter.github.io/thaeter-regal/`
2. Teilen → **Zum Home-Bildschirm** (startet dann im Vollbild).
3. ⚙️ antippen → GitHub-Benutzer `danielthaeter`, Repository `thaeter-regal-daten`, **Token** eintragen → *Verbindung testen* → *Speichern*.

Token: GitHub → Settings → Developer settings → *Fine-grained tokens* → nur Repository `thaeter-regal-daten`,
Rechte **Contents: Read and write** und **Issues: Read and write**. Der Token bleibt nur im Gerätespeicher (localStorage).

## Termine per Siri (Kurzbefehl)
Der Kurzbefehl legt im Daten-Repository ein *Issue* mit dem Titel `Termin` an. Die App übernimmt es beim nächsten Laden
(spätestens nach 3 Minuten) in `termine.json` und schließt das Issue mit „Übernommen ✓“.

Kurzbefehl „Termin eintragen“ (Kurzbefehle-App):
1. **Nach Eingabe fragen** – „Was?“ (Text) → Variable *Text*
2. **Nach Eingabe fragen** – „Wann?“ (Datum) → **Datum formatieren**: Eigenes Format `dd.MM.yyyy` → Variable *Datum*
3. **Aus Menü auswählen** – Alle / Steffi / Daniel / Julia / Sophia → Variable *Person*
4. *(optional)* **Nach Eingabe fragen** – „Uhrzeit?“ (Uhrzeit) → Format `HH:mm` → Variable *Uhrzeit*
5. **Inhalte von URL abrufen**
   - URL: `https://api.github.com/repos/danielthaeter/thaeter-regal-daten/issues`
   - Methode: **POST**, Header: `Authorization` = `Bearer <Token>`, `Accept` = `application/vnd.github+json`
   - Anfragetext **JSON**: `title` = `Termin`, `body` = `Datum: [Datum]` ⏎ `Person: [Person]` ⏎ `Uhrzeit: [Uhrzeit]` ⏎ `Text: [Text]`
6. **Mitteilung anzeigen** – „Termin ist unterwegs ✓“

Den Kurzbefehl so benennen, wie man ihn zu Siri sagen möchte („Termin eintragen“).
Erkannt werden auch „Mama“ (→ Steffi), „Papa“ (→ Daniel), Datumsangaben wie `04.03.2027`, `2027-03-04` oder `4. März`.
Für Geburtstage zusätzlich eine Zeile `Art: Geburtstag`.

## Aufbau
- `index.html`, `css/`, `js/` – App (Regal, Fotobuch, Planer)
- `js/system.js` – feste Daten 2027: Feiertage & Schulferien Niedersachsen, Abfuhrkalender Holm-Seppensen
- `config.js` – Benutzer/Repository (ohne Token)
- `lib/page-flip.browser.js` – Umblätter-Bibliothek (St.PageFlip, MIT)
