// lib/shop/laender.ts — NUR serverseitig einbinden (rund 30 KB).
//
// Die Länder der Wunschwand auf "Shop by Country": 250 Einträge = die 250 Motive in
// ~/Projekte/onefam-material/designs/gesichter-nach-land/. Am 25.11.2026 "united-arab-emirates-1"
// entfernt: ein zweiter Eintrag der Emirate mit demselben englischen Namen (also derselben
// Warteliste) und derselben Kachel als 600-px-Bild mit Flagge; im Katalog keine Kategorie mit
// Produkten. Vorher 251 Einträge. RUSSLAND (24.11.2026) stand nie im
// Shop — der Designer hat es nicht gezeichnet; das Motiv ist am 24.11.2026 aus den Wellen der
// Niederlande nachgebaut (~/Projekte/onefam-material/designs/gesichter-nach-land/LIESMICH.md), die
// runde Kachel lag deshalb auf onefam.ch (public/shop/kacheln/russia.webp; seit 05.12.2026 zeigt die
// Wand Stick-Kacheln und die runden Kacheln sind gelöscht, in Git bis Commit 9614c2e, siehe
// components/shop/LaenderWand.tsx), Namen und
// franzoesischer Artikel fuer die Mail sind im Shop nachgetragen (Snippet 42 "laender", Snippet 18 LA).
// Vorher 250 Einträge. Am 21.11.2026
// waren es 253, maschinell aus dem Shop übernommen. Am 24.11.2026 auf Labis Wunsch
// drei Gebiete ohne eigene Landesflagge entfernt, deren Motiv nur die Flagge eines
// anderen Landes zeigt: "bouvet-island" und "svalbard-and-jan-mayen" (Norwegen) und
// "mayotte-fr" (franzoesische Trikolore = Saint-Martin; stand hier als zweites
// "Mayotte" auf der Wand). Die Wartelisten-Eintraege unter diesen Namen bleiben im
// Shop erhalten. Hintergrund: ~/Projekte/onefam-material/designs/gesichter-nach-land/
// LIESMICH.md. Quelle der urspruenglichen Liste —
//   Liste und Kennung   GRID im Router-Snippet 11 (Seite /shop-by-country/)
//   Namen de/fr/es      Snippet 42, Tabellen "kern" und "laender"
//   Form im Satz        Tabelle LA im Router-Snippet 11, dieselbe wie in Snippet 18
//                       ("Ich will die Schweiz", "Je veux la Suisse", "I want the
//                       Åland Islands"). Deutsch als ganze Akkusativform, weil
//                       sich Adjektive mitbeugen; Französisch und Englisch Artikel
//                       plus Name; Spanisch braucht keinen.
//
// `en` ist zugleich der SCHLÜSSEL DER WARTELISTE: Unter diesem englischen Namen
// führt der Shop (Snippet 18) die Einträge und zählt sie. Wer hier einen
// englischen Namen ändert, trennt das Land von seinen bisherigen Einträgen.
//
// Ob ein Land schon zu kaufen ist, steht NICHT hier: Das ergibt sich aus dem
// Katalog (eine Kategorie mit derselben Kennung und mindestens einem Produkt).
// Im Shop war es ein Schalter "a":1 in der Liste — der entfällt.
//
// Das Kachelbild liegt im Shop unter
//   /wp-content/uploads/onefam-assets/collections/<id>.webp   (176 x 176, rund 7 KB)
// — am 21.11.2026 für alle 253 Länder mit 200 gemessen.
// Seit 05.12.2026 zeigt die Wunschwand diese runden Kacheln NICHT mehr, sondern die Stick-Kacheln
// aus public/shop/zeichen/klein/<id>.webp (components/shop/LaenderWand.tsx).

export type Land = {
  id: string;
  en: string;
  de: string;
  fr: string;
  es: string;
  satz?: { de?: string; en?: string; fr?: string };
};

