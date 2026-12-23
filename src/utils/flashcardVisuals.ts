import fcActionVerbs from '../assets/images/fc_action_verbs_1798033813710.jpg';
import fcEducationStudy from '../assets/images/fc_education_study_1798033812179.jpg';
import fcFoodDrink from '../assets/images/fc_food_drink_1798033795563.jpg';
import fcHomeLiving from '../assets/images/fc_home_living_1798033795967.jpg';
import fcNatureWeather from '../assets/images/fc_nature_weather_1798033798796.jpg';
import fcPeopleHealth from '../assets/images/fc_people_health_1798033797169.jpg';
import fcShoppingMoney from '../assets/images/fc_shopping_money_1798033812352.jpg';
import fcSocietyCulture from '../assets/images/fc_society_culture_1798033819249.jpg';
import fcTechMedia from '../assets/images/fc_tech_media_1798033812135.jpg';
import fcTimeCalendar from '../assets/images/fc_time_calendar_1798033812753.jpg';
import fcTravelCity from '../assets/images/fc_travel_city_1798033797323.jpg';
import fcWorkEconomy from '../assets/images/fc_work_economy_1798033796161.jpg';
import { FlashcardItem } from '../types/academy';

export type FlashcardThemeId =
  | 'food'
  | 'home'
  | 'travel'
  | 'work'
  | 'nature'
  | 'people'
  | 'health'
  | 'education'
  | 'tech'
  | 'shopping'
  | 'time'
  | 'verbs'
  | 'society';

export interface FlashcardVisualMeta {
  themeId: FlashcardThemeId;
  themeLabel: string;
  imageUrl: string;
  glyph: string;
  secondaryGlyph?: string;
  posLabel: string;
  badgeColor: string;
  frameTint: string;
  articleGender: 'der' | 'die' | 'das' | null;
}

const THEME_CONFIG: Record<
  FlashcardThemeId,
  { label: string; image: string; badgeColor: string; frameTint: string; defaultGlyph: string }
> = {
  food: {
    label: 'Food & Drink',
    image: fcFoodDrink,
    badgeColor: 'bg-amber-600/90 text-white',
    frameTint: 'from-amber-950/10 via-transparent to-amber-950/40',
    defaultGlyph: '🍽️',
  },
  home: {
    label: 'Home & Objects',
    image: fcHomeLiving,
    badgeColor: 'bg-sky-700/90 text-white',
    frameTint: 'from-sky-950/10 via-transparent to-sky-950/40',
    defaultGlyph: '🏠',
  },
  travel: {
    label: 'City & Travel',
    image: fcTravelCity,
    badgeColor: 'bg-blue-700/90 text-white',
    frameTint: 'from-blue-950/10 via-transparent to-blue-950/40',
    defaultGlyph: '🚆',
  },
  work: {
    label: 'Work & Economy',
    image: fcWorkEconomy,
    badgeColor: 'bg-slate-800/90 text-white',
    frameTint: 'from-slate-950/10 via-transparent to-slate-950/40',
    defaultGlyph: '💼',
  },
  nature: {
    label: 'Nature & Weather',
    image: fcNatureWeather,
    badgeColor: 'bg-emerald-700/90 text-white',
    frameTint: 'from-emerald-950/10 via-transparent to-emerald-950/40',
    defaultGlyph: '🌿',
  },
  people: {
    label: 'People & Social',
    image: fcPeopleHealth,
    badgeColor: 'bg-teal-700/90 text-white',
    frameTint: 'from-teal-950/10 via-transparent to-teal-950/40',
    defaultGlyph: '👥',
  },
  health: {
    label: 'Health & Body',
    image: fcPeopleHealth,
    badgeColor: 'bg-rose-700/90 text-white',
    frameTint: 'from-rose-950/10 via-transparent to-rose-950/40',
    defaultGlyph: '🩺',
  },
  education: {
    label: 'Study & Language',
    image: fcEducationStudy,
    badgeColor: 'bg-indigo-700/90 text-white',
    frameTint: 'from-indigo-950/10 via-transparent to-indigo-950/40',
    defaultGlyph: '📚',
  },
  tech: {
    label: 'Tech & Media',
    image: fcTechMedia,
    badgeColor: 'bg-slate-700/90 text-white',
    frameTint: 'from-slate-950/10 via-transparent to-slate-950/40',
    defaultGlyph: '📱',
  },
  shopping: {
    label: 'Shopping & Money',
    image: fcShoppingMoney,
    badgeColor: 'bg-orange-700/90 text-white',
    frameTint: 'from-orange-950/10 via-transparent to-orange-950/40',
    defaultGlyph: '🛍️',
  },
  time: {
    label: 'Time & Planning',
    image: fcTimeCalendar,
    badgeColor: 'bg-sky-800/90 text-white',
    frameTint: 'from-sky-950/10 via-transparent to-sky-950/40',
    defaultGlyph: '⏰',
  },
  verbs: {
    label: 'Action Verb',
    image: fcActionVerbs,
    badgeColor: 'bg-teal-800/90 text-white',
    frameTint: 'from-teal-950/10 via-transparent to-teal-950/40',
    defaultGlyph: '⚡',
  },
  society: {
    label: 'Society & Culture',
    image: fcSocietyCulture,
    badgeColor: 'bg-stone-700/90 text-white',
    frameTint: 'from-stone-950/10 via-transparent to-stone-950/40',
    defaultGlyph: '🏛️',
  },
};

