# Alltag – Markenauftritt

**Slogan:** Kalender, Stundenplan, Hausaufgaben. Alles in einer App.

**Logo „Tagesbogen“:** Der Bogen ist der Tag von früh bis spät, der Punkt steht für „jetzt“. Der kräftige Teil des Bogens ist der Teil des Tages, der schon vorbei ist. Seit Dezember 2026 flach und ohne Farbverlauf.

## Dateien

| Datei | Wofür |
|---|---|
| `alltag-logo.png` | Logo mit Schriftzug, dunkle Schrift – für helle Flächen (Plakat, Folien) |
| `alltag-logo-weiss.png` | Logo mit Schriftzug, weiße Schrift – für dunkle Flächen |
| `alltag-icon.svg`, `alltag-icon-2048.png` | Icon allein, gelbe Kachel (Hauptvariante) – für helle und dunkle Flächen |
| `alltag-icon-tinte.svg`, `alltag-icon-tinte-2048.png` | Icon allein, Kachel in Tinte – für gelbe Flächen; SVG = `public/icon-tinte.svg` |
| `alltag-mail-logo.svg`, `alltag-mail-logo-1024.png` | Absender-Bild in Mail-Apps (randlos, wird rund ausgeschnitten); SVG = `public/bimi.svg` |

SVG lässt sich beliebig groß drucken, PNG reicht bis etwa 17 cm Breite bei 300 dpi.

## Logo neben den Mails (Absender-Bild)

Voraussetzungen erfüllt (Stand 26.11.2026): SPF `-all`, DKIM-Schlüssel `default`, DMARC `p=reject; pct=100`.

- **BIMI (kostenlos, nur Yahoo/AOL):** DNS-Eintrag `default._bimi.alltag-app.de` TXT `v=BIMI1; l=https://alltag-app.de/bimi.svg; a=`. Das SVG ist SVG Tiny PS (`baseProfile="tiny-ps"`, `<title>`, keine Skripte/Bilder/Links). Yahoo zeigt es erst bei genug Mails mit gutem Ruf.
- **Apple Mail (iPhone, iCloud Mail im Web):** Apple Business Connect → Branded Mail. Braucht eine von Apple geprüfte Organisation (D-U-N-S-Nummer oder z. B. Gewerbeschein), Domain-Bestätigung per TXT-Eintrag (14 Tage Zeit), Logo `alltag-mail-logo-1024.png`. Prüfung bis 7 Werktage.
- **Gmail:** nur BIMI mit Zertifikat (CMC ab ca. 650 $/Jahr, VMC mit eingetragener Marke) – vorerst nicht.
- Outlook zeigt keine Absender-Logos.

## Look „Schulheft“ (seit Dezember 2026)

Hefte mit farbigem Umschlag je Fach, weißem Etikett und dunklem Rücken. Hell ist es ein Heft auf Umweltpapier mit Punktraster, dunkel eine Tafel mit Kreidefarben und Sternenfeld. Was ausgewählt ist, ist gelb markiert. Keine Farbverläufe, auch nicht im Logo.

## Farben

| Name | Hell | Dunkel (Tafel) | Wofür |
|---|---|---|---|
| Umschlaggelb | `#FFCB2E` | `#FFCB2E` | Umschlag, Flyer, Markierung (Schrift immer Tinte) |
| Tinte | `#1B2350` | `#F2F5EC` (Kreide) | Text, Heftrücken, Leiste |
| Tintenblau | `#2D3FC4` | `#ADC0FF` | Knöpfe, Links |
| Umweltpapier / Tafel | `#E7EBE6` | `#16302A` | Hintergrund |
| Blatt | `#FFFFFF` | `#1F4037` | Karten, Etikett |
| Korrekturrot | `#CF3128` | `#FF9D8F` | Entfall, Prüfungen |

Fachfarben hell mit weißer Schrift, dunkel mit dunkler Schrift: die Variablen `--blue` bis `--brown` am Ende von `public/app.css` (alle mindestens 4,5:1).

## Schrift

**Figtree** (SIL Open Font License) für alles: 900 für Titel, 800 für Überschriften, 500 für Text. Datei: `public/figtree.woff2`, variabel von 300 bis 900. Die private App bleibt bei der Systemschrift. Auch der Schriftzug in den Logo-Dateien ist Figtree 900.

## Regeln

- Immer „Alltag“ schreiben, nicht ALLTAG oder alltag.
- Rund um das Icon mindestens ein Viertel seiner Breite frei lassen.
- Kleinste Größe: 24 px am Bildschirm, 8 mm im Druck.
- Icon nicht drehen, verzerren oder umfärben.
