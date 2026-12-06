# Entwurf: Datenschutzerklärung onefam.ch — der Shop läuft jetzt hier

> **ÜBERHOLT am 06.12.2026.** Die Erklärung ist fertig geschrieben und in `messages/legal/{de,en,fr,es}.json`
> eingebaut — ohne die Marken [PRÜFEN], mit belegten Tatsachen, mit Druckstoff statt Shirt-King und mit den
> Rechtsgrundlagen nach DSGVO. Massgeblich sind die Textdateien und `docs/stand.md`, nicht dieser Entwurf.

**Stand: 05.12.2026. ENTWURF — nichts davon ist live.** Geschrieben auf Labis Auftrag
(„schreib den Entwurf für die Datenschutzerklärung“). Eingespielt wird erst nach Labis Ja;
die Punkte unter „Vor dem Einspielen zu klären“ gehören vorher zum Anwalt.

Stellen mit **[PRÜFEN: …]** sind Tatsachen, die ich aus Code und Unterlagen nicht sicher
belegen kann. Sie dürfen so nicht veröffentlicht werden.

---

## Warum

Die Erklärung auf onefam.ch (Stand „Oktober 2026“) stimmt seit dem Umzug des Shops am
22.11.2026 an zwei Stellen nicht mehr:

| Ziffer | Heute steht dort | Tatsächlich (gemessen 05.12.2026, ausgeloggt) |
|---|---|---|
| 2 Geltungsbereich | Der Shop laufe getrennt auf shop.onefam.ch; für Bestellungen gälten „ausschliesslich die dortigen Bestimmungen“. | Produktseiten, Warenkorb und Kasse stehen auf onefam.ch. shop.onefam.ch arbeitet nur noch im Hintergrund. |
| 5 Cookies | „Meldest du dich nicht an, werden keine Cookies gesetzt.“ | Gesetzt werden `NEXT_LOCALE`, `of_ip`, `of_geo`, `of_warenkorb`, `of_bestellt`; dazu `of_korb_anzahl` im lokalen Speicher. |

Dazu fehlt, was auf onefam.ch neu geschieht: Währung nach Gerät, Warenkorb, Bestellung,
Zahlung, Herstellung, die Funktion „Vertrag widerrufen“ und die Länder-Warteliste.

## Was der Entwurf ändert

- **Einleitung** — ein Halbsatz: auch bei einer Bestellung.
- **Ziffer 2 Geltungsbereich** — neu gefasst.
- **Ziffer 4 Server-Logfiles und Hosting** — ein Absatz dazu (Land aus der IP-Adresse), Verweis „Ziffer 10“ → „Ziffer 11“.
- **Ziffer 5 Cookies** — zweiter Absatz ersetzt durch die tatsächliche Liste.
- **Ziffer 6 Online-Shop** — **neu**. Alle folgenden Ziffern rücken um eins (bisher 6–15 → 7–16).
- **Ziffer 7 Warteliste** — zwei Absätze dazu (Länder-Warteliste des Shops).
- **Ziffer 11 Datenübermittlung ins Ausland** — ein Satz dazu (Herstellung in Deutschland).
- **Stand** — „Dezember 2026“.

Alles Übrige bleibt wörtlich, wie es ist.

## Vor dem Einspielen zu klären

**Für den Anwalt (ich entscheide das nicht):**

1. **Eine Erklärung oder zwei?** Die Kasse auf onefam.ch verlinkt heute die Datenschutzerklärung
   des **Shops** (`shop.onefam.ch/…/privacy-policy`). Das ist eine allgemeine englische Vorlage,
   auch unter `/de/`. Sie nennt Dinge, die OneFam nicht tut: Werbung auf Grundlage des
   Warenkorbs, Weitergabe an „marketing partners“, Kundenkonten mit Passwort, Wunschlisten,
   Bewertungen. Dieser Entwurf macht die Erklärung auf onefam.ch für den Shop vollständig.
   Mein Vorschlag: Danach verweist die Kasse auf `onefam.ch/datenschutz`, die Vorlage entfällt.
2. **DSGVO.** Die Erklärung richtet sich nur nach dem Schweizer DSG. Geliefert wird in 17
   EU-Staaten, mit Widerrufsrecht. Zu prüfen: Rechtsgrundlagen je Bearbeitung (Art. 6),
   Speicherdauern, Beschwerderecht bei einer EU-Behörde, Vertreter in der EU (Art. 27).
   **Nicht entworfen.**
3. **Cookies in der EU.** Ob `of_ip` und `of_geo` (Währung) dort als „unbedingt erforderlich“
   gelten und ohne Einwilligung gesetzt werden dürfen.
4. **Aufbewahrung.** Zehn Jahre nach Art. 958f OR — und was nach der Registrierung in
   Deutschland zusätzlich gilt.

**Für Labi (Tatsachen, die nur du kennst):**

5. **Shirt-King:** genaue Firma und Adresse; welche Angaben PodOS/Shirt-King und der
   Paketdienst wirklich erhalten (auch E-Mail-Adresse und Telefonnummer?).
6. **zahls.ch:** Betreiberin und Adresse (ich vermute Payrexx AG, Thun — nicht belegt);
   welche Angaben an die Zahlseite gehen.