type WordRule = [RegExp, string, FlashcardThemeId];

// Ordered from specific German/English word stems to broader concepts
const WORD_VISUAL_RULES: WordRule[] = [
  // Food & Drinks
  [/\b(apfel|äpfel|apple)\b/i, '🍎', 'food'],
  [/\b(birne|pear)\b/i, '🍐', 'food'],
  [/\b(banane|banana)\b/i, '🍌', 'food'],
  [/\b(orange|orangen|apfelsine)\b/i, '🍊', 'food'],
  [/\b(zitrone|lemon)\b/i, '🍋', 'food'],
  [/\b(erdbeere|strawberry)\b/i, '🍓', 'food'],
  [/\b(traube|wein|grape|wine)\b/i, '🍷', 'food'],
  [/\b(tomate|tomato)\b/i, '🍅', 'food'],
  [/\b(karotte|möhre|carrot)\b/i, '🥕', 'food'],
  [/\b(kartoffel|potato)\b/i, '🥔', 'food'],
  [/\b(zwiebel|onion)\b/i, '🧅', 'food'],
  [/\b(salat|gemüse|vegetable|salad)\b/i, '🥗', 'food'],
  [/\b(obst|frucht|fruit)\b/i, '🧺', 'food'],
  [/\b(brot|brötchen|bäcker|bäckerei|bread|bakery)\b/i, '🥖', 'food'],
  [/\b(brezel|pretzel)\b/i, '🥨', 'food'],
  [/\b(kuchen|torte|cake|dessert)\b/i, '🍰', 'food'],
  [/\b(kekse|keks|cookie)\b/i, '🍪', 'food'],
  [/\b(schokolade|chocolate|süß)\b/i, '🍫', 'food'],
  [/\b(eis|ice cream)\b/i, '🍦', 'food'],
  [/\b(käse|cheese)\b/i, '🧀', 'food'],
  [/\b(ei|eier|egg)\b/i, '🥚', 'food'],
  [/\b(milch|milk)\b/i, '🥛', 'food'],
  [/\b(butter)\b/i, '🧈', 'food'],
  [/\b(fleisch|steak|wurst|meat|sausage)\b/i, '🍖', 'food'],
  [/\b(hähnchen|huhn|chicken)\b/i, '🍗', 'food'],
  [/\b(fisch|fish)\b/i, '🐟', 'food'],
  [/\b(suppe|soup|eintopf)\b/i, '🍲', 'food'],
  [/\b(reis|rice)\b/i, '🍚', 'food'],
  [/\b(nudel|nudeln|pasta|spaghetti)\b/i, '🍝', 'food'],
  [/\b(pizza)\b/i, '🍕', 'food'],
  [/\b(burger|sandwich)\b/i, '🥪', 'food'],
  [/\b(kaffee|café|coffee|espresso)\b/i, '☕', 'food'],
  [/\b(tee|tea)\b/i, '🍵', 'food'],
  [/\b(wasser|mineralwasser|water|trinken|drink)\b/i, '💧', 'food'],
  [/\b(saft|juice|getränk|apfelsaft)\b/i, '🧃', 'food'],
  [/\b(bier|beer)\b/i, '🍺', 'food'],
  [/\b(salz|pfeffer|gewürz|salt|pepper|spice)\b/i, '🧂', 'food'],
  [/\b(zucker|honig|sugar|honey)\b/i, '🍯', 'food'],
  [/\b(mahlzeit|essen|speise|gericht|meal|food|eat|abendessen|mittagessen)\b/i, '🍽️', 'food'],
  [/\b(frühstück|frühstücken|breakfast)\b/i, '🥐', 'food'],
  [/\b(restaurant|speisekarte|kellner|gast|menu|waiter|bestellen|order food)\b/i, '📋', 'food'],
  [/\b(kochen|koch|köchin|pfanne|topf|cook|chef)\b/i, '🍳', 'food'],
  [/\b(messer|gabel|löffel|besteck|knife|fork|spoon|teller|plate)\b/i, '🍴', 'food'],
  [/\b(flasche|bottle|glas|glass|tasse|cup)\b/i, '🥤', 'food'],

  // Home, Rooms & Everyday Objects
  [/\b(haus|eigenheim|gebäude|house|building)\b/i, '🏠', 'home'],
  [/\b(wohnung|apartment|flat|miete|mieter|vermieter|rent)\b/i, '🏢', 'home'],
  [/\b(zimmer|raum|wohnzimmer|room)\b/i, '🛋️', 'home'],
  [/\b(küche|kitchen|herd|ofen|stove|kühlschrank|fridge)\b/i, '🍳', 'home'],
  [/\b(schlafzimmer|bett|kissen|decke|bed|bedroom|schlafen|sleep)\b/i, '🛏️', 'home'],
  [/\b(bad|badezimmer|dusche|duschen|badewanne|bathroom|shower)\b/i, '🚿', 'home'],
  [/\b(toilette|wc|toilet)\b/i, '🚽', 'home'],
  [/\b(tisch|schreibtisch|table|desk)\b/i, '🪑', 'home'],
  [/\b(stuhl|sessel|sofa|couch|chair|armchair)\b/i, '🪑', 'home'],
  [/\b(lampe|licht|lamp|light|leuchten)\b/i, '💡', 'home'],
  [/\b(fenster|window|vorhang)\b/i, '🪟', 'home'],
  [/\b(tür|eingang|door|klingel)\b/i, '🚪', 'home'],
  [/\b(schlüssel|key)\b/i, '🔑', 'home'],
  [/\b(garten|balkon|terrasse|garden|balcony)\b/i, '🪴', 'home'],
  [/\b(heizung|wärme|heating|warm)\b/i, '🔥', 'home'],
  [/\b(müll|abfall|trash|garbage|recycl)\b/i, '♻️', 'home'],
  [/\b(waschen|wäsche|waschmaschine|wash|laundry|sauber|putzen|clean|aufräumen|tidy)\b/i, '🧺', 'home'],
  [/\b(spiegel|mirror|bürste|zahnbürste|seife|soap|handtuch)\b/i, '🪞', 'home'],
  [/\b(schrank|regal|möbel|wardrobe|shelf|furniture)\b/i, '🗄️', 'home'],
  [/\b(treppe|aufzug|fahrstuhl|stockwerk|stairs|elevator|floor)\b/i, '🪜', 'home'],
  [/\b(umzug|umziehen|kiste|move house)\b/i, '📦', 'home'],
  [/\b(nachbar|nachbarschaft|neighbor|neighbourhood)\b/i, '🏘️', 'home'],
  [/\b(werkzeug|hammer|reparieren|reparatur|repair|fix)\b/i, '🛠️', 'home'],
  [/\b(bild|foto|gemälde|picture|photo)\b/i, '🖼️', 'home'],

  // City, Travel & Vehicles
  [/\b(auto|wagen|pkw|car|parken|parkplatz|führerschein)\b/i, '🚗', 'travel'],
  [/\b(zug|bahn|s-bahn|u-bahn|ice|train|gleis|bahnhof|platform|station)\b/i, '🚆', 'travel'],
  [/\b(bus|haltestelle|bus stop)\b/i, '🚌', 'travel'],
  [/\b(fahrrad|rad|radfahren|bicycle|bike)\b/i, '🚲', 'travel'],
  [/\b(flugzeug|flug|fliegen|flughafen|flight|airport|plane)\b/i, '✈️', 'travel'],
  [/\b(schiff|boot|fähre|ship|boat|ferry)\b/i, '⛴️', 'travel'],
  [/\b(taxi|straßenbahn|tram)\b/i, '🚕', 'travel'],
  [/\b(koffer|gepäck|rucksack|tasche|suitcase|luggage|backpack|bag)\b/i, '🧳', 'travel'],
  [/\b(pass|reisepass|ausweis|visum|passport|id card|visa)\b/i, '🛂', 'travel'],
  [/\b(fahrkarte|ticket|fahrt|einsteigen|aussteigen|umsteigen)\b/i, '🎫', 'travel'],
  [/\b(hotel|übernachtung|rezeption|pension|hostel|ferienwohnung)\b/i, '🏨', 'travel'],
  [/\b(stadt|zentrum|innenstadt|altstadt|dorf|city|town|village)\b/i, '🏙️', 'travel'],
  [/\b(straße|weg|brücke|ampel|kreuzung|ecke|street|road|bridge|richtung|direction)\b/i, '🛣️', 'travel'],
  [/\b(karte|stadtplan|landkarte|map|compass|nord|süd|ost|west)\b/i, '🗺️', 'travel'],
  [/\b(reise|reisen|urlaub|ferien|ausflug|wanderung|travel|holiday|trip|vacation)\b/i, '🌍', 'travel'],
  [/\b(strand|meer|see|küste|beach|sea|lake|coast)\b/i, '🏖️', 'travel'],
  [/\b(berg|berge|gebirge|alpen|wandern|mountain|hike)\b/i, '⛰️', 'travel'],
  [/\b(kirche|rathaus|schloss|turm|sehenswürdigkeit|landmark|castle)\b/i, '🏰', 'travel'],
  [/\b(bank|post|amt|behörde|rathaus|bürgeramt|police|polizei|feuerwehr)\b/i, '🏛️', 'travel'],
  [/\b(verspätung|stau|delay|traffic|abfahrt|ankunft|departure|arrival)\b/i, '🚦', 'travel'],

  // Animals, Nature & Weather
  [/\b(sonne|sonnig|sun|sunny|sommer|summer)\b/i, '☀️', 'nature'],
  [/\b(regen|regnen|regenschirm|rain|umbrella)\b/i, '🌧️', 'nature'],
  [/\b(schnee|schneien|winter|eis|frost|snow)\b/i, '❄️', 'nature'],
  [/\b(wolke|bewölkt|nebel|cloud|fog)\b/i, '☁️', 'nature'],
  [/\b(gewitter|blitz|donner|sturm|storm|thunder|lightning)\b/i, '⛈️', 'nature'],
  [/\b(wind|windig|sturm|breeze)\b/i, '💨', 'nature'],
  [/\b(temperatur|grad|wetter|klima|weather|climate|hitze|kälte)\b/i, '🌡️', 'nature'],
  [/\b(frühling|blume|blühen|pflanze|flower|plant|spring)\b/i, '🌸', 'nature'],
  [/\b(herbst|blatt|blätter|autumn|fall|leaf)\b/i, '🍂', 'nature'],
  [/\b(baum|wald|park|tree|forest|woods)\b/i, '🌳', 'nature'],
  [/\b(hund|dog)\b/i, '🐕', 'nature'],
  [/\b(katze|cat)\b/i, '🐈', 'nature'],
  [/\b(vogel|bird|pferd|horse|tier|tiere|animal|pet)\b/i, '🐾', 'nature'],
  [/\b(fluss|river|wasserfall)\b/i, '🏞️', 'nature'],
  [/\b(erde|welt|planet|umwelt|natur|nachhaltig|energie|strom|environment|solar|ecology)\b/i, '🌱', 'nature'],

  // Shopping, Clothes & Money
  [/\b(geld|euro|cent|preis|gehalt|lohn|einkommen|kosten|bezahlen|zahlen|pay|money|salary|price|sparen|save)\b/i, '💶', 'shopping'],
  [/\b(münze|schein|wechselgeld|kasse|rechnung|quittung|bill|receipt|cash|bar)\b/i, '🧾', 'shopping'],
  [/\b(karte|kreditkarte|konto|bank|überweisung|überweisen|credit card|account)\b/i, '💳', 'shopping'],
  [/\b(supermarkt|markt|geschäft|laden|kaufhaus|einkaufen|kaufen|shopping|buy|shop|store)\b/i, '🛒', 'shopping'],
  [/\b(tasche|tüte|einkaufstasche|paket|lieferung|package|delivery)\b/i, '🛍️', 'shopping'],
  [/\b(kleidung|kleid|mode|anzug|dress|clothes|fashion)\b/i, '👗', 'shopping'],
  [/\b(jacke|mantel|jacket|coat)\b/i, '🧥', 'shopping'],
  [/\b(hemd|bluse|t-shirt|pullover|shirt|sweater)\b/i, '👕', 'shopping'],
  [/\b(hose|jeans|pants|trousers)\b/i, '👖', 'shopping'],
  [/\b(schuh|schuhe|stiefel|shoe|shoes|boot)\b/i, '👟', 'shopping'],
  [/\b(hut|mütze|schal|brille|glasses|hat|scarf)\b/i, '🧢', 'shopping'],
  [/\b(geschenk|schenken|gift|present|rabatt|angebot|sale|discount|billig|teuer)\b/i, '🎁', 'shopping'],
  [/\b(umtausch|größe|kassenbon|return|size|verkauf|verkäufer)\b/i, '🏷️', 'shopping'],

  // Health, Body & Sport
  [/\b(arzt|ärztin|doktor|praxis|krankenhaus|klinik|doctor|hospital|clinic|patient)\b/i, '🩺', 'health'],
  [/\b(apotheke|medikament|tablette|rezept|pharmacy|medicine|pill)\b/i, '💊', 'health'],
  [/\b(krank|krankheit|fieber|grippe|erkältung|husten|schmerz|kopfschmerz|ill|sick|pain|fever)\b/i, '🤒', 'health'],
  [/\b(gesund|gesundheit|wohlbefinden|health|wellness|fit)\b/i, '💚', 'health'],
  [/\b(herz|heart|blut|blood)\b/i, '❤️', 'health'],
  [/\b(auge|augen|eye|ohr|ohren|ear|nase|mund|zahn|zähne|tooth|dentist|kopf|head|hand|arm|bein|fuß|rücken|bauch|body|körper)\b/i, '🧍', 'health'],
  [/\b(sport|fußball|football|soccer|ball|tennis|fitness|training|gym)\b/i, '⚽', 'health'],
  [/\b(schwimmen|schwimmbad|pool|swim)\b/i, '🏊', 'health'],
  [/\b(laufen|joggen|rennen|run|walk|spazieren)\b/i, '🏃', 'health'],
  [/\b(notfall|unfall|krankenwagen|hilfe|emergency|accident|ambulance)\b/i, '🚑', 'health'],
  [/\b(stress|pause|entspannen|ruhe|schlaf|relax|rest|yoga)\b/i, '🧘', 'health'],

  // Time & Calendar
  [/\b(uhr|uhrzeit|stunde|minute|sekunde|zeit|pünktlich|spät|früh|clock|hour|time|late|early)\b/i, '⏰', 'time'],
  [/\b(tag|heute|morgen|gestern|übermorgen|woche|wochenende|monat|jahr|datum|kalender|termin|day|today|tomorrow|yesterday|week|month|year|appointment|calendar)\b/i, '📅', 'time'],
  [/\b(montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|januar|februar|märz|april|mai|juni|juli|august|september|oktober|november|dezember)\b/i, '🗓️', 'time'],
  [/\b(morgen|vormittag|mittag|nachmittag|abend|nacht|morning|afternoon|evening|night|mitternacht)\b/i, '🌅', 'time'],
  [/\b(zukunft|vergangenheit|gegenwart|future|past|present|anfang|ende|beginn|dauer|duration)\b/i, '⏳', 'time'],
  [/\b(geburtstag|feiertag|fest|party|jubiläum|birthday|celebration)\b/i, '🎂', 'time'],

  // Technology, Communication & Media
  [/\b(handy|smartphone|telefon|telefonieren|anrufen|nummer|phone|call)\b/i, '📱', 'tech'],
  [/\b(computer|laptop|pc|tastatur|bildschirm|software|programm|datei|passwort|digital|internet|wlan|online)\b/i, '💻', 'tech'],
  [/\b(e-mail|mail|nachricht|sms|brief|postkarte|absender|empfänger|message|letter|email)\b/i, '✉️', 'tech'],
  [/\b(kamera|foto|video|film|kino|fernseher|fernsehen|tv|movie|cinema|camera)\b/i, '🎬', 'tech'],
  [/\b(musik|radio|lied|kopfhörer|konzert|gitarre|klavier|music|song|headphones)\b/i, '🎧', 'tech'],
  [/\b(zeitung|zeitschrift|artikel|nachrichten|media|medien|news|newspaper|journal)\b/i, '📰', 'tech'],
  [/\b(forschung|wissenschaft|technik|maschine|gerät|roboter|daten|science|research|device|data|ki)\b/i, '🔬', 'tech'],

  // Education, Books & Language
  [/\b(buch|bücher|roman|wörterbuch|heft|bibliothek|book|library|notebook)\b/i, '📖', 'education'],
  [/\b(schule|klasse|universität|uni|studium|student|kurs|unterricht|deutschkurs|school|university|course|class)\b/i, '🎓', 'education'],
  [/\b(lehrer|lehrerin|professor|dozent|schüler|teacher|pupil)\b/i, '🧑‍🏫', 'education'],
  [/\b(prüfung|test|klausur|hausaufgabe|aufgabe|übung|note|zertifikat|exam|homework|grade|certificate)\b/i, '📝', 'education'],
  [/\b(stift|kuli|bleistift|papier|seite|tafel|pen|pencil|paper|schreiben|write)\b/i, '✍️', 'education'],
  [/\b(sprache|wort|vokabel|satz|grammatik|frage|antwort|aussprache|language|word|question|answer|lesen|read)\b/i, '💬', 'education'],
  [/\b(wissen|lernen|studieren|erklären|verstehen|denken|idee|lösung|learn|study|understand|explain|idea|solution)\b/i, '💡', 'education'],

  // Work, Career & Economy
  [/\b(arbeit|arbeiten|beruf|job|stelle|firma|unternehmen|büro|arbeitsplatz|work|office|company|career)\b/i, '💼', 'work'],
  [/\b(chef|chefin|kollege|kollegin|mitarbeiter|team|kunde|kundin|boss|colleague|customer|client)\b/i, '🤝', 'work'],
  [/\b(bewerbung|lebenslauf|vorstellungsgespräch|vertrag|kündigung|praktikum|ausbildung|application|resume|contract|interview)\b/i, '📄', 'work'],
  [/\b(besprechung|meeting|konferenz|projekt|plan|ziel|erfolg|ergebnis|bericht|präsentation|project|report|chart|statist)\b/i, '📊', 'work'],
  [/\b(wirtschaft|markt|steuer|zins|bank|kredit|firma|handel|industrie|export|import|economy|tax|trade|budget|invest)\b/i, '📈', 'work'],
  [/\b(formular|antrag|dokument|unterschrift|ausfüllen|anmeldung|bescheinigung|form|document|signature)\b/i, '🗂️', 'work'],
  [/\b(überstunde|teilzeit|vollzeit|homeoffice|urlaubstag|rente|versicherung|insurance|pension)\b/i, '🏢', 'work'],

  // People, Family & Emotions
  [/\b(familie|eltern|mutter|vater|mama|papa|kind|kinder|sohn|tochter|bruder|schwester|oma|opa|ehemann|ehefrau|partner|family|parent|child|brother|sister)\b/i, '👨‍👩‍👧', 'people'],
  [/\b(freund|freundin|freundschaft|bekannte|friend|friendship|hochzeit|liebe|love|wedding|heiraten)\b/i, '❤️', 'people'],
  [/\b(frau|mann|mensch|person|leute|erwachsene|jugendliche|baby|woman|man|person|people)\b/i, '🧑‍🤝‍🧑', 'people'],
  [/\b(begrüßung|hallo|tschüss|abschied|danke|bitte|entschuldigung|greeting|hello|goodbye|thanks|sorry|vorstellen)\b/i, '👋', 'people'],
  [/\b(glücklich|freude|froh|lachen|spaß|zufrieden|happy|glad|smile|laugh|fun|super|toll|gut|prima)\b/i, '😊', 'people'],
  [/\b(traurig|enttäuscht|sorge|angst|müde|erschöpft|sad|worried|tired|fear|stress)\b/i, '😟', 'people'],
  [/\b(wütend|ärger|ärgern|streit|konflikt|problem|fehler|angry|argument|conflict|problem|mistake)\b/i, '⚠️', 'people'],
  [/\b(meinung|ansicht|glaube|hoffnung|wunsch|gefühl|emotion|vertrauen|respekt|opinion|hope|wish|feeling|trust)\b/i, '💭', 'people'],

  // Society, Law & Culture
  [/\b(politik|staat|regierung|wahl|gesetz|recht|gericht|demokratie|bürger|steuer|gesellschaft|politics|law|election|society|citizen)\b/i, '⚖️', 'society'],
  [/\b(kultur|museum|theater|kunst|ausstellung|geschichte|tradition|religion|verein|culture|museum|art|history|theater)\b/i, '🎭', 'society'],
  [/\b(freiheit|frieden|sicherheit|gleichberechtigung|gerechtigkeit|responsibility|verantwortung|freedom|peace|safety)\b/i, '🕊️', 'society'],

  // Common Verbs (fallback when noun/topic rules didn't match)
  [/\b(gehen|laufen|spazieren|kommen|abholen|besuchen|go|walk|come|visit)\b/i, '🚶', 'verbs'],
  [/\b(fahren|reisen|drive|ride|travel)\b/i, '🚗', 'verbs'],
  [/\b(sprechen|reden|sagen|erzählen|diskutieren|talk|speak|say|discuss|unterhalten)\b/i, '🗣️', 'verbs'],
  [/\b(hören|zuhören|listen|hear)\b/i, '👂', 'verbs'],
  [/\b(sehen|schauen|gucken|beobachten|suchen|finden|see|look|watch|find|search)\b/i, '👀', 'verbs'],
  [/\b(geben|bekommen|nehmen|bringen|schicken|holen|tragen|give|get|take|bring|send|carry)\b/i, '🤲', 'verbs'],
  [/\b(helfen|unterstützen|retten|help|support)\b/i, '🤝', 'verbs'],
  [/\b(öffnen|schließen|aufmachen|zumachen|open|close)\b/i, '🚪', 'verbs'],
  [/\b(beginnen|anfangen|starten|enden|aufhören|start|begin|stop|finish)\b/i, '▶️', 'verbs'],
  [/\b(warten|bleiben|aufstehen|sitzen|stehen|liegen|wait|stay|get up|sit|stand)\b/i, '🧍', 'verbs'],
  [/\b(bauen|machen|tun|schaffen|herstellen|entwickeln|build|make|create|develop)\b/i, '🔨', 'verbs'],
  [/\b(gewinnen|verlieren|feiern|win|lose|celebrate)\b/i, '🏆', 'verbs'],
  [/\b(vergessen|erinnern|merken|forget|remember)\b/i, '🧠', 'verbs'],
  [/\b(versprechen|zustimmen|ablehnen|vorschlagen|entscheiden|agree|decide|suggest|promise)\b/i, '✅', 'verbs'],
  [/\b(vergleichen|wählen|prüfen|kontrollieren|compare|choose|check)\b/i, '🔍', 'verbs'],
  [/\b(ändern|wechseln|verbessern|change|improve)\b/i, '🔄', 'verbs'],
];