export const LAENDER: Land[] = [
  { id: "afghanistan", en: "Afghanistan", de: "Afghanistan", fr: "Afghanistan", es: "Afganistán" },
  { id: "albania", en: "Albania", de: "Albanien", fr: "Albanie", es: "Albania" },
  { id: "andorra", en: "Andorra", de: "Andorra", fr: "Andorre", es: "Andorra" },
  { id: "anguilla", en: "Anguilla", de: "Anguilla", fr: "Anguilla", es: "Anguila" },
  { id: "antigua-barbuda", en: "Antigua & Barbuda", de: "Antigua und Barbuda", fr: "Antigua-et-Barbuda", es: "Antigua y Barbuda" },
  { id: "argentina", en: "Argentina", de: "Argentinien", fr: "Argentine", es: "Argentina" },
  { id: "bosnia-and-herzegovina", en: "Bosnia", de: "Bosnien", fr: "Bosnie", es: "Bosnia", satz: { fr: "la Bosnie" } },
  { id: "brazil", en: "Brazil", de: "Brasilien", fr: "Brésil", es: "Brasil", satz: { fr: "le Brésil" } },
  { id: "brunei", en: "Brunei", de: "Brunei Darussalam", fr: "Brunei", es: "Brunéi", satz: { fr: "le Brunei" } },
  { id: "mexico", en: "Mexico", de: "Mexiko", fr: "Mexique", es: "México", satz: { fr: "le Mexique" } },
  { id: "peru", en: "Peru", de: "Peru", fr: "Pérou", es: "Perú", satz: { fr: "le Pérou" } },
  { id: "algeria", en: "Algeria", de: "Algerien", fr: "Algérie", es: "Argelia", satz: { fr: "l’Algérie" } },
  { id: "american-samoa", en: "American Samoa", de: "Amerikanisch-Samoa", fr: "Samoa américaines", es: "Samoa Americana", satz: { fr: "les Samoa américaines" } },
  { id: "angola", en: "Angola", de: "Angola", fr: "Angola", es: "Angola", satz: { fr: "l’Angola" } },
  { id: "antarctica", en: "Antarctica", de: "Antarktis", fr: "Antarctique", es: "Antártida", satz: { de: "die Antarktis", fr: "l’Antarctique" } },
  { id: "armenia", en: "Armenia", de: "Armenien", fr: "Arménie", es: "Armenia", satz: { fr: "l’Arménie" } },
  { id: "aruba", en: "Aruba", de: "Aruba", fr: "Aruba", es: "Aruba" },
  { id: "australia", en: "Australia", de: "Australien", fr: "Australie", es: "Australia", satz: { fr: "l’Australie" } },
  { id: "austria", en: "Austria", de: "Österreich", fr: "Autriche", es: "Austria", satz: { fr: "l’Autriche" } },
  { id: "azerbaijan", en: "Azerbaijan", de: "Aserbaidschan", fr: "Azerbaïdjan", es: "Azerbaiyán", satz: { fr: "l’Azerbaïdjan" } },
  { id: "bahamas", en: "Bahamas", de: "Bahamas", fr: "Bahamas", es: "Bahamas", satz: { de: "die Bahamas", en: "the Bahamas", fr: "les Bahamas" } },
  { id: "bahrain", en: "Bahrain", de: "Bahrain", fr: "Bahreïn", es: "Baréin" },
  { id: "bangladesh", en: "Bangladesh", de: "Bangladesch", fr: "Bangladesh", es: "Bangladés", satz: { fr: "le Bangladesh" } },
  { id: "barbados", en: "Barbados", de: "Barbados", fr: "Barbade", es: "Barbados", satz: { fr: "la Barbade" } },
  { id: "belarus", en: "Belarus", de: "Belarus", fr: "Biélorussie", es: "Bielorrusia", satz: { fr: "la Biélorussie" } },
  { id: "belgium", en: "Belgium", de: "Belgien", fr: "Belgique", es: "Bélgica", satz: { fr: "la Belgique" } },
  { id: "belize", en: "Belize", de: "Belize", fr: "Belize", es: "Belice", satz: { fr: "le Belize" } },
  { id: "benin", en: "Benin", de: "Benin", fr: "Bénin", es: "Benín", satz: { fr: "le Bénin" } },
  { id: "bermuda", en: "Bermuda", de: "Bermuda", fr: "Bermudes", es: "Bermudas", satz: { fr: "les Bermudes" } },
  { id: "bhutan", en: "Bhutan", de: "Bhutan", fr: "Bhoutan", es: "Bután", satz: { fr: "le Bhoutan" } },
  { id: "bolivien", en: "Bolivien", de: "Bolivien", fr: "Bolivie", es: "Bolivia", satz: { fr: "la Bolivie" } },
  { id: "botswana", en: "Botswana", de: "Botsuana", fr: "Botswana", es: "Botsuana", satz: { fr: "le Botswana" } },
  { id: "british-indian-ocean-territory", en: "British Indian Ocean Territory", de: "Britisches Territorium im Indischen Ozean", fr: "Territoire britannique de l’océan Indien", es: "Territorio Británico del Océano Índico", satz: { de: "das Britische Territorium im Indischen Ozean", en: "the British Indian Ocean Territory", fr: "les Territoire britannique de l’océan Indien" } },
  { id: "british-virgin-islands", en: "British Virgin Islands", de: "Britische Jungferninseln", fr: "Îles Vierges britanniques", es: "Islas Vírgenes Británicas", satz: { de: "die Britischen Jungferninseln", en: "the British Virgin Islands", fr: "les Îles Vierges britanniques" } },
  { id: "bulgaria", en: "Bulgaria", de: "Bulgarien", fr: "Bulgarie", es: "Bulgaria", satz: { fr: "la Bulgarie" } },
  { id: "burkina-faso", en: "Burkina Faso", de: "Burkina Faso", fr: "Burkina Faso", es: "Burkina Faso", satz: { fr: "le Burkina Faso" } },
  { id: "burundi", en: "Burundi", de: "Burundi", fr: "Burundi", es: "Burundi", satz: { fr: "le Burundi" } },
  { id: "cambodia", en: "Cambodia", de: "Kambodscha", fr: "Cambodge", es: "Camboya", satz: { fr: "le Cambodge" } },
  { id: "cameroon", en: "Cameroon", de: "Kamerun", fr: "Cameroun", es: "Camerún", satz: { fr: "le Cameroun" } },
  { id: "canada", en: "Canada", de: "Kanada", fr: "Canada", es: "Canadá", satz: { fr: "le Canada" } },
  { id: "cape-verde", en: "Cape Verde", de: "Cabo Verde", fr: "Cap-Vert", es: "Cabo Verde", satz: { fr: "le Cap-Vert" } },
  { id: "caribbean-netherlands", en: "Caribbean Netherlands", de: "Karibische Niederlande", fr: "Pays-Bas caribéens", es: "Caribe neerlandés", satz: { de: "die Karibischen Niederlande", en: "the Caribbean Netherlands", fr: "les Pays-Bas caribéens" } },
  { id: "cayman-islands", en: "Cayman Islands", de: "Kaimaninseln", fr: "Îles Caïmans", es: "Islas Caimán", satz: { de: "die Kaimaninseln", en: "the Cayman Islands", fr: "les Îles Caïmans" } },
  { id: "central-african-republic", en: "Central African Republic", de: "Zentralafrikanische Republik", fr: "République centrafricaine", es: "República Centroafricana", satz: { de: "die Zentralafrikanische Republik", en: "the Central African Republic", fr: "la République centrafricaine" } },
  { id: "chad", en: "Chad", de: "Tschad", fr: "Tchad", es: "Chad", satz: { de: "den Tschad", fr: "le Tchad" } },
  { id: "chile", en: "Chile", de: "Chile", fr: "Chili", es: "Chile", satz: { fr: "le Chili" } },
  { id: "china", en: "China", de: "China", fr: "Chine", es: "China", satz: { fr: "la Chine" } },
  { id: "christmas-island", en: "Christmas Island", de: "Weihnachtsinsel", fr: "Île Christmas", es: "Isla de Navidad", satz: { de: "die Weihnachtsinsel", fr: "l’Île Christmas" } },
  { id: "cocos-islands", en: "Cocos Islands", de: "Kokosinseln", fr: "Îles Cocos", es: "Islas Cocos", satz: { de: "die Kokosinseln", en: "the Cocos Islands", fr: "les Îles Cocos" } },
  { id: "colombia", en: "Colombia", de: "Kolumbien", fr: "Colombie", es: "Colombia", satz: { fr: "la Colombie" } },
  { id: "comoros", en: "Comoros", de: "Komoren", fr: "Comores", es: "Comoras", satz: { de: "die Komoren", en: "the Comoros", fr: "les Comores" } },
  { id: "cook-islands", en: "Cook Islands", de: "Cookinseln", fr: "Îles Cook", es: "Islas Cook", satz: { de: "die Cookinseln", en: "the Cook Islands", fr: "les Îles Cook" } },
  { id: "costa-rica", en: "Costa Rica", de: "Costa Rica", fr: "Costa Rica", es: "Costa Rica", satz: { fr: "le Costa Rica" } },
  { id: "croatia", en: "Croatia", de: "Kroatien", fr: "Croatie", es: "Croacia", satz: { fr: "la Croatie" } },
  { id: "cuba", en: "Cuba", de: "Kuba", fr: "Cuba", es: "Cuba" },
  { id: "curacao", en: "Curaçao", de: "Curaçao", fr: "Curaçao", es: "Curazao" },
  { id: "cyprus", en: "Cyprus", de: "Zypern", fr: "Chypre", es: "Chipre" },
  { id: "czechia", en: "Czechia", de: "Tschechien", fr: "Tchéquie", es: "Chequia", satz: { fr: "la Tchéquie" } },
  { id: "denmark", en: "Denmark", de: "Dänemark", fr: "Danemark", es: "Dinamarca", satz: { fr: "le Danemark" } },
  { id: "djibouti", en: "Djibouti", de: "Dschibuti", fr: "Djibouti", es: "Yibuti" },
  { id: "dominica", en: "Dominica", de: "Dominica", fr: "Dominique", es: "Dominica", satz: { fr: "la Dominique" } },
  { id: "dominican-republic", en: "Dominican Republic", de: "Dominikanische Republik", fr: "République dominicaine", es: "República Dominicana", satz: { de: "die Dominikanische Republik", en: "the Dominican Republic", fr: "la République dominicaine" } },
  { id: "dr-congo", en: "DR Congo", de: "Kongo-Kinshasa", fr: "Congo-Kinshasa", es: "República Democrática del Congo", satz: { en: "the DR Congo", fr: "le Congo-Kinshasa" } },
  { id: "ecuador", en: "Ecuador", de: "Ecuador", fr: "Équateur", es: "Ecuador", satz: { fr: "l’Équateur" } },
  { id: "egypt", en: "Egypt", de: "Ägypten", fr: "Égypte", es: "Egipto", satz: { fr: "l’Égypte" } },
  { id: "el-salvador", en: "El Salvador", de: "El Salvador", fr: "Salvador", es: "El Salvador", satz: { fr: "le Salvador" } },
  { id: "england", en: "England", de: "England", fr: "Angleterre", es: "Inglaterra", satz: { fr: "l’Angleterre" } },
  { id: "equatorial-guinea", en: "Equatorial Guinea", de: "Äquatorialguinea", fr: "Guinée équatoriale", es: "Guinea Ecuatorial", satz: { fr: "la Guinée équatoriale" } },
  { id: "eritrea", en: "Eritrea", de: "Eritrea", fr: "Érythrée", es: "Eritrea", satz: { fr: "l’Érythrée" } },
  { id: "estonia", en: "Estonia", de: "Estland", fr: "Estonie", es: "Estonia", satz: { fr: "l’Estonie" } },
  { id: "eswatini", en: "Eswatini", de: "Eswatini", fr: "Eswatini", es: "Esuatini", satz: { fr: "l’Eswatini" } },
  { id: "ethiopia", en: "Ethiopia", de: "Äthiopien", fr: "Éthiopie", es: "Etiopía", satz: { fr: "l’Éthiopie" } },
  { id: "falkland-islands", en: "Falkland Islands", de: "Falklandinseln (Malwinen)", fr: "Îles Malouines (Îles Falkland)", es: "Islas Malvinas (Islas Falkland)", satz: { de: "die Falklandinseln", en: "the Falkland Islands", fr: "les Îles Malouines (Îles Falkland)" } },
  { id: "faroe-islands", en: "Faroe Islands", de: "Färöer", fr: "Îles Féroé", es: "Islas Feroe", satz: { de: "die Färöer", en: "the Faroe Islands", fr: "les Îles Féroé" } },
  { id: "fiji", en: "Fiji", de: "Fidschi", fr: "Fidji", es: "Fiyi", satz: { fr: "les Fidji" } },
  { id: "finland", en: "Finland", de: "Finnland", fr: "Finlande", es: "Finlandia", satz: { fr: "la Finlande" } },
  { id: "france", en: "France", de: "Frankreich", fr: "France", es: "Francia", satz: { fr: "la France" } },
  { id: "french-guiana", en: "French Guiana", de: "Französisch-Guayana", fr: "Guyane française", es: "Guayana Francesa", satz: { fr: "la Guyane française" } },
  { id: "french-polynesia", en: "French Polynesia", de: "Französisch-Polynesien", fr: "Polynésie française", es: "Polinesia Francesa", satz: { fr: "la Polynésie française" } },
  { id: "french-southern-and-antarctic-lands", en: "French Southern and Antarctic Lands", de: "Französische Süd- und Antarktisgebiete", fr: "Terres australes françaises", es: "Territorios Australes Franceses", satz: { de: "die Französischen Süd- und Antarktisgebiete", en: "the French Southern and Antarctic Lands", fr: "les Terres australes françaises" } },
  { id: "gabon", en: "Gabon", de: "Gabun", fr: "Gabon", es: "Gabón", satz: { fr: "le Gabon" } },
  { id: "gambia", en: "Gambia", de: "Gambia", fr: "Gambie", es: "Gambia", satz: { en: "the Gambia", fr: "la Gambie" } },
  { id: "georgia", en: "Georgia", de: "Georgien", fr: "Géorgie", es: "Georgia", satz: { fr: "la Géorgie" } },
  { id: "germany", en: "Germany", de: "Deutschland", fr: "Allemagne", es: "Alemania", satz: { fr: "l’Allemagne" } },
  { id: "ghana", en: "Ghana", de: "Ghana", fr: "Ghana", es: "Ghana", satz: { fr: "le Ghana" } },
  { id: "gibraltar", en: "Gibraltar", de: "Gibraltar", fr: "Gibraltar", es: "Gibraltar" },
  { id: "greece", en: "Greece", de: "Griechenland", fr: "Grèce", es: "Grecia", satz: { fr: "la Grèce" } },
  { id: "greenland", en: "Greenland", de: "Grönland", fr: "Groenland", es: "Groenlandia", satz: { fr: "le Groenland" } },
  { id: "grenada", en: "Grenada", de: "Grenada", fr: "Grenade", es: "Granada", satz: { fr: "la Grenade" } },
  { id: "guadeloupe", en: "Guadeloupe", de: "Guadeloupe", fr: "Guadeloupe", es: "Guadalupe", satz: { fr: "la Guadeloupe" } },
  { id: "guam", en: "Guam", de: "Guam", fr: "Guam", es: "Guam" },
  { id: "guatemala", en: "Guatemala", de: "Guatemala", fr: "Guatemala", es: "Guatemala", satz: { fr: "le Guatemala" } },
  { id: "guernsey", en: "Guernsey", de: "Guernsey", fr: "Guernesey", es: "Guernesey" },
  { id: "guinea", en: "Guinea", de: "Guinea", fr: "Guinée", es: "Guinea", satz: { fr: "la Guinée" } },
  { id: "guinea-bissau", en: "Guinea Bissau", de: "Guinea-Bissau", fr: "Guinée-Bissau", es: "Guinea-Bisáu", satz: { fr: "la Guinée-Bissau" } },
  { id: "guyana", en: "Guyana", de: "Guyana", fr: "Guyana", es: "Guyana", satz: { fr: "le Guyana" } },
  { id: "haiti", en: "Haiti", de: "Haiti", fr: "Haïti", es: "Haití" },
  { id: "honduras", en: "Honduras", de: "Honduras", fr: "Honduras", es: "Honduras", satz: { fr: "le Honduras" } },
  { id: "hongkong", en: "Hongkong", de: "Hongkong", fr: "Hong Kong", es: "Hong Kong" },
  { id: "hungary", en: "Hungary", de: "Ungarn", fr: "Hongrie", es: "Hungría", satz: { fr: "la Hongrie" } },
  { id: "iceland", en: "Iceland", de: "Island", fr: "Islande", es: "Islandia", satz: { fr: "l’Islande" } },
  { id: "india", en: "India", de: "Indien", fr: "Inde", es: "India", satz: { fr: "l’Inde" } },
  { id: "indonesia", en: "Indonesia", de: "Indonesien", fr: "Indonésie", es: "Indonesia", satz: { fr: "l’Indonésie" } },
  { id: "iran", en: "Iran", de: "Iran", fr: "Iran", es: "Irán", satz: { de: "den Iran", fr: "l’Iran" } },
  { id: "iraq", en: "Iraq", de: "Irak", fr: "Irak", es: "Irak", satz: { de: "den Irak", fr: "l’Irak" } },
  { id: "ireland", en: "Ireland", de: "Irland", fr: "Irlande", es: "Irlanda", satz: { fr: "l’Irlande" } },
  { id: "isle-of-man", en: "Isle of Man", de: "Isle of Man", fr: "Île de Man", es: "Isla de Man", satz: { de: "die Isle of Man", en: "the Isle of Man", fr: "l’Île de Man" } },
  { id: "israel", en: "Israel", de: "Israel", fr: "Israël", es: "Israel" },
  { id: "italy", en: "Italy", de: "Italien", fr: "Italie", es: "Italia", satz: { fr: "l’Italie" } },
  { id: "ivory-coast", en: "Ivory Coast", de: "Côte d’Ivoire", fr: "Côte d’Ivoire", es: "Côte d’Ivoire", satz: { de: "die Côte d’Ivoire", en: "the Ivory Coast", fr: "la Côte d’Ivoire" } },
  { id: "jamaica", en: "Jamaica", de: "Jamaika", fr: "Jamaïque", es: "Jamaica", satz: { fr: "la Jamaïque" } },
  { id: "japan", en: "Japan", de: "Japan", fr: "Japon", es: "Japón", satz: { fr: "le Japon" } },
  { id: "jersey", en: "Jersey", de: "Jersey", fr: "Jersey", es: "Jersey" },
  { id: "jordan", en: "Jordan", de: "Jordanien", fr: "Jordanie", es: "Jordania", satz: { fr: "la Jordanie" } },
  { id: "kazakhstan", en: "Kazakhstan", de: "Kasachstan", fr: "Kazakhstan", es: "Kazajistán", satz: { fr: "le Kazakhstan" } },
  { id: "kenya", en: "Kenya", de: "Kenia", fr: "Kenya", es: "Kenia", satz: { fr: "le Kenya" } },
  { id: "kiribati", en: "Kiribati", de: "Kiribati", fr: "Kiribati", es: "Kiribati" },
  { id: "kosovo", en: "Kosovo", de: "Kosovo", fr: "Kosovo", es: "Kosovo", satz: { fr: "le Kosovo" } },
  { id: "kurdistan", en: "Kurdistan", de: "Kurdistan", fr: "Kurdistan", es: "Kurdistán", satz: { fr: "le Kurdistan" } },
  { id: "kuwait", en: "Kuwait", de: "Kuwait", fr: "Koweït", es: "Kuwait", satz: { fr: "le Koweït" } },
  { id: "kyrgyzstan", en: "Kyrgyzstan", de: "Kirgisistan", fr: "Kirghizstan", es: "Kirguistán", satz: { fr: "le Kirghizstan" } },
  { id: "laos", en: "Laos", de: "Laos", fr: "Laos", es: "Laos", satz: { fr: "le Laos" } },
  { id: "latvia", en: "Latvia", de: "Lettland", fr: "Lettonie", es: "Letonia", satz: { fr: "la Lettonie" } },
  { id: "lebanon", en: "Lebanon", de: "Libanon", fr: "Liban", es: "Líbano", satz: { de: "den Libanon", fr: "le Liban" } },
  { id: "lesotho", en: "Lesotho", de: "Lesotho", fr: "Lesotho", es: "Lesoto", satz: { fr: "le Lesotho" } },
  { id: "liberia", en: "Liberia", de: "Liberia", fr: "Libéria", es: "Liberia", satz: { fr: "le Libéria" } },
  { id: "libya", en: "Libya", de: "Libyen", fr: "Libye", es: "Libia", satz: { fr: "la Libye" } },
  { id: "liechtenstein", en: "Liechtenstein", de: "Liechtenstein", fr: "Liechtenstein", es: "Liechtenstein", satz: { fr: "le Liechtenstein" } },
  { id: "lithuania", en: "Lithuania", de: "Litauen", fr: "Lituanie", es: "Lituania", satz: { fr: "la Lituanie" } },
  { id: "luxembourg", en: "Luxembourg", de: "Luxemburg", fr: "Luxembourg", es: "Luxemburgo", satz: { fr: "le Luxembourg" } },
  { id: "macau", en: "Macau", de: "Macau", fr: "Macao", es: "Macao" },
  { id: "madagascar", en: "Madagascar", de: "Madagaskar", fr: "Madagascar", es: "Madagascar" },
  { id: "malawi", en: "Malawi", de: "Malawi", fr: "Malawi", es: "Malaui", satz: { fr: "le Malawi" } },
  { id: "malaysia", en: "Malaysia", de: "Malaysia", fr: "Malaisie", es: "Malasia", satz: { fr: "la Malaisie" } },
  { id: "maldives", en: "Maldives", de: "Malediven", fr: "Maldives", es: "Maldivas", satz: { de: "die Malediven", en: "the Maldives", fr: "les Maldives" } },
  { id: "mali", en: "Mali", de: "Mali", fr: "Mali", es: "Mali", satz: { fr: "le Mali" } },
  { id: "malta", en: "Malta", de: "Malta", fr: "Malte", es: "Malta" },
  { id: "marshall-islands", en: "Marshall Islands", de: "Marshallinseln", fr: "Îles Marshall", es: "Islas Marshall", satz: { de: "die Marshallinseln", en: "the Marshall Islands", fr: "les Îles Marshall" } },
  { id: "martinique", en: "Martinique", de: "Martinique", fr: "Martinique", es: "Martinica", satz: { fr: "la Martinique" } },
  { id: "mauritania", en: "Mauritania", de: "Mauretanien", fr: "Mauritanie", es: "Mauritania", satz: { fr: "la Mauritanie" } },
  { id: "mauritius", en: "Mauritius", de: "Mauritius", fr: "Maurice", es: "Mauricio" },
  { id: "mayotte", en: "Mayotte", de: "Mayotte", fr: "Mayotte", es: "Mayotte" },
  { id: "micronesia", en: "Micronesia", de: "Mikronesien", fr: "Micronésie", es: "Micronesia", satz: { fr: "la Micronésie" } },
  { id: "moldova", en: "Moldova", de: "Republik Moldau", fr: "Moldavie", es: "Moldavia", satz: { de: "die Republik Moldau", fr: "la Moldavie" } },
  { id: "monaco", en: "Monaco", de: "Monaco", fr: "Monaco", es: "Mónaco" },
  { id: "mongolia", en: "Mongolia", de: "Mongolei", fr: "Mongolie", es: "Mongolia", satz: { de: "die Mongolei", fr: "la Mongolie" } },
  { id: "montenegro", en: "Montenegro", de: "Montenegro", fr: "Monténégro", es: "Montenegro", satz: { fr: "le Monténégro" } },
  { id: "montserrat", en: "Montserrat", de: "Montserrat", fr: "Montserrat", es: "Montserrat" },
  { id: "morocco", en: "Morocco", de: "Marokko", fr: "Maroc", es: "Marruecos", satz: { fr: "le Maroc" } },
  { id: "mozambique", en: "Mozambique", de: "Mosambik", fr: "Mozambique", es: "Mozambique", satz: { fr: "le Mozambique" } },
  { id: "myanmar", en: "Myanmar", de: "Myanmar", fr: "Myanmar (Birmanie)", es: "Myanmar (Birmania)", satz: { fr: "le Myanmar (Birmanie)" } },
  { id: "namibia", en: "Namibia", de: "Namibia", fr: "Namibie", es: "Namibia", satz: { fr: "la Namibie" } },
  { id: "nauru", en: "Nauru", de: "Nauru", fr: "Nauru", es: "Nauru" },
  { id: "nepal", en: "Nepal", de: "Nepal", fr: "Népal", es: "Nepal", satz: { fr: "le Népal" } },
  { id: "netherlands", en: "Netherlands", de: "Niederlande", fr: "Pays-Bas", es: "Países Bajos", satz: { de: "die Niederlande", en: "the Netherlands", fr: "les Pays-Bas" } },
  { id: "new-caledonia", en: "New Caledonia", de: "Neukaledonien", fr: "Nouvelle-Calédonie", es: "Nueva Caledonia", satz: { fr: "la Nouvelle-Calédonie" } },
  { id: "new-guinea", en: "New Guinea", de: "Neuguinea", fr: "Nouvelle-Guinée", es: "Nueva Guinea", satz: { fr: "la Nouvelle-Guinée" } },
  { id: "new-zealand", en: "New Zealand", de: "Neuseeland", fr: "Nouvelle-Zélande", es: "Nueva Zelanda", satz: { fr: "la Nouvelle-Zélande" } },
  { id: "nicaragua", en: "Nicaragua", de: "Nicaragua", fr: "Nicaragua", es: "Nicaragua", satz: { fr: "le Nicaragua" } },
  { id: "niger", en: "Niger", de: "Niger", fr: "Niger", es: "Níger", satz: { de: "den Niger", fr: "le Niger" } },
  { id: "nigeria", en: "Nigeria", de: "Nigeria", fr: "Nigeria", es: "Nigeria", satz: { fr: "le Nigeria" } },
  { id: "niue", en: "Niue", de: "Niue", fr: "Niue", es: "Niue" },
  { id: "norfolk-island", en: "Norfolk Island", de: "Norfolkinsel", fr: "Île Norfolk", es: "Isla Norfolk", satz: { de: "die Norfolkinsel", fr: "l’Île Norfolk" } },
  { id: "north-korea", en: "North Korea", de: "Nordkorea", fr: "Corée du Nord", es: "Corea del Norte", satz: { fr: "la Corée du Nord" } },
  { id: "north-macedonia", en: "North Macedonia", de: "Nordmazedonien", fr: "Macédoine du Nord", es: "Macedonia del Norte", satz: { fr: "la Macédoine du Nord" } },
  { id: "northern-ireland", en: "Northern Ireland", de: "Nordirland", fr: "Irlande du Nord", es: "Irlanda del Norte", satz: { fr: "l’Irlande du Nord" } },
  { id: "northern-mariana-islands", en: "Northern Mariana Islands", de: "Nördliche Marianen", fr: "Îles Mariannes du Nord", es: "Islas Marianas del Norte", satz: { de: "die Nördlichen Marianen", en: "the Northern Mariana Islands", fr: "les Îles Mariannes du Nord" } },
  { id: "norway", en: "Norway", de: "Norwegen", fr: "Norvège", es: "Noruega", satz: { fr: "la Norvège" } },
  { id: "oman", en: "Oman", de: "Oman", fr: "Oman", es: "Omán" },
  { id: "pakistan", en: "Pakistan", de: "Pakistan", fr: "Pakistan", es: "Pakistán", satz: { fr: "le Pakistan" } },
  { id: "palau", en: "Palau", de: "Palau", fr: "Palaos", es: "Palaos" },
  { id: "palestine", en: "Palestine", de: "Palästina", fr: "Palestine", es: "Palestina", satz: { fr: "la Palestine" } },
  { id: "panama", en: "Panama", de: "Panama", fr: "Panama", es: "Panamá", satz: { fr: "le Panama" } },
  { id: "paraguay", en: "Paraguay", de: "Paraguay", fr: "Paraguay", es: "Paraguay", satz: { fr: "le Paraguay" } },
  { id: "philippines", en: "Philippines", de: "Philippinen", fr: "Philippines", es: "Filipinas", satz: { de: "die Philippinen", en: "the Philippines", fr: "les Philippines" } },
  { id: "pitcairn-islands", en: "Pitcairn Islands", de: "Pitcairninseln", fr: "Îles Pitcairn", es: "Islas Pitcairn", satz: { de: "die Pitcairninseln", en: "the Pitcairn Islands", fr: "les Îles Pitcairn" } },
  { id: "poland", en: "Poland", de: "Polen", fr: "Pologne", es: "Polonia", satz: { fr: "la Pologne" } },
  { id: "portugal", en: "Portugal", de: "Portugal", fr: "Portugal", es: "Portugal", satz: { fr: "le Portugal" } },
  { id: "puerto-rico", en: "Puerto Rico", de: "Puerto Rico", fr: "Porto Rico", es: "Puerto Rico" },
  { id: "qatar", en: "Qatar", de: "Katar", fr: "Qatar", es: "Catar", satz: { fr: "le Qatar" } },
  { id: "republic-of-the-congo", en: "Republic of the Congo", de: "Kongo-Brazzaville", fr: "Congo-Brazzaville", es: "Congo", satz: { en: "the Republic of the Congo", fr: "le Congo-Brazzaville" } },
  { id: "romania", en: "Romania", de: "Rumänien", fr: "Roumanie", es: "Rumanía", satz: { fr: "la Roumanie" } },
  { id: "russia", en: "Russia", de: "Russland", fr: "Russie", es: "Rusia", satz: { fr: "la Russie" } },
  { id: "rwanda", en: "Rwanda", de: "Ruanda", fr: "Rwanda", es: "Ruanda", satz: { fr: "le Rwanda" } },
  { id: "reunion", en: "Réunion", de: "Réunion", fr: "La Réunion", es: "Reunión" },
  { id: "saint-barthelemy", en: "Saint Barthélemy", de: "St. Barthélemy", fr: "Saint-Barthélemy", es: "San Bartolomé" },
  { id: "saint-helena-and-ascension-and-tristan-da-cunha", en: "Saint Helena and Ascension and Tristan da Cunha", de: "St. Helena", fr: "Sainte-Hélène", es: "Santa Elena" },
  { id: "saint-kitts-and-nevis", en: "Saint Kitts and Nevis", de: "St. Kitts und Nevis", fr: "Saint-Christophe-et-Niévès", es: "San Cristóbal y Nieves" },
  { id: "saint-lucia", en: "Saint Lucia", de: "St. Lucia", fr: "Sainte-Lucie", es: "Santa Lucía" },
  { id: "saint-pierre-and-miquelon", en: "Saint Pierre and Miquelon", de: "St. Pierre und Miquelon", fr: "Saint-Pierre-et-Miquelon", es: "San Pedro y Miquelón" },
  { id: "saint-vincent-and-the-grenadines", en: "Saint Vincent and the Grenadines", de: "St. Vincent und die Grenadinen", fr: "Saint-Vincent-et-les Grenadines", es: "San Vicente y las Granadinas" },
  { id: "samoa", en: "Samoa", de: "Samoa", fr: "Samoa", es: "Samoa", satz: { fr: "les Samoa" } },
  { id: "san-marino", en: "San Marino", de: "San Marino", fr: "Saint-Marin", es: "San Marino" },
  { id: "saudi-arabia", en: "Saudi Arabia", de: "Saudi-Arabien", fr: "Arabie saoudite", es: "Arabia Saudí", satz: { fr: "l’Arabie saoudite" } },
  { id: "scotland", en: "Scotland", de: "Schottland", fr: "Écosse", es: "Escocia", satz: { fr: "l’Écosse" } },
  { id: "senegal", en: "Senegal", de: "Senegal", fr: "Sénégal", es: "Senegal", satz: { fr: "le Sénégal" } },
  { id: "serbia", en: "Serbia", de: "Serbien", fr: "Serbie", es: "Serbia", satz: { fr: "la Serbie" } },
  { id: "seychelles", en: "Seychelles", de: "Seychellen", fr: "Seychelles", es: "Seychelles", satz: { de: "die Seychellen", en: "the Seychelles", fr: "les Seychelles" } },
  { id: "sierra-leone", en: "Sierra Leone", de: "Sierra Leone", fr: "Sierra Leone", es: "Sierra Leona", satz: { fr: "la Sierra Leone" } },
  { id: "singapore", en: "Singapore", de: "Singapur", fr: "Singapour", es: "Singapur" },
  { id: "sint-maarten", en: "Sint Maarten", de: "Sint Maarten", fr: "Saint-Martin (partie néerlandaise)", es: "Sint Maarten" },
  { id: "slovakia", en: "Slovakia", de: "Slowakei", fr: "Slovaquie", es: "Eslovaquia", satz: { de: "die Slowakei", fr: "la Slovaquie" } },
  { id: "slovenia", en: "Slovenia", de: "Slowenien", fr: "Slovénie", es: "Eslovenia", satz: { fr: "la Slovénie" } },
  { id: "solomon-islands", en: "Solomon Islands", de: "Salomonen", fr: "Îles Salomon", es: "Islas Salomón", satz: { de: "die Salomonen", en: "the Solomon Islands", fr: "les Îles Salomon" } },
  { id: "somalia", en: "Somalia", de: "Somalia", fr: "Somalie", es: "Somalia", satz: { fr: "la Somalie" } },
  { id: "south-africa", en: "South Africa", de: "Südafrika", fr: "Afrique du Sud", es: "Sudáfrica", satz: { fr: "l’Afrique du Sud" } },
  { id: "south-georgia", en: "South Georgia", de: "Südgeorgien und die Südlichen Sandwichinseln", fr: "Géorgie du Sud-et-les Îles Sandwich du Sud", es: "Islas Georgia del Sur y Sandwich del Sur", satz: { fr: "la Géorgie du Sud-et-les Îles Sandwich du Sud" } },
  { id: "south-korea", en: "South Korea", de: "Südkorea", fr: "Corée du Sud", es: "Corea del Sur", satz: { fr: "la Corée du Sud" } },
  { id: "south-sudan", en: "South Sudan", de: "Südsudan", fr: "Soudan du Sud", es: "Sudán del Sur", satz: { de: "den Südsudan", fr: "le Soudan du Sud" } },
  { id: "spain", en: "Spain", de: "Spanien", fr: "Espagne", es: "España", satz: { fr: "l’Espagne" } },
  { id: "sri-lanka", en: "Sri Lanka", de: "Sri Lanka", fr: "Sri Lanka", es: "Sri Lanka", satz: { fr: "le Sri Lanka" } },
  { id: "sudan", en: "Sudan", de: "Sudan", fr: "Soudan", es: "Sudán", satz: { de: "den Sudan", fr: "le Soudan" } },
  { id: "surinam", en: "Surinam", de: "Suriname", fr: "Suriname", es: "Surinam", satz: { fr: "le Suriname" } },
  { id: "sweden", en: "Sweden", de: "Schweden", fr: "Suède", es: "Suecia", satz: { fr: "la Suède" } },
  { id: "switzerland", en: "Switzerland", de: "Schweiz", fr: "Suisse", es: "Suiza", satz: { de: "die Schweiz", fr: "la Suisse" } },
  { id: "syria", en: "Syria", de: "Syrien", fr: "Syrie", es: "Siria", satz: { fr: "la Syrie" } },
  { id: "sao-tome-and-principe", en: "São Tomé and Príncipe", de: "São Tomé und Príncipe", fr: "Sao Tomé-et-Principe", es: "Santo Tomé y Príncipe" },
  { id: "taiwan", en: "Taiwan", de: "Taiwan", fr: "Taïwan", es: "Taiwán" },
  { id: "tajikistan", en: "Tajikistan", de: "Tadschikistan", fr: "Tadjikistan", es: "Tayikistán", satz: { fr: "le Tadjikistan" } },
  { id: "tanzania", en: "Tanzania", de: "Tansania", fr: "Tanzanie", es: "Tanzania", satz: { fr: "la Tanzanie" } },
  { id: "thailand", en: "Thailand", de: "Thailand", fr: "Thaïlande", es: "Tailandia", satz: { fr: "la Thaïlande" } },
  { id: "timor-leste", en: "Timor Leste", de: "Timor-Leste", fr: "Timor oriental", es: "Timor-Leste", satz: { fr: "le Timor oriental" } },
  { id: "togo", en: "Togo", de: "Togo", fr: "Togo", es: "Togo", satz: { fr: "le Togo" } },
  { id: "tokelau", en: "Tokelau", de: "Tokelau", fr: "Tokelau", es: "Tokelau" },
  { id: "tonga", en: "Tonga", de: "Tonga", fr: "Tonga", es: "Tonga", satz: { fr: "les Tonga" } },
  { id: "trinidad-and-tobago", en: "Trinidad and Tobago", de: "Trinidad und Tobago", fr: "Trinité-et-Tobago", es: "Trinidad y Tobago" },
  { id: "tunisia", en: "Tunisia", de: "Tunesien", fr: "Tunisie", es: "Túnez", satz: { fr: "la Tunisie" } },
  { id: "turkey", en: "Turkey", de: "Türkei", fr: "Turquie", es: "Turquía", satz: { de: "die Türkei", fr: "la Turquie" } },
  { id: "turkmenistan", en: "Turkmenistan", de: "Turkmenistan", fr: "Turkménistan", es: "Turkmenistán", satz: { fr: "le Turkménistan" } },
  { id: "turks-and-caicos-islands", en: "Turks and Caicos Islands", de: "Turks- und Caicosinseln", fr: "Îles Turques-et-Caïques", es: "Islas Turcas y Caicos", satz: { de: "die Turks- und Caicosinseln", en: "the Turks and Caicos Islands", fr: "les Îles Turques-et-Caïques" } },
  { id: "tuvalu", en: "Tuvalu", de: "Tuvalu", fr: "Tuvalu", es: "Tuvalu" },
  { id: "uganda", en: "Uganda", de: "Uganda", fr: "Ouganda", es: "Uganda", satz: { fr: "l’Ouganda" } },
  { id: "ukraine", en: "Ukraine", de: "Ukraine", fr: "Ukraine", es: "Ucrania", satz: { de: "die Ukraine", fr: "l’Ukraine" } },
  { id: "united-arab-emirates", en: "United Arab Emirates", de: "Vereinigte Arabische Emirate", fr: "Émirats arabes unis", es: "Emiratos Árabes Unidos", satz: { de: "die Vereinigten Arabischen Emirate", en: "the United Arab Emirates", fr: "les Émirats arabes unis" } },
  { id: "united-kingdom", en: "United Kingdom", de: "Vereinigtes Königreich", fr: "Royaume-Uni", es: "Reino Unido", satz: { de: "das Vereinigte Königreich", en: "the United Kingdom", fr: "le Royaume-Uni" } },
  { id: "uruguay", en: "Uruguay", de: "Uruguay", fr: "Uruguay", es: "Uruguay", satz: { fr: "l’Uruguay" } },
  { id: "us-virgin-islands", en: "US Virgin Islands", de: "Amerikanische Jungferninseln", fr: "Îles Vierges des États-Unis", es: "Islas Vírgenes de EE. UU.", satz: { de: "die Amerikanischen Jungferninseln", en: "the US Virgin Islands", fr: "les Îles Vierges des États-Unis" } },
  { id: "usa", en: "USA", de: "Vereinigte Staaten", fr: "États-Unis", es: "Estados Unidos", satz: { de: "die Vereinigten Staaten", en: "the USA", fr: "les États-Unis" } },
  { id: "uzbekistan", en: "Uzbekistan", de: "Usbekistan", fr: "Ouzbékistan", es: "Uzbekistán", satz: { fr: "l’Ouzbékistan" } },
  { id: "vanuatu", en: "Vanuatu", de: "Vanuatu", fr: "Vanuatu", es: "Vanuatu", satz: { fr: "le Vanuatu" } },
  { id: "vatican-city", en: "Vatican City", de: "Vatikanstadt", fr: "État de la Cité du Vatican", es: "Ciudad del Vaticano", satz: { de: "die Vatikanstadt", fr: "l’État de la Cité du Vatican" } },
  { id: "venezuela", en: "Venezuela", de: "Venezuela", fr: "Venezuela", es: "Venezuela", satz: { fr: "le Venezuela" } },
  { id: "vietnam", en: "Vietnam", de: "Vietnam", fr: "Viêt Nam", es: "Vietnam", satz: { fr: "le Viêt Nam" } },
  { id: "wales", en: "Wales", de: "Wales", fr: "Pays de Galles", es: "Gales", satz: { fr: "le Pays de Galles" } },
  { id: "wallis-and-futuna", en: "Wallis and Futuna", de: "Wallis und Futuna", fr: "Wallis-et-Futuna", es: "Wallis y Futuna" },
  { id: "western-sahara", en: "Western Sahara", de: "Westsahara", fr: "Sahara occidental", es: "Sáhara Occidental", satz: { de: "die Westsahara", fr: "le Sahara occidental" } },
  { id: "yemen", en: "Yemen", de: "Jemen", fr: "Yémen", es: "Yemen", satz: { de: "den Jemen", fr: "le Yémen" } },
  { id: "zambia", en: "Zambia", de: "Sambia", fr: "Zambie", es: "Zambia", satz: { fr: "la Zambie" } },
  { id: "zimbabwe", en: "Zimbabwe", de: "Simbabwe", fr: "Zimbabwe", es: "Zimbabue", satz: { fr: "le Zimbabwe" } },
  { id: "aland-islands", en: "Åland Islands", de: "Ålandinseln", fr: "Îles Åland", es: "Islas Aland", satz: { de: "die Ålandinseln", en: "the Åland Islands", fr: "les Îles Åland" } },
];

