/* Feste Systemdaten – nicht bearbeitbar. Feiertage werden für jedes Jahr berechnet (kalender.js), Ferien 2026–2028 hier, Abfuhr nur 2027.
   Feiertage Niedersachsen 2027, Schulferien Niedersachsen (Quelle: Nds. Kultusministerium, Ferienübersicht 2024/25–2029/30),
   Abfuhrkalender 2027 Buchholz, Abfuhrbezirk "Holm-Seppensen". */
window.SYSTEM = {
  jahr: 2027,
  feiertage: {
    "2027-01-01": "Neujahr",
    "2027-03-26": "Karfreitag",
    "2027-03-28": "Ostersonntag",
    "2027-03-29": "Ostermontag",
    "2027-05-01": "Maifeiertag",
    "2027-05-06": "Himmelfahrt",
    "2027-05-16": "Pfingstsonntag",
    "2027-05-17": "Pfingstmontag",
    "2027-10-03": "Tag der Deutschen Einheit",
    "2027-10-31": "Reformationstag",
    "2027-12-25": "1. Weihnachtstag",
    "2027-12-26": "2. Weihnachtstag"
  },
  ferien: [
    ["2026-02-02", "2026-02-03", "Halbjahresferien"],
    ["2026-03-23", "2026-04-07", "Osterferien"],
    ["2026-05-15", "2026-05-15", "Tag nach Himmelfahrt"],
    ["2026-05-26", "2026-05-26", "Pfingstferien"],
    ["2026-07-02", "2026-08-12", "Sommerferien"],
    ["2026-10-12", "2026-10-24", "Herbstferien"],
    ["2026-12-23", "2027-01-09", "Weihnachtsferien"],
    ["2027-02-01", "2027-02-02", "Halbjahresferien"],
    ["2027-03-22", "2027-04-03", "Osterferien"],
    ["2027-05-07", "2027-05-07", "Tag nach Himmelfahrt"],
    ["2027-05-18", "2027-05-18", "Pfingstferien"],
    ["2027-07-08", "2027-08-18", "Sommerferien"],
    ["2027-10-16", "2027-10-30", "Herbstferien"],
    ["2027-12-23", "2028-01-08", "Weihnachtsferien"],
    ["2028-01-31", "2028-02-01", "Halbjahresferien"],
    ["2028-04-10", "2028-04-22", "Osterferien"],
    ["2028-05-26", "2028-05-26", "Tag nach Himmelfahrt"],
    ["2028-06-06", "2028-06-06", "Pfingstferien"],
    ["2028-07-20", "2028-08-30", "Sommerferien"],
    ["2028-10-02", "2028-10-02", "Tag nach dem 3. Oktober"],
    ["2028-10-23", "2028-11-04", "Herbstferien"],
    ["2028-12-27", "2029-01-06", "Weihnachtsferien"]
  ],
  /* B Biotonne · G Grünabfall · W Gelbe Tonne · A Altpapier · H Hausmüll; * = Feiertagsverschiebung */
  abfall: {
    "2027-01-11": "WH", "2027-01-13": "B", "2027-01-18": "GA", "2027-01-25": "H", "2027-01-27": "B",
    "2027-02-08": "WH", "2027-02-10": "B", "2027-02-15": "GA", "2027-02-22": "H", "2027-02-24": "B",
    "2027-03-08": "WH", "2027-03-10": "B", "2027-03-15": "GA", "2027-03-20": "H*", "2027-03-23": "B*",
    "2027-04-05": "WH", "2027-04-07": "B", "2027-04-12": "GA", "2027-04-19": "H", "2027-04-21": "B",
    "2027-05-03": "WH", "2027-05-05": "B", "2027-05-10": "GA", "2027-05-18": "H*", "2027-05-20": "B*", "2027-05-31": "WH",
    "2027-06-02": "B", "2027-06-07": "GA", "2027-06-14": "H", "2027-06-16": "B", "2027-06-28": "WH", "2027-06-30": "B",
    "2027-07-05": "GA", "2027-07-12": "H", "2027-07-14": "B", "2027-07-26": "WH", "2027-07-28": "B",
    "2027-08-02": "GA", "2027-08-09": "H", "2027-08-11": "B", "2027-08-23": "WH", "2027-08-25": "B", "2027-08-30": "GA",
    "2027-09-06": "H", "2027-09-08": "B", "2027-09-20": "WH", "2027-09-22": "B", "2027-09-27": "GA",
    "2027-10-04": "H", "2027-10-06": "B", "2027-10-18": "WH", "2027-10-20": "B", "2027-10-25": "GA",
    "2027-11-01": "H", "2027-11-03": "B", "2027-11-15": "WH", "2027-11-17": "B", "2027-11-22": "GA", "2027-11-29": "H",
    "2027-12-01": "B", "2027-12-13": "WH", "2027-12-15": "B", "2027-12-20": "GA", "2027-12-27": "H", "2027-12-29": "B"
  },
  tonnen: {
    B: { e: "🟤", n: "Biotonne" },
    G: { e: "🟢", n: "Grünabfall" },
    W: { e: "🟡", n: "Gelbe Tonne" },
    A: { e: "🔵", n: "Altpapier" },
    H: { e: "⚫", n: "Hausmüll" }
  }
};
