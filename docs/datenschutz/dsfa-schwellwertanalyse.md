# Schwellwertanalyse zur Datenschutz-Folgenabschätzung (Art. 35 DSGVO)

Alltag · Stand: Dezember 2026 · Verantwortlicher: {{LEGAL_NAME}}

Internes Dokument. Prüft, ob die Verarbeitung voraussichtlich ein hohes Risiko für die Betroffenen hat und deshalb eine Datenschutz-Folgenabschätzung (DSFA) nötig ist. Grundlage: Kriterien der Leitlinien WP 248 Rev. 01 (vom Europäischen Datenschutzausschuss übernommen). Zusätzlich vor einer Erweiterung die aktuelle Muss-Liste der deutschen Aufsichtsbehörden (Art. 35 Abs. 4 DSGVO) prüfen.

## Verarbeitung

Alltag holt mit den Zugangsdaten der Nutzer Stundenplan, Vertretungen, Hausaufgaben, Prüfungen und Nachrichten aus der Schulsoftware (EduPage, WebUntis, Schulmanager) und zeigt sie zusammen mit eigenen Einträgen. Eltern können über ihren Eltern-Zugang oder den Familien-Plan Schuldaten ihrer Kinder ansehen. Betrieb in der Beta, Größenordnung: einige Dutzend bis wenige hundert Konten.

## Kriterien

| Kriterium | Erfüllt? | Begründung |
|---|---|---|
| Bewerten oder Einstufen (Scoring, Profile) | nein | keine Bewertung der Personen; Noten trägt der Nutzer nur für sich selbst ein |
| Automatisierte Entscheidung mit Rechtswirkung | nein | keine Entscheidungen über Personen |
| Systematische Überwachung | eingeschränkt | Eltern sehen Schuldaten der Kinder; nur lesend, ohne Notizen, Noten, Nachrichten und Ort, für das Kind sichtbar und beendbar. Kein Ortungs- oder Verhaltens-Tracking |
| Besondere Kategorien (Art. 9) oder sehr persönliche Daten | nein | keine Gesundheits- oder Fehlzeitendaten aus der Schulsoftware; Zugangsdaten sind schutzwürdig, aber verschlüsselt |
| Umfangreiche Verarbeitung | nein | Beta mit kleinem Nutzerkreis |
| Abgleichen oder Zusammenführen von Datensätzen | ja | Schuldaten werden mit eigenen Einträgen der Nutzer zusammengeführt |
| Schutzbedürftige Betroffene | ja | überwiegend Kinder und Jugendliche |
| Neue Technologien | nein | übliche Web-Technik, keine KI-Auswertung |
| Hindert an der Ausübung von Rechten oder Diensten | nein | Nutzung freiwillig, Schulsoftware bleibt direkt nutzbar |

## Ergebnis

Zwei Kriterien sind erfüllt (Zusammenführen, schutzbedürftige Betroffene), die Überwachung nur eingeschränkt. Nach WP 248 spricht das in der Regel für eine DSFA. Wegen der geringen Größe, der Datensparsamkeit und der Maßnahmen unten ist das Risiko derzeit als nicht hoch eingeschätzt. Diese Einschätzung wird so dokumentiert und spätestens in folgenden Fällen durch eine vollständige DSFA ersetzt:

- Start des Verkaufs (Pro, Familie) oder mehr als 1.000 Konten
- neue Funktionen mit KI-Auswertung (zum Beispiel Hausaufgaben-Scanner)
- Abruf weiterer Schuldaten wie Fehlzeiten, Entschuldigungen oder Noten aus der Schulsoftware

## Risiken und Maßnahmen

| Risiko | Maßnahmen |
|---|---|
| Fremde erlangen Zugangsdaten zur Schulsoftware | AES-256-GCM mit eigenem Schlüssel, Speicherung nur nach erfolgreicher Anmeldung, Löschen beim Trennen |
| Übernahme eines Alltag-Kontos | scrypt-Hashes, Fehlversuch-Bremse, Mail bei neuem Gerät, Sitzungen enden bei Passwortänderung |
| Eltern sehen mehr als nötig | nur Stundenplan, Hausaufgaben, Prüfungen, Termine; Hinweis in Einladung und Profil; Austritt jederzeit |
| Fehlende Einwilligung bei unter 16-Jährigen | Bestätigung beim Registrieren und im Beta-Formular, Zeitpunkt gespeichert |
| Weitergabe an Dritte | keine Tracker, Server-Abrufe ohne Namen, Push-Inhalte verschlüsselt |
| Datenverlust | Sicherungen beim Hoster, atomares Schreiben |

Nächste Prüfung: bei jedem der oben genannten Auslöser, spätestens im Juni 2027.
