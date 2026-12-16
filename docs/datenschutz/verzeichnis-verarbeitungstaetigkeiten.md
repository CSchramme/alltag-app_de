# Verzeichnis von Verarbeitungstätigkeiten (Art. 30 DSGVO)

Alltag (alltag-app.de, accounts.alltag-app.de, admin.alltag-app.de) · Stand: Dezember 2026

Internes Dokument. Es wird auf Anfrage der Aufsichtsbehörde vorgelegt (Art. 30 Abs. 4 DSGVO) und bei jeder neuen Funktion, die personenbezogene Daten verarbeitet, ergänzt.

## Verantwortlicher

- Name und Anschrift: {{LEGAL_NAME}}, {{LEGAL_ADDRESS}} (wie im Impressum)
- Kontakt: {{LEGAL_EMAIL}}
- Datenschutzbeauftragter: keiner (nicht erforderlich nach Art. 37 DSGVO, § 38 BDSG)
- Auftragsverarbeiter: Hoster {{LEGAL_HOSTER}} (Server, Mailserver, Protokolle, Sicherungen), Vertrag zur Auftragsverarbeitung abgeschlossen

## Verarbeitungstätigkeiten

Für jede Tätigkeit gilt, soweit nicht anders angegeben: Speicherung auf dem Server des Hosters in Deutschland, kein Drittlandtransfer, Zugriff nur durch den Betreiber.

### 1. Konto und Anmeldung (Konto-Dienst)
- Zweck: Konto anlegen, anmelden, Passwort zurücksetzen, Konto verwalten und löschen
- Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (Nutzungsbedingungen); Bestätigung Alter oder Eltern nach Art. 8 DSGVO
- Daten: Benutzername, E-Mail-Adresse, Passwort-Hash (scrypt), gewählte Schulsoftware, Einladungscode, Registrierungszeit, Zeitpunkte der Bestätigungen (`consents`), Sitzungsversion
- Betroffene: Nutzer (überwiegend Schülerinnen und Schüler, auch unter 16), Eltern
- Empfänger: keine; die App erhält Name, E-Mail, Schulsoftware und Kontostatus
- Löschfrist: mit dem Konto; unbestätigte Konten nach 7 Tagen; Löschnotiz für die App 30 Tage

### 2. Gerätekennung und Sicherheits-Mails
- Zweck: neue Geräte erkennen, Hinweis-Mail bei neuer Anmeldung, Passwort- oder Adressänderung
- Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (Schutz des Kontos)
- Daten: Hash einer zufälligen Gerätekennung, Geräte- und Browserart, erste und letzte Anmeldung (höchstens 20 Geräte)
- Löschfrist: mit dem Konto bzw. ältere Geräte über 20 hinaus

### 3. Eigene Einträge
- Zweck: Termine, Erinnerungen, Notizen, Noten, Geburtstage, Tafelbilder, Lernzeiten, eigener Stundenplan, Einstellungen (Bundesland, Ort, Haltestellen, Ticket)
- Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO
- Betroffene: Nutzer; bei Geburtstagen auch Dritte (nur Name und Datum, vom Nutzer eingetragen)
- Löschfrist: mit dem Konto oder beim Löschen des Eintrags

### 4. Anbindung an die Schulsoftware (eigener Zugang)
- Zweck: Stundenplan, Vertretungen, Hausaufgaben, Prüfungen und Nachrichten anzeigen; Mitteilungen bei Änderungen
- Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO
- Daten: Zugangsdaten (AES-256-GCM verschlüsselt), Sitzungs-Cookies der Schulsoftware (verschlüsselt), abgeholter Stand (Unterricht, Lehrkräfte- und Raumkürzel, Aufgaben, Nachrichten)
- Empfänger: der Anbieter der Schulsoftware (EduPage: aSc, Slowakei; WebUntis: Untis GmbH, Österreich; Schulmanager Online, Deutschland), nur beim Abruf im Auftrag des Nutzers
- Löschfrist: beim Trennen der Verbindung oder mit dem Konto

### 5. Eltern-Zugang der Schule
- Zweck: Eltern sehen Stundenplan, Vertretungen, Hausaufgaben, Prüfungen und Elternnachrichten ihrer Kinder
- Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (Vertrag mit dem Elternteil)
- Daten: Eltern-Zugangsdaten (verschlüsselt), je Kind Name, Kennung in der Schulsoftware und abgeholter Stand
- Betroffene: Eltern, ihre Kinder
- Löschfrist: beim Entfernen des Zugangs oder mit dem Konto

### 6. Familie
- Zweck: Familien-Plan teilen; Eltern sehen Stundenplan, Hausaufgaben (Erinnerungen „Schule“), Prüfungen und Termine der Kinder, nur lesend
- Rechtsgrundlage: Art. 6 Abs. 1 lit. a und b DSGVO (Annahme der Einladung, bei unter 16-Jährigen mit Einwilligung der Eltern, Art. 8 DSGVO); Einladungs-Mail an Dritte: Art. 6 Abs. 1 lit. f DSGVO
- Daten: Rolle (Elternteil/Kind), Beitrittszeit, Einladungen (E-Mail-Adresse, Rolle, Ablauf)
- Löschfrist: Einladungen nach 7 Tagen; Mitgliedschaft beim Austritt, Entfernen oder Löschen des Besitzer-Kontos

### 7. Mitteilungen (Web-Push)
- Zweck: Hinweise zu Vertretungen, Nachrichten, Erinnerungen
- Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO
- Daten: Push-Adresse und Schlüssel des Browsers
- Empfänger: Push-Dienst des Geräts (Apple, Google, Mozilla); Inhalt Ende-zu-Ende verschlüsselt
- Drittland: USA; Angemessenheitsbeschluss EU-US Data Privacy Framework für zertifizierte Anbieter (Art. 45 DSGVO)
- Löschfrist: beim Abschalten, bei ungültiger Push-Adresse oder mit dem Konto