function detectThemeFromHint(card: FlashcardItem): FlashcardThemeId {
  const hay = `${card.deck} ${card.hint || ''}`.toLowerCase();
  if (/food|drink|restaurant|kitchen|bak|grocer|meal/.test(hay)) return 'food';
  if (/home|living|hous|apartment|furniture|routine|neighborhood/.test(hay)) return 'home';
  if (/travel|city|transport|holiday|airport|hotel|direction/.test(hay)) return 'travel';
  if (/weather|nature|environment|climate|season|animal/.test(hay)) return 'nature';
  if (/health|wellbeing|body|sport|doctor|hospital|medical/.test(hay)) return 'health';
  if (/shop|service|finance|money|cloth/.test(hay)) return 'shopping';
  if (/time|calendar|planning|appointment/.test(hay)) return 'time';
  if (/tech|media|science|communication|phone|email/.test(hay)) return 'tech';
  if (/education|study|school|language|sprechen|schreiben|telc|preposition/.test(hay)) return 'education';
  if (/work|career|economy|bureaucracy|job|office|business/.test(hay)) return 'work';
  if (/society|politics|culture|psychology|law|media/.test(hay)) return 'society';
  if (/people|family|social|feeling|emotion|greeting|personal/.test(hay)) return 'people';
  if (/verb/.test(hay)) return 'verbs';
  return 'education';
}