7. **Hosting des Shops:** Infomaniak, Schweiz? In den Unterlagen steht nur die Rechnung.
8. **IP-Adresse an der Bestellung:** WooCommerce speichert sie üblicherweise mit. Nicht
   nachgesehen — das hiesse, eine echte Kundenbestellung zu öffnen.
9. **Mail-Protokoll im Shop (FluentSMTP):** am 17.10.2026 hielt es Kopien 14 Tage lang. Ist
   es inzwischen aus? Sonst gehört es in Ziffer 6.
10. **Auftragsverarbeitungsverträge** fehlen laut Stand vom 20.11.2026 noch für zahls.ch,
    PodOS/Shirt-King und Vercel. Der Text nennt diese Empfänger; die Verträge ersetzt er nicht.

---

## Deutsch

**Stand:** Dezember 2026

**Einleitung** (ein Halbsatz neu)

> Der Schutz deiner Daten ist uns wichtig. Diese Erklärung informiert dich darüber, welche
> Personendaten wir beim Besuch dieser Website **und bei einer Bestellung in unserem Shop**
> bearbeiten und welche Rechte dir zustehen. Sie richtet sich nach dem revidierten Schweizer
> Datenschutzgesetz (DSG).

### 2 Geltungsbereich (ersetzt)

> Diese Erklärung gilt für diese Website (onefam.ch) – auch für den Online-Shop, den du hier
> siehst: Produktseiten, Warenkorb, Kasse und die Funktion «Vertrag widerrufen». Bestellungen
> verwaltet im Hintergrund unser Shop-System unter shop.onefam.ch. Was dabei mit deinen Daten
> geschieht, steht in Ziffer 6.

### 4 Server-Logfiles und Hosting (ein Absatz neu, vor dem Absatz zum Hosting-Provider)

> Aus der IP-Adresse ermittelt der Hosting-Provider ausserdem das Land, aus dem der Aufruf
> kommt. Dieses Land verwenden wir, um die Sprache der Seite, die Währung und das vorgewählte
> Lieferland passend einzustellen (Ziffern 5 und 6). Einen genaueren Standort ermitteln wir
> nicht.

Im letzten Absatz: „(siehe Ziffer 10)“ → „(siehe Ziffer 11)“.

### 5 Cookies und Tracking (erster Absatz bleibt, zweiter ersetzt)

> Verwendet werden ausschliesslich <b>technisch notwendige Cookies</b> und Einträge im lokalen
> Speicher deines Browsers. Sie dienen nicht dazu, dein Verhalten auszuwerten, und werden nicht
> für Werbung genutzt:

> - <b>NEXT_LOCALE</b> – die Sprache, in der du die Seite siehst. Wählst du die Sprache selbst,
>   bleibt die Wahl ein Jahr gespeichert.
> - <b>of_ip</b> und <b>of_geo</b> – ob dein Gerät der Schweiz oder Liechtenstein zugeordnet
>   wird (Wert «ch») oder nicht (Wert «x»). Daraus ergibt sich, ob du Preise in CHF oder in EUR
>   siehst. Laufzeit: ein Jahr.
> - <b>of_warenkorb</b> – ein Schlüssel, über den das Shop-System deinen Warenkorb
>   wiederfindet. Gesetzt, sobald du den Warenkorb öffnest oder etwas hineinlegst. Laufzeit:
>   48 Stunden.
> - <b>of_bestellt</b> – merkt für höchstens zwei Stunden, dass du gerade bestellt hast, damit
>   der Warenkorb nach der Zahlung geleert wird.
> - <b>Sitzungs-Cookies der Anmeldung</b> – nur wenn du dich im Mitgliederbereich anmeldest.
>   Ohne sie funktioniert die Anmeldung nicht.
> - <b>of_korb_anzahl</b> (lokaler Speicher, kein Cookie) – die Zahl der Teile in deinem
>   Warenkorb, für die Anzeige in der Kopfzeile.

> Auf der Zahlseite unseres Zahlungsdienstleisters (Ziffer 6) gelten dessen eigene Cookies und
> Datenschutzbestimmungen. Sollten wir künftig Cookies einsetzen, die nicht technisch notwendig
> sind, passen wir diese Erklärung an und holen – soweit erforderlich – vorher deine
> Einwilligung ein.

### 6 Online-Shop: Warenkorb, Bestellung und Zahlung (neu)

> Den Shop siehst du auf onefam.ch. Warenkorb und Bestellungen verwaltet im Hintergrund unser
> Shop-System (WooCommerce) unter shop.onefam.ch; es läuft bei **[PRÜFEN: Infomaniak Network SA,
> Genf]** in der Schweiz. Einen Teil der Produktbilder lädt dein Browser direkt von dort – dabei
> wird, wie bei jedem Abruf im Internet, deine IP-Adresse übertragen.

