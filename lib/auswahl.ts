// lib/auswahl.ts — darf überall eingebunden werden (Server und Browser).
//
// SCHALTER: Ist die kostenlose Auswahl für die gemeinsame Reise rechtlich freigegeben?
//
// Seit 20.07.2026 ist sie geparkt (Seite „trust-first“): /join ist eine schlichte Warteliste, die
// Bausteine der Auswahl (JoinForm, CountUp, HowItWorks …) liegen unbenutzt in components/.
// Eine Tür stand trotzdem offen: /join/bestaetigen, der letzte Schritt des alten Wegs. Wer
// angemeldet war und die Adresse aufrief, wurde für das Jahr eingetragen (Tabelle `entries`),
// las „Du bist dabei! Deine Teilnahme für … ist bestätigt“ und bekam die Willkommensmail.
// Kein Link der Seite führt dorthin, aber die Adresse steht in alten Bestätigungsmails, und
// jeder kann sie eintippen. Die Seite bestätigte damit etwas, das zurzeit nicht läuft und
// rechtlich nicht freigegeben ist, und nannte es wörtlich „Ziehung“.
//
// Labi am 31.12.2026 (vor dem Start der Werbung): bis zur Freigabe auf die Warteliste umleiten.
// Solange der Schalter aus ist, leitet app/join/bestaetigen/page.tsx als Erstes nach /join um:
// kein Eintrag, keine Mail. Die Seite selbst bleibt unverändert stehen, sie ist der Weg zurück.
//
// DER WEG ZURÜCK: Schalter auf true, den Test daneben (lib/auswahl.test.ts) mit umstellen und
// vorher die Texte der Seite und der Mail gegenlesen lassen (CLAUDE.md, „Sprachregeln“; die
// Seite sagt heute noch „Ziehung“). Der Rest des Wegs steht in docs/handover-shop-pool.md.
export const AUSWAHL_FREIGEGEBEN = false as boolean;