function detectArticleGender(card: FlashcardItem): 'der' | 'die' | 'das' | null {
  const backMatch = card.back.trim().match(/^(der|die|das)\s+/i);
  if (backMatch) return backMatch[1].toLowerCase() as 'der' | 'die' | 'das';
  const frontMatch = card.front.trim().match(/^(der|die|das)\s+/i);
  if (frontMatch) return frontMatch[1].toLowerCase() as 'der' | 'die' | 'das';
  return null;
}

function detectPosLabel(card: FlashcardItem): string {
  if (card.deck === 'TELC Schreiben & Sprechen') return 'TELC Phrase';
  if (card.deck === 'Prepositions & Cases') return 'Grammar Rule';
  if (card.deck === 'der / die / das Gender Drill') return 'Noun';
  if (card.deck === 'Verbs & Past Forms') return 'Verb';
  const hint = (card.hint || '').toLowerCase();
  if (hint.startsWith('noun')) return 'Noun';
  if (hint.startsWith('prep')) return 'Verb / Prep';
  if (card.back.trim().toLowerCase().startsWith('to ')) return 'Verb';
  if (/^(der|die|das)\s+/i.test(card.front.trim())) return 'Noun';
  if (card.front.includes('...')) return 'Phrase';
  return 'Vocabulary';
}