> <b>Währung und Lieferland.</b> Damit du Preise in der richtigen Währung siehst, werten wir
> drei Angaben aus: die Zeitzone deines Geräts, das Land deiner IP-Adresse und die Sprache
> deines Browsers. Zeigt eine davon auf die Schweiz oder Liechtenstein, siehst du CHF, sonst
> EUR. Nach dem Land und der Browsersprache richtet sich auch das Lieferland, das im Warenkorb
> vorgewählt ist; du kannst es jederzeit ändern. Gespeichert wird nur das Ergebnis (Ziffer 5).

> <b>Warenkorb.</b> Legst du etwas in den Warenkorb, speichert das Shop-System den Inhalt.
> Dafür geben wir bei jeder Warenkorb-Anfrage deine IP-Adresse, die Sprache deines Browsers und
> die Währung an das Shop-System weiter. Bestellst du nicht, löscht das Shop-System den
> Warenkorb nach 48 Stunden.

> <b>Bestellung.</b> Für eine Bestellung bearbeiten wir:

> - Vor- und Nachname
> - Liefer- und Rechnungsadresse
> - E-Mail-Adresse und – freiwillig – Telefonnummer
> - die bestellten Artikel, Betrag, Währung und Zeitpunkt der Bestellung
> - **[PRÜFEN: die IP-Adresse, von der aus bestellt wurde]**

> Wir brauchen diese Angaben, um den Vertrag mit dir zu schliessen und zu erfüllen:
> Herstellung, Versand, Rechnung, Rückfragen und Rückabwicklung. Ein Kundenkonto ist dafür
> nicht nötig.

> <b>Wer deine Daten dafür erhält:</b>

> - <b>Zahlung:</b> Zum Bezahlen leiten wir dich auf die Zahlseite von zahls.ch weiter
>   **[PRÜFEN: Betreiberin und Adresse]**. Dorthin gehen Bestellnummer und Betrag **[PRÜFEN:
>   sowie Name und E-Mail-Adresse]**. Deine Zahlungsdaten gibst du dort ein; wir sehen und
>   speichern sie nicht. Wir erfahren nur, ob die Zahlung eingegangen ist.
> - <b>Herstellung und Versand:</b> Deine Ware wird auf Bestellung in Deutschland hergestellt
>   und von dort verschickt. Unser Produktionspartner **[PRÜFEN: Firma und Adresse]** erhält
>   dafür deinen Namen, die Lieferadresse und die bestellten Artikel **[PRÜFEN: E-Mail-Adresse,
>   Telefonnummer]** und gibt die für die Zustellung nötigen Angaben an das Versandunternehmen
>   weiter.
> - <b>E-Mails zur Bestellung:</b> Bestellbestätigung und Versandmeldung verschickt das
>   Shop-System **[PRÜFEN: über den Mailserver von Infomaniak, Schweiz]**.

> <b>Auf onefam.ch selbst</b> speichern wir zu einer bezahlten Bestellung die Bestellnummer,
> deine E-Mail-Adresse, Betrag, Währung und Status (bei Supabase, Region Zürich). Wir brauchen
> das für unsere interne Abrechnung und um dich als Käuferin oder Käufer im Mitgliederbereich
> wiederzuerkennen (Ziffer 8).

> <b>Vertrag widerrufen.</b> Nutzt du auf onefam.ch die Funktion «Vertrag widerrufen»,
> bearbeiten wir deinen Namen, die Bestellnummer, deine E-Mail-Adresse und deine Angaben zu den
> betroffenen Artikeln. Die Erklärung wird im Shop-System bei der Bestellung vermerkt, und du
> erhältst sofort eine Bestätigung per E-Mail. Zum Schutz vor Missbrauch wird deine IP-Adresse
> dabei eine Stunde lang als Prüfwert vorgehalten.

> <b>Aufbewahrung.</b> Bestell- und Rechnungsdaten bewahren wir so lange auf, wie es das Gesetz
> verlangt **[PRÜFEN: in der Schweiz zehn Jahre (Art. 958f OR)]**.

### 7 Warteliste (bisher 6 — zwei Absätze neu, am Ende)

> <b>Länder-Warteliste im Shop.</b> Auf der Länderübersicht des Shops kannst du dich für ein
> Land eintragen, das es noch nicht gibt. Dafür bearbeiten wir deine E-Mail-Adresse, das
> gewählte Land, die Sprache der Seite sowie die Zeitpunkte von Eintragung und Bestätigung.
> Zweck ist allein, dich über dieses Land zu informieren – ob und wann es eine Kollektion dafür
> gibt – und zu sehen, welches Land wie oft gewünscht wird. Grundlage ist deine Einwilligung.

> Auch hier stehst du erst auf der Liste, wenn du den Link in unserer E-Mail bestätigst. Der
> Link gilt 30 Tage; unbestätigte Eintragungen löschen wir danach. Bestätigte Eintragungen
> bleiben gespeichert, bis du dich abmeldest oder wir die Liste für dieses Land nicht mehr
> brauchen. Um Masseneintragungen zu verhindern, speichern wir deine IP-Adresse eine Stunde
> lang als Prüfwert. Diese Liste liegt in der Datenbank des Shop-Systems (Ziffer 6); abmelden
> kannst du dich über den Link in jeder E-Mail oder formlos an info@onefam.ch.

### 11 Datenübermittlung ins Ausland (bisher 10 — ein Satz neu)