### 8. Wetter, Fahrplan und Ferien
- Zweck: Schulweg und Ferien anzeigen
- Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO
- Daten an Dritte: nur Koordinaten des gewählten Orts, Haltestellen und Uhrzeiten, Bundesland, ohne Name oder Konto; Abruf durch den Server
- Empfänger: Open-Meteo, Bahnland Bayern (EFA), OpenHolidays API

### 9. Kalender-Abo und private Kalender
- Zweck: Termine im eigenen Kalender abonnieren; fremde Kalender in Alltag anzeigen
- Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO
- Daten: geheimer Abo-Schlüssel; verschlüsselter Kalender-Link, zwischengespeicherte Termine (−14 bis +120 Tage)
- Empfänger: Kalender-Anbieter des Nutzers (Abruf bzw. Abo); Drittland möglich, siehe 7
- Löschfrist: beim Entfernen bzw. neuem Schlüssel, mit dem Konto

### 10. Anmelden mit Alltag (OpenID Connect)
- Zweck: Anmeldung bei Apps, die der Betreiber freigegeben hat
- Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO (Zustimmung je App)
- Daten an die App: Benutzername, App-eigene Kennung, E-Mail nur mit Scope „email“
- Löschfrist: Zustimmung bis zum Entfernen unter „Verbundene Apps“

### 11. Beta-Test
- Zweck: Tester auswählen und einladen, Fehler beheben, Abschlussumfrage
- Rechtsgrundlage: Anmeldung Art. 6 Abs. 1 lit. a DSGVO (unter 16 mit Einwilligung der Eltern); Rückmeldungen Art. 6 Abs. 1 lit. b DSGVO; Umfrage anonym
- Daten: Anmeldung (Name, E-Mail, Alter, Land, Schule, Geräte, Zustimmungen), Rückmeldungen (Text, Bildschirmfoto, Benutzername, Tester-ID, Ansicht, Browserkennung), Umfrage ohne Namen
- Löschfrist: nach dem Beta-Test, spätestens nach Jugend forscht 2027

### 12. Update-Mails
- Zweck: nach Updates über Neuigkeiten informieren
- Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO, § 7 Abs. 2 Nr. 2 UWG
- Daten: Wunsch (ja/nein), Zeitpunkt und Fassung der Zustimmung bzw. Abmeldung
- Löschfrist: mit dem Konto; Abmeldung jederzeit (Profil oder Link in jeder Mail)

### 13. Besucherstatistik
- Zweck: einfache Reichweitenmessung ohne Cookies
- Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO
- Daten: Tageszählung aus Hash von IP, Browserkennung und täglich neuem Schlüssel; Geräteart; Zahl aktiver Konten
- Löschfrist: Schlüssel und Hashes am Folgetag, danach nur Zahlen

### 14. Server-Protokolle
- Zweck: sicherer Betrieb, Angriffe erkennen
- Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO
- Daten: IP-Adresse, Zeit, Adresse, Statuscode, Browser
- Empfänger: Hoster (Auftragsverarbeiter)
- Löschfrist: nach {{LEGAL_LOG_DAYS}} Tagen

### 15. Abo-Bestellungen (Testmodus)
- Zweck: Bestell- und Kündigungsablauf testen; bisher nur für Admins, ohne Zahlung
- Daten: Bestellnummer, Konto, Plan, Laufzeit, Preis, Bestätigungen, Kündigung
- Hinweis: vor dem echten Verkauf um Zahlungsanbieter, Rechnungsdaten und Aufbewahrungsfristen (§ 147 AO, § 257 HGB) ergänzen

## Technische und organisatorische Maßnahmen (Art. 32 DSGVO)

- Verschlüsselung: HTTPS mit HSTS; Zugangsdaten zur Schulsoftware, deren Sitzungen und private Kalender-Links mit AES-256-GCM (`DATA_KEY`, Pflicht ab Konten-Betrieb); Passwörter nur als scrypt-Hash mit Salt
- Zugriffsschutz: Sitzungs-Cookies HttpOnly, SameSite=Lax, Secure; Sitzungen enden bei Passwortänderung oder Sperre (Sitzungsversion); Abmelden auf allen Geräten möglich
- Missbrauchsschutz: höchstens 10 Fehlversuche je IP und je Konto in 15 Minuten; Pause beim Registrieren nach 30 falschen Einladungscodes je Stunde; Origin-Prüfung bei ändernden Anfragen; Honeypot im Beta-Formular
- Trennung: Daten je Konto in eigenen Ordnern; Konto-Dienst getrennt von der App, Austausch nur mit geheimem Schlüssel
- Browser-Sicherheit: Content-Security-Policy (keine fremden Skripte oder Schriften), Permissions-Policy, Cross-Origin-Opener-Policy
- Abrufe nach außen: private Kalender nur von öffentlichen Adressen (DNS geprüft), WebUntis nur über *.webuntis.com (Schutz vor SSRF)
- Datensparsamkeit: keine Tracker, keine Werbung, Statistik ohne Cookies; Eltern sehen nur Stundenplan, Hausaufgaben, Prüfungen und Termine
- Verfügbarkeit und Wiederherstellung: Sicherungen beim Hoster; atomares Schreiben der Daten-Dateien
- Organisation: Betreiber sieht Inhalte nur auf ausdrückliche Bitte bei Fehlern; Admin-Verwaltung nur für Admin-Konten über eigene Adresse mit beschränktem CORS