/**
 * Logo-Varianten, die es noch nicht gibt — im Shop zwei Kacheln "Bald verfügbar"
 * in der Signature-Reihe, mit derselben Warteliste wie die Länder. `en` ist auch
 * hier der Schlüssel der Warteliste.
 *
 * Seit 25.12.2026 sind beide Linien im Shop öffentlich; die Übersicht blendet eine
 * Kachel aus, sobald die Linie im Katalog steht (shop-by-country/page.tsx). Die zwei
 * Einträge bleiben als Rückfall: Stellt jemand die Produkte wieder auf privat, steht
 * hier von selbst wieder "Bald verfügbar" statt einer Lücke.
 */
export const LOGO_BALD: { en: string; bild: string }[] = [
  { en: 'Logo White', bild: '/wp-content/uploads/2026/07/onefam-card-white-logo-v2-opt.webp' },
  { en: 'Logo Pink', bild: '/wp-content/uploads/2026/08/onefam-card-logo-pink.webp' },
];

/**
 * Unter welchem Namen führt die Länder-Warteliste des Shops (Snippet 18) eine
 * Kategorie, die Produkte hat? Gebraucht seit 06.12.2026: Was gerade nicht zur
 * Vorbestellung offen ist, zeigt auf der Produktseite statt des Kaufknopfs den
 * Eintrag in die Warteliste (lib/shop/vorbestellung.ts).
 * Länder: der englische Name, wie auf der Wunschwand. Die Logo-Linien heissen
 * dort wie ihre Produkte — dieselbe Schreibweise wie "Logo White" und "Logo Pink" oben.
 */
const LINIEN_WARTELISTE: Record<string, string> = {
  'logo-black': 'Logo Black',
  'onefam-logo': 'OneFam Logo',
  // Seit 25.12.2026: Logo White und Logo Pink (Labis Ja am 25.12.2026). Die Einträge wirken erst,
  // wenn die Linie im Katalog des Shops steht; der Schlüssel ist derselbe wie zuvor bei den
  // Kacheln "Bald verfügbar" (LOGO_BALD) — wer sich dort eingetragen hat, steht auf derselben Liste.
  'logo-white': 'Logo White',
  'logo-pink': 'Logo Pink',
  // Seit 29.12.2026: Logo Gold (Labi). Eine Kachel "Bald verfügbar" gab es dafür nie; auch dieser Eintrag
  // wirkt erst, wenn die Linie im Katalog steht. Ohne ihn stünde auf den drei Produktseiten keine Warteliste.
  'logo-gold': 'Logo Gold',
};

export function wartelistenSchluessel(kategorie: string | null | undefined): string | null {
  if (!kategorie) return null;
  return LAENDER.find((l) => l.id === kategorie)?.en ?? LINIEN_WARTELISTE[kategorie] ?? null;
}