> Im Rahmen des Hostings sowie bei der Nutzung von Messenger- und Social-Media-Diensten können
> Daten ins Ausland – auch in die USA – übermittelt werden. **Für Herstellung und Versand gehen
> die dafür nötigen Bestelldaten an unseren Produktionspartner in Deutschland (Ziffer 6).** Eine
> Übermittlung erfolgt nur, wenn ein angemessenes Datenschutzniveau gewährleistet ist oder
> geeignete Garantien (z. B. Standardvertragsklauseln) bestehen, wie es das DSG verlangt.

---

## English

**Last updated:** December 2026

**Introduction** (one clause added)

> Protecting your data matters to us. This policy tells you which personal data we process when
> you visit this website **and when you order from our shop**, and which rights you have. It
> follows the revised Swiss Federal Act on Data Protection (FADP).

### 2 Scope (replaced)

> This policy applies to this website (onefam.ch) – including the online shop you see here:
> product pages, cart, checkout and the "Withdraw from contract" function. Orders are handled in
> the background by our shop system at shop.onefam.ch. What happens to your data there is
> described in section 6.

### 4 Server log files and hosting (one new paragraph, before the paragraph naming the hosting provider)

> From the IP address the hosting provider also determines the country the request comes from.
> We use this country to set the language of the site, the currency and the preselected
> delivery country (sections 5 and 6). We do not determine a more precise location.

In the last paragraph: "(see section 10)" → "(see section 11)".

### 5 Cookies and tracking (first paragraph stays, second replaced)

> We use <b>strictly necessary cookies</b> and entries in your browser's local storage only.
> They are not used to analyse your behaviour or for advertising:

> - <b>NEXT_LOCALE</b> – the language in which you see the site. If you choose the language
>   yourself, your choice is kept for one year.
> - <b>of_ip</b> and <b>of_geo</b> – whether your device is assigned to Switzerland or
>   Liechtenstein (value "ch") or not (value "x"). This decides whether you see prices in CHF or
>   in EUR. Lifetime: one year.
> - <b>of_warenkorb</b> – a key that lets the shop system find your cart again. Set as soon as
>   you open the cart or add something to it. Lifetime: 48 hours.
> - <b>of_bestellt</b> – remembers for no more than two hours that you have just placed an
>   order, so that the cart is emptied after payment.
> - <b>Session cookies for signing in</b> – only if you sign in to the member area. Without them
>   signing in does not work.
> - <b>of_korb_anzahl</b> (local storage, not a cookie) – the number of items in your cart, for
>   the display in the header.

> On the payment page of our payment service provider (section 6), that provider's own cookies
> and privacy terms apply. Should we use cookies in future that are not strictly necessary, we
> will adjust this policy and – where required – obtain your consent beforehand.

### 6 Online shop: cart, order and payment (new)

> You see the shop on onefam.ch. Cart and orders are managed in the background by our shop
> system (WooCommerce) at shop.onefam.ch; it runs at **[CHECK: Infomaniak Network SA, Geneva]**
> in Switzerland. Your browser loads some of the product images directly from there – as with
> any request on the internet, your IP address is transmitted in the process.

> <b>Currency and delivery country.</b> To show you prices in the right currency we look at
> three things: your device's time zone, the country of your IP address and your browser
> language. If one of them points to Switzerland or Liechtenstein you see CHF, otherwise EUR.
> The country and the browser language also determine the delivery country preselected in the
> cart; you can change it at any time. Only the result is stored (section 5).

> <b>Cart.</b> When you add something to the cart, the shop system stores its contents. For
> this we pass your IP address, your browser language and the currency to the shop system with
> every cart request. If you do not order, the shop system deletes the cart after 48 hours.

> <b>Order.</b> For an order we process:

> - first and last name
> - delivery and billing address
> - email address and – optionally – phone number
> - the items ordered, amount, currency and time of the order
> - **[CHECK: the IP address the order was placed from]**

> We need this information to conclude and perform the contract with you: production, shipping,
> invoice, queries and reversal. You do not need a customer account for this.

> <b>Who receives your data for this:</b>

> - <b>Payment:</b> To pay, we forward you to the payment page of zahls.ch **[CHECK: operator
>   and address]**. The order number and amount are sent there **[CHECK: as well as name and
>   email address]**. You enter your payment details there; we neither see nor store them. We
>   only learn whether the payment has been received.
> - <b>Production and shipping:</b> Your item is made to order in Germany and shipped from
>   there. Our production partner **[CHECK: company and address]** receives your name, the
>   delivery address and the items ordered **[CHECK: email address, phone number]** and passes
>   the details needed for delivery on to the carrier.
> - <b>Emails about your order:</b> Order confirmation and shipping notice are sent by the shop
>   system **[CHECK: via the mail server of Infomaniak, Switzerland]**.

> <b>On onefam.ch itself</b> we store, for a paid order, the order number, your email address,
> amount, currency and status (at Supabase, Zurich region). We need this for our internal
> accounting and to recognise you as a buyer in the member area (section 8).