export function getFlashcardVisual(card: FlashcardItem): FlashcardVisualMeta {
  const searchText = `${card.front} ${card.back} ${card.hint || ''}`;
  let matchedGlyph: string | null = null;
  let matchedTheme: FlashcardThemeId | null = null;

  // Prefer matching cleaned German term & English gloss first
  const coreText = `${card.front.replace(/^(___|der|die|das)\s+/i, '')} ${card.back.split('·')[0].split('(')[0]}`;
  for (const [regex, glyph, theme] of WORD_VISUAL_RULES) {
    if (regex.test(coreText)) {
      matchedGlyph = glyph;
      matchedTheme = theme;
      break;
    }
  }

  // Fallback: also check hint/example keywords
  if (!matchedGlyph) {
    for (const [regex, glyph, theme] of WORD_VISUAL_RULES) {
      if (regex.test(searchText)) {
        matchedGlyph = glyph;
        matchedTheme = theme;
        break;
      }
    }
  }

  const themeId = matchedTheme || detectThemeFromHint(card);
  const cfg = THEME_CONFIG[themeId];
  const posLabel = detectPosLabel(card);
  const articleGender = detectArticleGender(card);

  return {
    themeId,
    themeLabel: cfg.label,
    imageUrl: cfg.image,
    glyph: matchedGlyph || cfg.defaultGlyph,
    posLabel,
    badgeColor: cfg.badgeColor,
    frameTint: cfg.frameTint,
    articleGender,
  };
}