> <b>Withdraw from contract.</b> If you use the "Withdraw from contract" function on onefam.ch,
> we process your name, the order number, your email address and what you tell us about the
> items concerned. The declaration is noted on the order in the shop system, and you receive a
> confirmation by email straight away. To prevent abuse, your IP address is kept for one hour
> as a hash value in the process.

> <b>Retention.</b> We keep order and invoice data for as long as the law requires **[CHECK: in
> Switzerland ten years (Art. 958f CO)]**.

### 7 Waiting list (previously 6 — two new paragraphs at the end)

> <b>Country waiting list in the shop.</b> On the shop's country overview you can sign up for a
> country that is not available yet. For this we process your email address, the country you
> chose, the language of the page and the times of sign-up and confirmation. The sole purpose
> is to keep you informed about this country – whether and when a collection for it arrives –
> and to see which country is asked for how often. The basis is your consent.

> Here too you are only on the list once you confirm the link in our email. The link is valid
> for 30 days; we delete unconfirmed sign-ups after that. Confirmed sign-ups stay stored until
> you unsubscribe or we no longer need the list for that country. To prevent mass sign-ups we
> store your IP address for one hour as a hash value. This list is kept in the database of the
> shop system (section 6); you can unsubscribe through the link in every email or informally
> at info@onefam.ch.

### 11 Transfer of data abroad (previously 10 — one new sentence)

> In the course of hosting and when using messenger and social media services, data may be
> transferred abroad – including to the USA. **For production and shipping, the order data
> needed for this goes to our production partner in Germany (section 6).** *(The last sentence
> of the paragraph stays as it is.)*

---

## Français

**État :** Décembre 2026

**Introduction** (une proposition ajoutée)

> La protection de tes données nous tient à cœur. Cette déclaration t'informe des données
> personnelles que nous traitons lorsque tu visites ce site **et lorsque tu commandes dans
> notre boutique**, ainsi que des droits dont tu disposes. Elle suit la loi fédérale suisse
> révisée sur la protection des données (LPD).

### 2 Champ d'application (remplacé)

> Cette déclaration s'applique à ce site (onefam.ch) – y compris à la boutique en ligne que tu
> vois ici : pages produits, panier, caisse et la fonction « Renoncer au contrat ». Les
> commandes sont gérées en arrière-plan par notre système de boutique sur shop.onefam.ch. Ce
> qu'il advient de tes données à cette occasion est décrit au point 6.

### 4 Fichiers journaux du serveur et hébergement (un nouveau paragraphe, avant celui qui nomme l'hébergeur)

> À partir de l'adresse IP, l'hébergeur détermine en outre le pays d'où provient la requête.
> Nous utilisons ce pays pour régler la langue du site, la devise et le pays de livraison
> présélectionné (points 5 et 6). Nous ne déterminons pas de localisation plus précise.

Dans le dernier paragraphe : « (voir point 10) » → « (voir point 11) ».

### 5 Cookies et suivi (le premier paragraphe reste, le second est remplacé)

> Nous utilisons uniquement des <b>cookies techniquement nécessaires</b> et des entrées dans le
> stockage local de ton navigateur. Ils ne servent ni à analyser ton comportement ni à la
> publicité :

> - <b>NEXT_LOCALE</b> – la langue dans laquelle tu vois le site. Si tu choisis toi-même la
>   langue, ton choix est conservé un an.
> - <b>of_ip</b> et <b>of_geo</b> – indiquent si ton appareil est rattaché à la Suisse ou au
>   Liechtenstein (valeur « ch ») ou non (valeur « x »). Il en découle si tu vois les prix en
>   CHF ou en EUR. Durée : un an.
> - <b>of_warenkorb</b> – une clé qui permet au système de boutique de retrouver ton panier.
>   Déposé dès que tu ouvres le panier ou que tu y ajoutes un article. Durée : 48 heures.
> - <b>of_bestellt</b> – retient pendant deux heures au plus que tu viens de passer commande,
>   afin que le panier soit vidé après le paiement.
> - <b>Cookies de session de la connexion</b> – uniquement si tu te connectes à l'espace
>   membre. Sans eux, la connexion ne fonctionne pas.
> - <b>of_korb_anzahl</b> (stockage local, pas un cookie) – le nombre d'articles dans ton
>   panier, pour l'affichage dans l'en-tête.

> Sur la page de paiement de notre prestataire de paiement (point 6) s'appliquent ses propres
> cookies et règles de confidentialité. Si nous devions utiliser à l'avenir des cookies qui ne
> sont pas techniquement nécessaires, nous adapterons cette déclaration et – si nécessaire –
> recueillerons ton consentement au préalable.

### 6 Boutique en ligne : panier, commande et paiement (nouveau)

> Tu vois la boutique sur onefam.ch. Le panier et les commandes sont gérés en arrière-plan par
> notre système de boutique (WooCommerce) sur shop.onefam.ch ; il est hébergé chez **[À
> VÉRIFIER : Infomaniak Network SA, Genève]** en Suisse. Ton navigateur charge une partie des
> images de produits directement depuis ce système – comme pour toute requête sur Internet, ton
> adresse IP est alors transmise.

> <b>Devise et pays de livraison.</b> Pour t'afficher les prix dans la bonne devise, nous
> évaluons trois indications : le fuseau horaire de ton appareil, le pays de ton adresse IP et
> la langue de ton navigateur. Si l'une d'elles renvoie à la Suisse ou au Liechtenstein, tu
> vois des CHF, sinon des EUR. Le pays et la langue du navigateur déterminent aussi le pays de
> livraison présélectionné dans le panier ; tu peux le modifier à tout moment. Seul le résultat
> est enregistré (point 5).

> <b>Panier.</b> Lorsque tu ajoutes un article au panier, le système de boutique en enregistre
> le contenu. Pour cela, nous transmettons au système de boutique, à chaque requête du panier,
> ton adresse IP, la langue de ton navigateur et la devise. Si tu ne commandes pas, le système
> de boutique supprime le panier après 48 heures.

> <b>Commande.</b> Pour une commande, nous traitons :

> - prénom et nom
> - adresse de livraison et de facturation
> - adresse e-mail et – facultatif – numéro de téléphone
> - les articles commandés, le montant, la devise et la date de la commande
> - **[À VÉRIFIER : l'adresse IP depuis laquelle la commande a été passée]**

> Nous avons besoin de ces indications pour conclure et exécuter le contrat avec toi :
> fabrication, expédition, facture, questions et annulation. Un compte client n'est pas
> nécessaire.

> <b>Qui reçoit tes données à cette fin :</b>

> - <b>Paiement :</b> pour payer, nous te redirigeons vers la page de paiement de zahls.ch
>   **[À VÉRIFIER : exploitant et adresse]**. Le numéro de commande et le montant y sont
>   transmis **[À VÉRIFIER : ainsi que le nom et l'adresse e-mail]**. Tu y saisis tes données de
>   paiement ; nous ne les voyons pas et ne les enregistrons pas. Nous apprenons seulement si
>   le paiement a été reçu.
> - <b>Fabrication et expédition :</b> ton article est fabriqué sur commande en Allemagne et
>   expédié depuis là. Notre partenaire de production **[À VÉRIFIER : société et adresse]**
>   reçoit pour cela ton nom, l'adresse de livraison et les articles commandés **[À VÉRIFIER :
>   adresse e-mail, numéro de téléphone]** et transmet au transporteur les indications
>   nécessaires à la livraison.
> - <b>E-mails relatifs à la commande :</b> la confirmation de commande et l'avis d'expédition
>   sont envoyés par le système de boutique **[À VÉRIFIER : via le serveur de messagerie
>   d'Infomaniak, Suisse]**.

> <b>Sur onefam.ch même</b>, nous enregistrons pour une commande payée le numéro de commande,
> ton adresse e-mail, le montant, la devise et le statut (chez Supabase, région de Zurich).
> Nous en avons besoin pour notre comptabilité interne et pour te reconnaître comme acheteuse
> ou acheteur dans l'espace membre (point 8).

> <b>Renoncer au contrat.</b> Si tu utilises sur onefam.ch la fonction « Renoncer au contrat »,
> nous traitons ton nom, le numéro de commande, ton adresse e-mail et tes indications sur les
> articles concernés. La déclaration est notée sur la commande dans le système de boutique, et
> tu reçois aussitôt une confirmation par e-mail. Pour prévenir les abus, ton adresse IP est
> alors conservée pendant une heure sous forme de valeur de hachage.

> <b>Conservation.</b> Nous conservons les données de commande et de facturation aussi
> longtemps que la loi l'exige **[À VÉRIFIER : en Suisse dix ans (art. 958f CO)]**.

### 7 Liste d'attente (auparavant 6 — deux nouveaux paragraphes à la fin)

> <b>Liste d'attente par pays dans la boutique.</b> Sur la vue d'ensemble des pays de la
> boutique, tu peux t'inscrire pour un pays qui n'est pas encore disponible. Nous traitons pour
> cela ton adresse e-mail, le pays choisi, la langue de la page ainsi que les dates de
> l'inscription et de la confirmation. La finalité est uniquement de t'informer au sujet de ce
> pays – si et quand une collection lui sera consacrée – et de voir quel pays est demandé
> combien de fois. La base est ton consentement.

> Ici aussi, tu ne figures sur la liste qu'après avoir confirmé le lien reçu par e-mail. Le
> lien est valable 30 jours ; nous supprimons ensuite les inscriptions non confirmées. Les
> inscriptions confirmées restent enregistrées jusqu'à ta désinscription ou jusqu'à ce que nous
> n'ayons plus besoin de la liste pour ce pays. Pour empêcher les inscriptions en masse, nous
> enregistrons ton adresse IP pendant une heure sous forme de valeur de hachage. Cette liste se
> trouve dans la base de données du système de boutique (point 6) ; tu peux te désinscrire par
> le lien présent dans chaque e-mail ou par simple message à info@onefam.ch.

### 11 Transfert de données à l'étranger (auparavant 10 — une nouvelle phrase)

> Après la première phrase du paragraphe, ajouter : **« Pour la fabrication et l'expédition,
> les données de commande nécessaires sont transmises à notre partenaire de production en
> Allemagne (point 6). »** Le reste du paragraphe ne change pas.

---

## Español

**Estado:** Diciembre de 2026

**Introducción** (se añade una oración)

> La protección de tus datos nos importa. Esta declaración te informa de qué datos personales
> tratamos cuando visitas este sitio **y cuando haces un pedido en nuestra tienda**, y de qué
> derechos te asisten. Se rige por la Ley Federal suiza revisada de Protección de Datos (LPD).

### 2 Ámbito de aplicación (sustituido)

> Esta declaración se aplica a este sitio (onefam.ch), también a la tienda en línea que ves
> aquí: páginas de producto, carrito, caja y la función «Desistir del contrato». Los pedidos
> los gestiona en segundo plano nuestro sistema de tienda en shop.onefam.ch. Lo que ocurre con
> tus datos en ese proceso se describe en el punto 6.

### 4 Archivos de registro del servidor y alojamiento (un párrafo nuevo, antes del que nombra al proveedor)

> A partir de la dirección IP, el proveedor de alojamiento determina además el país desde el
> que llega la solicitud. Utilizamos ese país para ajustar el idioma del sitio, la moneda y el
> país de entrega preseleccionado (puntos 5 y 6). No determinamos una ubicación más precisa.

En el último párrafo: «(véase el punto 10)» → «(véase el punto 11)».

### 5 Cookies y seguimiento (el primer párrafo se mantiene, el segundo se sustituye)

> Solo se emplean <b>cookies técnicamente necesarias</b> y entradas en el almacenamiento local
> de tu navegador. No sirven para analizar tu comportamiento ni para publicidad:

> - <b>NEXT_LOCALE</b> – el idioma en el que ves el sitio. Si eliges tú el idioma, la elección
>   se conserva un año.
> - <b>of_ip</b> y <b>of_geo</b> – indican si tu dispositivo se asigna a Suiza o Liechtenstein
>   (valor «ch») o no (valor «x»). De ello depende si ves los precios en CHF o en EUR.
>   Duración: un año.
> - <b>of_warenkorb</b> – una clave con la que el sistema de tienda vuelve a encontrar tu
>   carrito. Se establece en cuanto abres el carrito o añades algo. Duración: 48 horas.
> - <b>of_bestellt</b> – recuerda durante dos horas como máximo que acabas de hacer un pedido,
>   para que el carrito se vacíe tras el pago.
> - <b>Cookies de sesión del acceso</b> – solo si inicias sesión en el área de miembros. Sin
>   ellas el acceso no funciona.
> - <b>of_korb_anzahl</b> (almacenamiento local, no es una cookie) – el número de artículos de
>   tu carrito, para mostrarlo en la cabecera.

> En la página de pago de nuestro proveedor de pagos (punto 6) se aplican sus propias cookies
> y normas de privacidad. Si en el futuro utilizáramos cookies que no sean técnicamente
> necesarias, adaptaremos esta declaración y – cuando sea necesario – recabaremos antes tu
> consentimiento.

### 6 Tienda en línea: carrito, pedido y pago (nuevo)

> Ves la tienda en onefam.ch. El carrito y los pedidos los gestiona en segundo plano nuestro
> sistema de tienda (WooCommerce) en shop.onefam.ch; está alojado en **[COMPROBAR: Infomaniak
> Network SA, Ginebra]**, en Suiza. Tu navegador carga parte de las imágenes de producto
> directamente desde allí; como en cualquier solicitud en Internet, se transmite tu dirección
> IP.

> <b>Moneda y país de entrega.</b> Para mostrarte los precios en la moneda correcta evaluamos
> tres datos: la zona horaria de tu dispositivo, el país de tu dirección IP y el idioma de tu
> navegador. Si alguno de ellos apunta a Suiza o Liechtenstein, ves CHF; si no, EUR. Del país y
> del idioma del navegador depende también el país de entrega preseleccionado en el carrito;
> puedes cambiarlo en cualquier momento. Solo se guarda el resultado (punto 5).

> <b>Carrito.</b> Cuando añades algo al carrito, el sistema de tienda guarda su contenido. Para
> ello transmitimos al sistema de tienda, en cada solicitud del carrito, tu dirección IP, el
> idioma de tu navegador y la moneda. Si no haces el pedido, el sistema de tienda elimina el
> carrito tras 48 horas.

> <b>Pedido.</b> Para un pedido tratamos:

> - nombre y apellidos
> - dirección de entrega y de facturación
> - dirección de correo electrónico y – de forma opcional – número de teléfono
> - los artículos pedidos, el importe, la moneda y el momento del pedido
> - **[COMPROBAR: la dirección IP desde la que se hizo el pedido]**

> Necesitamos estos datos para celebrar y cumplir el contrato contigo: fabricación, envío,
> factura, consultas y anulación. Para ello no hace falta una cuenta de cliente.

> <b>Quién recibe tus datos para ello:</b>

> - <b>Pago:</b> para pagar te redirigimos a la página de pago de zahls.ch **[COMPROBAR:
>   operador y dirección]**. Allí se envían el número de pedido y el importe **[COMPROBAR: así
>   como el nombre y la dirección de correo electrónico]**. Introduces allí tus datos de pago;
>   nosotros no los vemos ni los guardamos. Solo sabemos si el pago se ha recibido.
> - <b>Fabricación y envío:</b> tu artículo se fabrica bajo pedido en Alemania y se envía desde
>   allí. Nuestro socio de producción **[COMPROBAR: empresa y dirección]** recibe para ello tu
>   nombre, la dirección de entrega y los artículos pedidos **[COMPROBAR: dirección de correo
>   electrónico, número de teléfono]** y transmite a la empresa de transporte los datos
>   necesarios para la entrega.
> - <b>Correos sobre el pedido:</b> la confirmación del pedido y el aviso de envío los manda el
>   sistema de tienda **[COMPROBAR: a través del servidor de correo de Infomaniak, Suiza]**.

> <b>En onefam.ch</b> guardamos, de un pedido pagado, el número de pedido, tu dirección de
> correo electrónico, el importe, la moneda y el estado (en Supabase, región de Zúrich). Lo
> necesitamos para nuestra contabilidad interna y para reconocerte como compradora o comprador
> en el área de miembros (punto 8).

> <b>Desistir del contrato.</b> Si utilizas en onefam.ch la función «Desistir del contrato»,
> tratamos tu nombre, el número de pedido, tu dirección de correo electrónico y lo que nos
> indiques sobre los artículos afectados. La declaración se anota en el pedido dentro del
> sistema de tienda, y recibes de inmediato una confirmación por correo electrónico. Para
> evitar abusos, tu dirección IP se conserva durante una hora como valor hash en ese proceso.

> <b>Conservación.</b> Conservamos los datos de pedido y de facturación mientras la ley lo
> exija **[COMPROBAR: en Suiza diez años (art. 958f CO)]**.

### 7 Lista de espera (antes 6 — dos párrafos nuevos al final)

> <b>Lista de espera por países en la tienda.</b> En la vista general de países de la tienda
> puedes inscribirte para un país que todavía no está disponible. Para ello tratamos tu
> dirección de correo electrónico, el país elegido, el idioma de la página y los momentos de la
> inscripción y de la confirmación. La única finalidad es informarte sobre ese país – si habrá
> una colección para él y cuándo – y ver qué país se pide cuántas veces. La base es tu
> consentimiento.

> También aquí solo figuras en la lista cuando confirmas el enlace de nuestro correo. El enlace
> es válido 30 días; después eliminamos las inscripciones no confirmadas. Las inscripciones
> confirmadas permanecen guardadas hasta que te des de baja o ya no necesitemos la lista de ese
> país. Para evitar inscripciones masivas, guardamos tu dirección IP durante una hora como
> valor hash. Esta lista está en la base de datos del sistema de tienda (punto 6); puedes darte
> de baja con el enlace de cada correo o escribiendo a info@onefam.ch.

### 11 Transferencia de datos al extranjero (antes 10 — una frase nueva)

> Tras la primera frase del párrafo, añadir: **«Para la fabricación y el envío, los datos del
> pedido necesarios se transmiten a nuestro socio de producción en Alemania (punto 6).»** El
> resto del párrafo no cambia.

---

## Einspielen — erst nach Freigabe

- Dateien: `messages/legal/{de,en,fr,es}.json`, Namensraum `datenschutz`. Bausteine gibt es
  nur drei (`absatz`, `liste`, `kontakt`) — der Entwurf kommt damit aus, `<b>` ist erlaubt.
- Die Ziffern stehen als Feld `nr` an jedem Abschnitt und müssen von Hand um eins erhöht
  werden (bisher 6–15). Der Verweis in Ziffer 4 wird „Ziffer 11“.
- `stand` in allen vier Dateien.
- Die Marken **[PRÜFEN]**, **[CHECK]**, **[À VÉRIFIER]**, **[COMPROBAR]** vorher auflösen —
  mit einer Marke im Text nicht veröffentlichen.
- Ein Commit je Sprache (CLAUDE.md). Jeder Push deployt.
- Danach, wenn der Anwalt Punkt 1 so entscheidet: `rechtsAdressen()` in `lib/shop/kasse.ts`
  für `datenschutz` auf `legalPath(locale, 'datenschutz')` stellen und die Vorlage im Shop
  stilllegen.

## Derselbe Fehler steht auch in den Nutzungsbedingungen — nicht entworfen

Nachgesehen am 05.12.2026 in `messages/legal/de.json` (und entsprechend in en, fr, es):

- **AGB Ziffer 1:** „Für Bestellungen in unserem Online-Shop (shop.onefam.ch) gelten
  ausschliesslich die dort hinterlegten, separaten Geschäftsbedingungen.“
- **AGB Ziffer 7:** „Bestellungen kommen ausschliesslich über shop.onefam.ch zustande; dafür
  gelten die dortigen Geschäftsbedingungen …“
- **Impressum, Einleitung:** „Angaben zur Anbieterin dieser Website und des Shops
  shop.onefam.ch.“

Bestellt wird seit dem 22.11.2026 auf onefam.ch. Wie die beiden AGB zueinander stehen, ist
eine Vertragsfrage — die formuliere ich nicht vor. **Zum Anwalt, zusammen mit Punkt 1 oben.**
