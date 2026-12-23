import { ListeningActivity } from '../types/academy';

type ListeningTuple = [
  title: string,
  situation: string,
  speakers: string,
  lines: [speaker: string, de: string, en: string][],
  vocab: [word: string, meaning: string][],
  q1: [question: string, options: string[], correctIndex: number, explanation: string],
  q2: [question: string, options: string[], correctIndex: number, explanation: string],
];

const B1_LISTENING_SEEDS: ListeningTuple[] = [
  ['Diskussion: Vier-Tage-Woche', 'Radio debate on introducing a four-day workweek', 'Moderator · Expertin', [
    ['Moderator', 'Immer mehr Unternehmen testen die Vier-Tage-Woche. Ist das realistisch für alle Branchen?', 'More and more companies test the four-day week. Is that realistic for all industries?'],
    ['Expertin', 'In Büros lässt sich Produktivität oft bündeln, doch in Pflege und Gastronomie stößt das Modell an Grenzen, wenn zusätzliches Personal fehlt.', 'In offices productivity can often be bundled, but in care and gastronomy the model hits limits when extra staff is missing.'],
  ], [['bündeln', 'to consolidate'], ['an Grenzen stoßen', 'to reach limits']],
    ['Wo funktioniert das Modell laut Expertin leichter?', ['In der Pflege', 'In Büros', 'In der Gastronomie'], 1, 'She notes office work can bundle productivity more easily.'],
    ['Was fehlt oft in Pflege und Gastronomie?', ['Computer', 'Zusätzliches Personal', 'Flexible Zeiten'], 1, 'Shortage of additional staff is the obstacle.']],

  ['Bürgerbeteiligung: Fahrradwege', 'City council spokesperson explaining new bike lanes', 'Sprecherin', [
    ['Sprecherin', 'Obwohl manche Händler weniger Parkplätze befürchten, zeigen Studien aus Nachbarstädten, dass mehr Radverkehr sogar zu höheren Umsätzen führt.', 'Although some merchants fear fewer parking spaces, studies from neighboring cities show more bike traffic actually leads to higher revenues.'],
    ['Sprecherin', 'Bis zum Sommer sollen deshalb drei Hauptstraßen sichere Radspuren erhalten.', 'Therefore three main streets should receive safe bike lanes by summer.'],
  ], [['befürchten', 'to fear'], ['der Umsatz', 'revenue / turnover']],
    ['Was befürchten manche Händler?', ['Zu hohe Steuern', 'Weniger Parkplätze', 'Lärm am Abend'], 1, 'Merchants worry about fewer parking spots.'],
    ['Was belegen Studien laut Sprecherin?', ['Weniger Kunden', 'Höhere Umsätze durch Radverkehr', 'Mehr Staus'], 1, 'More cycling correlates with higher sales.']],

  ['Podcast: Sprachen im Erwachsenenalter', 'Language coach discussing learning habits', 'Host · Coach', [
    ['Host', 'Stimmt es, dass Erwachsene viel schlechter neue Sprachen lernen als Kinder?', 'Is it true adults learn new languages much worse than children?'],
    ['Coach', 'Nicht unbedingt. Kinder imitieren intuitiver, aber Erwachsene verstehen Grammatikstrukturen schneller und können gezielt Strategien einsetzen.', 'Not necessarily. Kids imitate more intuitively, yet adults grasp grammar structures faster and can apply targeted strategies.'],
  ], [['nicht unbedingt', 'not necessarily'], ['gezielt', 'targeted']],
    ['Welchen Vorteil haben Erwachsene beim Lernen?', ['Mehr Freizeit', 'Schnelleres Verstehen von Grammatikstrukturen', 'Bessere Aussprache ohne Übung'], 1, 'Adults understand structures faster and use strategies.'],
    ['Was können Kinder besonders gut?', ['Regeln auswendig lernen', 'Intuitiv imitieren', 'Texte übersetzen'], 1, '„Kinder imitieren intuitiver“.']],

  ['Kundenbeschwerde am Telefon', 'Resolving an overcharged phone invoice', 'Kundin · Berater', [
    ['Kundin', 'Meine letzte Handyrechnung ist doppelt so hoch wie üblich, obwohl ich das Paket gar nicht geändert habe.', 'My last phone bill is twice as high as usual, although I did not change the plan at all.'],
    ['Berater', 'Ich prüfe das sofort. Tatsächlich wurde versehentlich ein Auslands-Tarif zweimal berechnet. Sie erhalten den Differenzbetrag als Gutschrift auf der nächsten Rechnung.', 'I will check immediately. Indeed an international tariff was accidentally billed twice. You receive the difference as credit on the next bill.'],
  ], [['versehentlich', 'accidentally'], ['die Gutschrift', 'credit note']],
    ['Warum war die Rechnung zu hoch?', ['Neues Handy', 'Auslands-Tarif doppelt berechnet', 'Zu viele SMS'], 1, 'Accidentally billed twice.'],
    ['Wie wird das Problem gelöst?', ['Kündigung', 'Gutschrift auf der nächsten Rechnung', 'Keine Erstattung'], 1, 'Refunded as credit on the next bill.']],

  ['Interview: Nachhaltiges Reisen', 'Travel journalist discussing rail vs. short flights', 'Reporter · Autorin', [
    ['Reporter', 'Warum entscheidest du dich bei Europareisen immer öfter für den Nachtzug?', 'Why do you choose the night train more and more for European trips?'],
    ['Autorin', 'Man spart sich nicht nur eine Hotelübernachtung und lange Sicherheitskontrollen, sondern senkt auch den eigenen CO2-Fußabdruck erheblich.', 'You save not only a hotel night and long security checks, but also cut your CO2 footprint considerably.'],
  ], [['die Übernachtung', 'overnight stay'], ['erheblich', 'considerably']],
    ['Welchen praktischen Vorteil nennt die Autorin?', ['Günstige Flüge', 'Keine Hotelübernachtung und Kontrollen nötig', 'Schneller als 800 km/h'], 1, 'Saves a hotel night and airport security checks.'],
    ['Welchen Umweltvorteil hat der Nachtzug?', ['Mehr Plastik', 'Deutlich kleinerer CO2-Fußabdruck', 'Weniger Passagiere'], 1, 'Significantly lowers carbon footprint.']],

  ['Arbeitsmeeting: Projektplan', 'Project manager adjusting a launch deadline', 'Projektleiter · Team', [
    ['Projektleiter', 'Da zwei Entwickler krankheitsbedingt ausgefallen sind, verschieben wir den Starttermin um zehn Tage.', 'Since two developers were out sick, we are postponing the launch date by ten days.'],
    ['Projektleiter', 'Dafür gewinnen wir ausreichend Zeit für gründliche Tests, bevor das Produkt an die Kunden geht.', 'In return we gain enough time for thorough testing before the product goes to customers.'],
  ], [['krankheitsbedingt', 'due to illness'], ['gründlich', 'thorough']],
    ['Warum wird der Start verschoben?', ['Zu wenig Budget', 'Zwei Entwickler sind krank', 'Kunde hat abgesagt'], 1, 'Out sick.'],
    ['Wofür nutzt das Team die zusätzliche Zeit?', ['Urlaub', 'Gründliche Tests', 'Marketing'], 1, 'Thorough testing before launch.']],

  ['Wohnungsmarkt in Großstädten', 'Economist commenting on rising urban rents', 'Journalistin · Ökonom', [
    ['Journalistin', 'Warum steigen die Mieten in den Innenstädten seit Jahren so stark?', 'Why have inner-city rents been rising so strongly for years?'],
    ['Ökonom', 'Es ziehen deutlich mehr Menschen in Ballungsräume, während gleichzeitig zu wenig bezahlbarer Wohnraum neu gebaut wird. Viele Familien weichen daher ins Umland aus.', 'Far more people move into metropolitan areas while too little affordable housing is built. Many families therefore move to surrounding areas.'],
  ], [['bezahlbarer Wohnraum', 'affordable housing'], ['ausweichen auf', 'to shift/move to']],
    ['Welche Hauptursache nennt der Ökonom?', ['Zu viele Hotels', 'Hohe Nachfrage bei zu wenig Neubau', 'Niedrige Zinsen'], 1, 'High demand combined with too little new affordable housing.'],
    ['Wie reagieren viele Familien?', ['Sie kaufen Schlösser', 'Sie ziehen ins Umland', 'Sie bleiben im Hotel'], 1, 'Many shift to the surrounding suburbs/Umland.']],

  ['Digitalisierung im Klassenzimmer', 'Teacher reflecting on tablets in schools', 'Lehrer', [
    ['Lehrer', 'Tablets motivieren Schülerinnen und Schüler enorm, aber ohne klare Regeln lenken sie genauso schnell ab.', 'Tablets motivate students enormously, yet without clear rules they distract just as quickly.'],
    ['Lehrer', 'Entscheidend ist deshalb, digitale Medien sinnvoll mit klassischen Gesprächen und Gruppenarbeit zu kombinieren.', 'Therefore it is crucial to combine digital media sensibly with classic discussions and group work.'],
  ], [['ablenken', 'to distract'], ['entscheidend', 'crucial']],
    ['Welches Risiko erwähnt der Lehrer?', ['Zu wenig Strom', 'Schnelle Ablenkung ohne Regeln', 'Schlechter Klang'], 1, 'Distraction without clear rules.'],
    ['Was ist laut Lehrer entscheidend?', ['Nur noch Tablets nutzen', 'Digitale Medien und klassische Arbeit kombinieren', 'Smartphones verbieten'], 1, 'Combining digital tools with discussion and group work.']],

  ['Verbrauchertipp: Online-Verträge', 'Consumer protection adviser explaining cancellation rules', 'Beraterin', [
    ['Beraterin', 'Nach Ablauf der Mindestvertragslaufzeit dürfen Abo-Verträge heute monatlich gekündigt werden. Niemand muss mehr ein weiteres Jahr warten.', 'After the minimum contract term expires, subscription contracts may now be cancelled monthly. Nobody has to wait another year.'],
    ['Beraterin', 'Achten Sie trotzdem darauf, eine Bestätigung schriftlich zu speichern.', 'Still make sure to save a confirmation in writing.'],
  ], [['die Mindestvertragslaufzeit', 'minimum contract period'], ['speichern', 'to save']],
    ['Wie oft darf man nach der Mindestlaufzeit kündigen?', ['Einmal pro Jahr', 'Monatlich', 'Nur alle 6 Monate'], 1, 'Monthly cancellation is allowed.'],
    ['Was empfiehlt die Beraterin unbedingt?', ['Anrufen statt schreiben', 'Bestätigung schriftlich speichern', 'Vertrag verlängern'], 1, 'Save the confirmation in writing.']],

  ['Ernährung im Arbeitsalltag', 'Nutritionist speaking about office lunches', 'Moderator · Ernährungsberater', [
    ['Moderator', 'Viele essen mittags nur schnell ein Brötchen vor dem Bildschirm. Ist das schlimm?', 'Many just quickly eat a roll in front of the screen at noon. Is that bad?'],
    ['Ernährungsberater', 'Wer nebenbei isst, merkt oft nicht, wann er satt ist. Eine echte Pause von zwanzig Minuten mit frischem Gemüse hält nachmittags deutlich länger fit.', 'Those who eat on the side often do not notice when full. A real 20-minute break with fresh vegetables keeps you fit much longer in the afternoon.'],
  ], [['nebenbei', 'on the side / multitasking'], ['satt', 'full (not hungry)']],
    ['Was passiert laut Berater beim Essen am Bildschirm?', ['Man spart zu viel Geld', 'Man merkt nicht, wann man satt ist', 'Es schmeckt besser'], 1, 'People miss their fullness cues.'],
    ['Wie lange sollte eine echte Pause dauern?', ['5 Minuten', '20 Minuten', '90 Minuten'], 1, 'A real 20-minute break.']],

  ['Mietrecht: Heizung defekt', 'Tenant adviser explaining rent reduction steps', 'Jurist', [
    ['Jurist', 'Wenn die Heizung im Winter ausfällt, müssen Sie den Vermieter umgehend schriftlich informieren und eine angemessene Frist setzen.', 'If the heating fails in winter, you must promptly inform the landlord in writing and set a reasonable deadline.'],
    ['Jurist', 'Erst wenn nichts unternommen wird, sollte man über eine Mietminderung nachdenken.', 'Only if nothing is done should one consider a rent reduction.'],
  ], [['umgehend', 'promptly'], ['die Mietminderung', 'rent reduction']],
    ['Was ist der allererste Schritt bei einer defekten Heizung?', ['Sofort nicht zahlen', 'Vermieter schriftlich informieren und Frist setzen', 'Ausziehen'], 1, 'Prompt written notice with a reasonable deadline.'],
    ['Wann kommt eine Mietminderung infrage?', ['Sofort am ersten Tag', 'Erst wenn der Vermieter nichts unternimmt', 'Niemals'], 1, 'Only if no action follows.']],

  ['Ehrenamt und Karriere', 'HR director on volunteering in CVs', 'Personalleiterin', [
    ['Personalleiterin', 'Ein ehrenamtliches Engagement zeigt uns sofort, dass jemand Verantwortung übernimmt und teamfähig ist.', 'Volunteering shows us immediately that someone takes responsibility and is a team player.'],
    ['Personalleiterin', 'Gerade bei Berufseinsteigern macht das oft den entscheidenden Unterschied zwischen zwei ähnlichen Bewerbungen.', 'Especially for career starters that often makes the decisive difference between two similar applications.'],
  ], [['Verantwortung übernehmen', 'take responsibility'], ['teamfähig', 'team player']],
    ['Was zeigt Ehrenamt laut Personalleiterin?', ['Nur Hobbys', 'Verantwortung und Teamfähigkeit', 'Lust auf Urlaub'], 1, 'Responsibility and teamwork.'],
    ['Für wen ist es besonders hilfreich?', ['Rentner', 'Berufseinsteiger', 'Nur Chefs'], 1, 'Career starters.']],

  ['Klima und Stadtbäume', 'Urban planner presenting greening projects', 'Stadtplanerin', [
    ['Stadtplanerin', 'Ein einziger großer Baum kann im Hochsommer die Temperatur auf einem Platz um mehrere Grad senken.', 'A single large tree can lower the temperature on a square by several degrees in midsummer.'],
    ['Stadtplanerin', 'Deshalb ersetzen wir versiegelte Asphaltflächen schrittweise durch Grünstreifen und Schattenplätze.', 'That is why we gradually replace sealed asphalt surfaces with green strips and shaded spots.'],
  ], [['senken', 'to lower'], ['schrittweise', 'gradually']],
    ['Welchen Effekt haben Bäume auf Stadtplätze?', ['Mehr Schatten und tiefere Temperaturen', 'Höhere Mieten', 'Mehr Wind'], 0, 'Lowering temperatures significantly in summer.'],
    ['Was wird schrittweise ersetzt?', ['Spielplätze', 'Versiegelte Asphaltflächen', 'Brücken'], 1, 'Asphalt surfaces replaced by green strips.']],

  ['Studium oder Ausbildung?', 'Career counselor comparing university and dual training', 'Berater', [
    ['Berater', 'Viele Jugendliche denken, nur ein Studium führe zu Erfolg. Dabei bietet die duale Ausbildung in Deutschland früh praktische Erfahrung und ein festes Einkommen.', 'Many youth think only university leads to success. Yet dual vocational training in Germany offers early practical experience and steady income.'],
    ['Berater', 'Entscheidend ist, ob man lieber theoretisch forscht oder direkt in der Praxis anpackt.', 'What matters is whether you prefer theoretical research or hands-on practice.'],
  ], [['die duale Ausbildung', 'dual vocational training'], ['anpacken', 'to tackle / get hands-on']],
    ['Was bietet eine duale Ausbildung?', ['Nur Theorie', 'Praxiserfahrung und festes Einkommen', 'Keine Prüfungen'], 1, 'Early practical experience plus steady pay.'],
    ['Wovon sollte die Wahl abhängen?', ['Vom Freundeskreis', 'Ob man Theorie oder Praxis bevorzugt', 'Vom Wetter'], 1, 'Preference for theory vs. practical work.']],

  ['Umgang mit Stress im Beruf', 'Psychologist giving tips against burnout', 'Psychologin', [
    ['Psychologin', 'Ständige Erreichbarkeit per E-Mail auch am Wochenende verhindert echte Erholung.', 'Constant availability by email even on weekends prevents real recovery.'],
    ['Psychologin', 'Legen Sie feste Offline-Zeiten fest — das steigert langfristig sowohl Ihre Gesundheit als auch die Qualität Ihrer Arbeit.', 'Set fixed offline hours — in the long run that boosts both your health and the quality of your work.'],
  ], [['die Erreichbarkeit', 'availability'], ['langfristig', 'in the long run']],
    ['Was verhindert laut Psychologin echte Erholung?', ['Sport', 'Ständige Erreichbarkeit am Wochenende', 'Lesen'], 1, 'Checking emails constantly on weekends.'],
    ['Was bewirken feste Offline-Zeiten?', ['Weniger Lohn', 'Bessere Gesundheit und Arbeitsqualität', 'Mehr Stress'], 1, 'Boosts both health and work quality.']],

  ['Carsharing als Alternative', 'Interview with a young city resident about giving up a car', 'Interviewer · Lukas', [
    ['Interviewer', 'Vermisst du dein eigenes Auto im Alltag?', 'Do you miss your own car in daily life?'],
    ['Lukas', 'Überhaupt nicht. Zur Arbeit fahre ich mit der U-Bahn, und für große Einkäufe nutze ich zweimal im Monat Carsharing. Ich spare dadurch fast dreihundert Euro monatlich.', 'Not at all. I take the subway to work and use carsharing twice a month for big shopping. That saves me nearly 300 euros a month.'],
  ], [['überhaupt nicht', 'not at all'], ['dadurch', 'thereby']],
    ['Wie fährt Lukas zur Arbeit?', ['Mit dem Auto', 'Mit der U-Bahn', 'Mit dem Taxi'], 1, 'By subway.'],
    ['Wie viel spart er ungefähr monatlich?', ['100 Euro', '300 Euro', '600 Euro'], 1, 'Nearly 300 euros per month.']],

  ['Fake News erkennen', 'Media educator explaining fact-checking basics', 'Expertin', [
    ['Expertin', 'Bevor man eine aufregende Meldung in sozialen Medien teilt, sollte man immer die Quelle prüfen und eine zweite unabhängige Zeitung vergleichen.', 'Before sharing an alarming post on social media, you should always check the source and compare a second independent newspaper.'],
    ['Expertin', 'Besonders vorsichtig sollte man sein, wenn der Text starke Emotionen wecken will.', 'Be especially careful when the text tries to trigger strong emotions.'],
  ], [['die Quelle prüfen', 'verify the source'], ['unabhängig', 'independent']],
    ['Was soll man vor dem Teilen tun?', ['Sofort liken', 'Quelle prüfen und zweite Zeitung vergleichen', 'Kommentieren'], 1, 'Verify source and cross-check.'],
    ['Wann sollte man besonders vorsichtig sein?', ['Bei Wetterberichten', 'Wenn Texte starke Emotionen wecken', 'Bei Rezepten'], 1, 'Highly emotional framing is a red flag.']],

  ['Flugverspätung: Rechte der Passagiere', 'Consumer hotline briefing on EU flight rights', 'Rechtsberater', [
    ['Rechtsberater', 'Erreicht ein Flug in der EU sein Ziel mit mehr als drei Stunden Verspätung, steht Passagieren oft eine finanzielle Entschädigung zu.', 'If an EU flight arrives more than 3 hours late, passengers are often entitled to financial compensation.'],
    ['Rechtsberater', 'Dies gilt jedoch nicht bei außergewöhnlichen Umständen wie schweren Stürmen.', 'This does not apply, however, in extraordinary circumstances like severe storms.'],
  ], [['die Entschädigung', 'compensation'], ['außergewöhnliche Umstände', 'extraordinary circumstances']],
    ['Ab welcher Verspätung gibt es oft Entschädigung?', ['1 Stunde', '3 Stunden', '12 Stunden'], 1, 'More than three hours late.'],
    ['Wann gilt die Regel NICHT?', ['Bei Personalmangel', 'Bei schweren Stürmen', 'Bei Verspätung nachts'], 1, 'Extraordinary circumstances such as severe storms.']],

  ['Generationen-Wohnen', 'Documentary clip about shared senior-student housing', 'Sprecher', [
    ['Sprecher', 'Immer mehr Städte fördern Wohnprojekte, bei denen Studierende günstig bei älteren Menschen wohnen.', 'More and more cities promote housing projects where students live affordably with older people.'],
    ['Sprecher', 'Im Gegenzug helfen sie beim Einkaufen oder im Haushalt — eine Gewinn-Situation für beide Seiten.', 'In return they help with shopping or housework — a win-win for both sides.'],
  ], [['im Gegenzug', 'in return'], ['fördern', 'to promote']],
    ['Wie bezahlen Studierende teilweise ihre günstige Miete?', ['Gar nicht', 'Durch Hilfe beim Einkaufen oder Haushalt', 'Durch Nachhilfe'], 1, 'Helping with shopping or household chores.'],
    ['Wer profitiert von dem Projekt?', ['Nur Vermieter', 'Beide Seiten', 'Nur Städte'], 1, 'A win-win for both sides.']],

  ['Kulturangebot: Lange Nacht der Museen', 'Event preview on local cultural radio', 'Moderatorin', [
    ['Moderatorin', 'Am kommenden Samstag öffnen über vierzig Museen ihre Türen bis zwei Uhr nachts.', 'This coming Saturday over 40 museums open their doors until 2 am.'],
    ['Moderatorin', 'Mit einem einzigen Ticket können Sie nicht nur alle Ausstellungen besuchen, sondern auch die speziellen Shuttle-Busse kostenlos nutzen.', 'With a single ticket you can not only visit all exhibitions but also use the special shuttle buses for free.'],
  ], [['die Ausstellung', 'exhibition'], ['einzig', 'single']],
    ['Bis wann sind die Museen geöffnet?', ['22 Uhr', '24 Uhr', '2 Uhr nachts'], 2, 'Until 2 am.'],
    ['Was ist im Ticket noch inklusive?', ['Gratis Abendessen', 'Spezielle Shuttle-Busse', 'Taxifahrten'], 1, 'Free shuttle buses.']],

  ['Minimalismus im Alltag', 'Interview on owning fewer possessions', 'Host · Anna', [
    ['Host', 'Warum hast du die Hälfte deiner Möbel und Kleidung weggegeben?', 'Why did you give away half of your furniture and clothes?'],
    ['Anna', 'Ich hatte das Gefühl, meine Dinge kosten mich zu viel Zeit und Platz. Seit ich bewusster kaufe, fühle ich mich ruhiger und spare nebenbei auch Geld.', 'I felt my belongings cost me too much time and space. Since buying more mindfully I feel calmer and save money too.'],
  ], [['weggeben', 'to give away'], ['bewusster', 'more mindfully']],
    ['Was hat Anna verändert?', ['Sie kauft mehr', 'Sie gab die Hälfte weg und kauft bewusster', 'Sie zog aufs Land'], 1, 'Gave away half her things and buys mindfully.'],
    ['Wie fühlt sie sich seitdem?', ['Gestresster', 'Ruhiger', 'Gelangweilt'], 1, 'Calmer and saving money.']],

  ['Tipps für das Vorstellungsgespräch', 'Career podcast advising on interview preparation', 'Coach', [
    ['Coach', 'Der häufigste Fehler ist mangelnde Vorbereitung auf die Firma. Informieren Sie sich genau über aktuelle Projekte und legen Sie zwei eigene kluge Fragen bereit.', 'The most common mistake is poor preparation on the company. Read up on current projects and prepare two smart questions of your own.'],
  ], [['mangelnd', 'lacking'], ['bereit legen', 'to have ready']],
    ['Was ist der häufigste Fehler im Gespräch?', ['Zu laut sprechen', 'Mangelnde Vorbereitung auf die Firma', 'Zu früh kommen'], 1, 'Lack of company preparation.'],
    ['Was rät der Coach konkret?', ['Nur zuhören', 'Zwei eigene Fragen vorbereiten', 'Gehalt sofort nennen'], 1, 'Prepare two smart questions.']],

  ['Regional einkaufen vs. Supermarkt', 'Discussion on buying from local farms', 'Moderation · Bauer', [
    ['Moderation', 'Lohnt sich der Einkauf im Hofladen preislich wirklich?', 'Is shopping at a farm shop really worth it price-wise?'],
    ['Bauer', 'Obst und Gemüse sind zwar manchmal etwas teurer, halten aber frischer und haben viel kürzere Transportwege. Viele Kunden schätzen zudem den direkten Kontakt.', 'Fruit and veg may sometimes cost slightly more, yet stay fresher with much shorter transport routes. Many customers also value direct contact.'],
  ], [['der Hofladen', 'farm shop'], ['der Transportweg', 'transport route']],
    ['Welchen Nachteil nennt der Bauer ehrlich?', ['Schlechte Qualität', 'Manchmal etwas teurer', 'Wenig Auswahl'], 1, 'Sometimes slightly higher prices.'],
    ['Welche Vorteile betont er?', ['Kürzere Wege, frischer, direkter Kontakt', '24h geöffnet', 'Gratis Versand'], 0, 'Fresher, shorter transport, direct contact.']],

  ['Fremdsprachen im Job', 'Manager explaining why bilingual staff matters', 'Direktorin', [
    ['Direktorin', 'Selbst wenn die interne Arbeitssprache Englisch ist, schafft gutes Deutsch sofort Vertrauen bei Kunden und Behörden vor Ort.', 'Even when internal working language is English, good German immediately builds trust with local clients and authorities.'],
  ], [['das Vertrauen', 'trust'], ['die Behörde', 'authority']],
    ['Wo schafft Deutsch sofort Vertrauen?', ['Nur bei Urlaubsreisen', 'Bei lokalen Kunden und Behörden', 'In der Kantine'], 1, 'With local clients and authorities.'],
    ['Wofür reicht manchmal Englisch?', ['Interne Arbeitssprache', 'Mietverträge', 'Arztbesuche'], 0, 'Internal working language.']],

  ['Lebensmittelverschwendung stoppen', 'Report on food-sharing apps in Germany', 'Sprecherin', [
    ['Sprecherin', 'Millionen Tonnen Lebensmittel landen jährlich im Müll. Mit neuen Apps können Bäckereien und Restaurants abends übrig gebliebene Speisen stark reduziert abgeben.', 'Millions of tons of food end up in the trash yearly. With new apps bakeries and restaurants can give away leftover dishes sharply discounted in the evening.'],
  ], [['die Verschwendung', 'waste'], ['übrig geblieben', 'leftover']],
    ['Wie helfen die Apps gegen Müll?', ['Durch neue Verpackungen', 'Reduzierte Abgabe von Resten am Abend', 'Höhere Preise'], 1, 'Selling leftovers discounted at closing time.'],
    ['Wer nutzt diese Apps?', ['Nur Bauern', 'Bäckereien und Restaurants', 'Krankenhäuser'], 1, 'Bakeries and restaurants.']],

  ['Homeoffice: Ergonomie beachten', 'Occupational therapist on home desks', 'Therapeut', [
    ['Therapeut', 'Ein Laptop auf dem Küchentisch führt schnell zu Nackenproblemen. Wichtig sind ein höhenverstellbarer Stuhl und der Bildschirm genau auf Augenhöhe.', 'A laptop on the kitchen table quickly causes neck issues. Important are a height-adjustable chair and the screen right at eye level.'],
  ], [['höhenverstellbar', 'height-adjustable'], ['die Augenhöhe', 'eye level']],
    ['Was verursacht schnell Nackenprobleme?', ['Zu viel Kaffee', 'Laptop auf dem Küchentisch', 'Lautes Tippen'], 1, 'Working on a laptop at the kitchen table.'],
    ['Wo sollte der Bildschirm stehen?', ['Ganz tief', 'Auf Augenhöhe', 'Links neben dem Stuhl'], 1, 'Exactly at eye level.']],

  ['Tourismus in historischen Altstädten', 'Mayor talking about balancing tourists and locals', 'Bürgermeister', [
    ['Bürgermeister', 'Wir freuen uns über Gäste aus aller Welt, doch gleichzeitig müssen wir verhindern, dass Wohnungen nur noch als Ferienapartments vermietet werden.', 'We welcome guests from worldwide, yet must prevent flats from being rented only as holiday apartments.'],
    ['Bürgermeister', 'Deshalb gelten ab nächstem Jahr strengere Genehmigungen für Kurzzeitvermietungen.', 'Therefore stricter permits for short-term rentals apply starting next year.'],
  ], [['die Genehmigung', 'permit'], ['verhindern', 'to prevent']],
    ['Was will der Bürgermeister verhindern?', ['Neue Hotels', 'Dass alle Wohnungen Ferienapartments werden', 'Mehr Museen'], 1, 'Housing loss from holiday rentals.'],
    ['Welche Maßnahme kommt ab nächstem Jahr?', ['Tourismusverbot', 'Strengere Genehmigungen für Kurzzeitvermietung', 'Höhere Zugpreise'], 1, 'Stricter permits for short-term rentals.']],

  ['Schlafqualität verbessern', 'Sleep researcher answering listener questions', 'Forscherin', [
    ['Forscherin', 'Blaues Licht von Smartphones hemmt die Bildung des Schlafhormons. Wer eine Stunde vor dem Schlafen das Handy weglegt, schläft nachweislich schneller ein.', 'Blue light from phones inhibits sleep hormone production. Those who put the phone away an hour before bed demonstrably fall asleep faster.'],
  ], [['hemmen', 'to inhibit'], ['nachweislich', 'demonstrably']],
    ['Was stört das Schlafhormon?', ['Kaltes Wasser', 'Blaues Licht von Smartphones', 'Dunkle Vorhänge'], 1, 'Blue light from smartphones.'],
    ['Wann soll man das Handy weglegen?', ['10 Min. vorher', '1 Stunde vorher', '3 Stunden vorher'], 1, 'One hour before sleeping.']],

  ['Nachricht: Bahn-Bauarbeiten über Ostern', 'Rail spokesperson outlining alternative buses', 'Sprecher', [
    ['Sprecher', 'Zwischen Gründonnerstag und Ostermontag wird eine wichtige Weiche erneuert. Deshalb fahren auf dem Abschnitt Ersatzbusse im Zwanzig-Minuten-Takt.', 'Between Maundy Thursday and Easter Monday an important track switch is renewed. Therefore replacement buses run every 20 minutes on that section.'],
  ], [['die Weiche', 'rail switch'], ['im Zwanzig-Minuten-Takt', 'every 20 minutes']],
    ['Was wird erneuert?', ['Der Bahnhof', 'Eine wichtige Weiche', 'Die Fahrkartenautomaten'], 1, 'A track switch.'],
    ['Wie oft fahren die Ersatzbusse?', ['Alle 10 Min.', 'Alle 20 Min.', 'Jede Stunde'], 1, 'Every 20 minutes.']],

  ['Digitales Bezahlen vs. Bargeld', 'Street survey summary on payment habits', 'Reporter', [
    ['Reporter', 'In unserer Umfrage gaben sechzig Prozent der Jüngeren an, fast alles per Smartphone zu zahlen. Ältere Befragte schätzen hingegen Bargeld, weil sie die Ausgaben besser im Blick behalten.', 'In our survey 60% of younger people stated they pay almost everything by phone. Older respondents prefer cash because they keep better track of spending.'],
  ], [['die Ausgaben', 'expenses'], ['im Blick behalten', 'keep track of']],
    ['Wie zahlen 60% der Jüngeren?', ['Nur in bar', 'Fast alles per Smartphone', 'Per Scheck'], 1, 'Almost everything via smartphone.'],
    ['Warum mögen Ältere Bargeld?', ['Es ist schneller', 'Besserer Überblick über Ausgaben', 'Weniger Gebühren'], 1, 'Better control/tracking of spending.']],

  ['Bibliotheken als soziale Treffpunkte', 'Director explaining the modern role of libraries', 'Leiterin', [
    ['Leiterin', 'Früher ging es hier fast nur ums Ausleihen von Büchern. Heute bieten wir Lernräume, Workshops, 3D-Drucker und sogar eine Bibliothek der Dinge für Werkzeuge.', 'Formerly it was mostly about borrowing books. Today we offer study rooms, workshops, 3D printers, and even a library of things for tools.'],
  ], [['die Bibliothek der Dinge', 'library of things'], ['das Werkzeug', 'tool']],
    ['Was kann man heute zusätzlich ausleihen?', ['Autos', 'Werkzeuge (Bibliothek der Dinge)', 'Haustiere'], 1, 'Tools via the library of things.'],
    ['Wie hat sich die Rolle verändert?', ['Weniger Besuche', 'Wandel zum sozialen Treff- und Lernort', 'Nur noch digital'], 1, 'More study rooms, workshops, and community functions.']],

  ['Auslandsjahr Erfahrung', 'Student summarizing challenges of living abroad', 'Student', [
    ['Student', 'Am Anfang fiel mir die Bürokratie in Spanien schwer, doch die Offenheit der Menschen hat vieles ausgeglichen. Nach sechs Monaten fühlte ich mich dort richtig zu Hause.', 'At first bureaucracy in Spain was hard for me, yet people’s openness balanced out a lot. After six months I felt truly at home there.'],
  ], [['ausgleichen', 'to balance out'], ['sich zu Hause fühlen', 'feel at home']],
    ['Was fand er zu Beginn schwierig?', ['Das Essen', 'Die Bürokratie', 'Das Wetter'], 1, 'Bureaucracy.'],
    ['Nach welcher Zeit fühlte er sich zu Hause?', ['Nach 2 Wochen', 'Nach 6 Monaten', 'Nach 2 Jahren'], 1, 'After six months.']],

  ['Datenschutz bei kostenlosen Apps', 'Tech journalist warning about app permissions', 'Redakteur', [
    ['Redakteur', 'Viele kostenlose Apps finanzieren sich über Nutzerdaten. Prüfen Sie bei der Installation genau, ob eine Taschenlampen-App wirklich Zugriff auf Ihre Kontakte benötigt.', 'Many free apps finance themselves through user data. Check closely during installation whether a flashlight app really needs access to your contacts.'],
  ], [['der Zugriff', 'access'], ['finanzieren', 'to finance']],
    ['Wie finanzieren sich viele kostenlose Apps?', ['Durch Steuern', 'Über Nutzerdaten', 'Durch Spenden'], 1, 'Through user data.'],
    ['Was soll man bei der Installation prüfen?', ['Die Farbe des Icons', 'Die Berechtigungen / Zugriffe', 'Die Bewertungszahl'], 1, 'Check permissions such as access to contacts.']],

  ['Gesundheitsbonus der Krankenkasse', 'Advisor explaining preventive care rewards', 'Berater', [
    ['Berater', 'Wenn Sie regelmäßig Vorsorgeuntersuchungen wahrnehmen und in einem Sportverein aktiv sind, erstattet unsere Kasse bis zu zweihundert Euro im Jahr.', 'If you regularly attend preventive checkups and stay active in a sports club, our insurer reimburses up to 200 euros per year.'],
  ], [['die Vorsorgeuntersuchung', 'preventive checkup'], ['erstatten', 'to reimburse']],
    ['Was wird durch den Bonus belohnt?', ['Krankenhausaufenthalte', 'Vorsorge und Sportverein', 'Weniger Urlaub'], 1, 'Preventive checkups and sports activity.'],
    ['Wie hoch ist die maximale Erstattung?', ['100 Euro', '200 Euro', '500 Euro'], 1, 'Up to 200 euros per year.']],

  ['Ehrenamt im Tierheim', 'Volunteer talking about weekly animal care', 'Helferin', [
    ['Helferin', 'Jeden Sonntag gehe ich mit zwei Hunden aus dem Tierheim spazieren. Das tut nicht nur den Tieren gut, sondern hilft mir selbst, den Kopf nach einer stressigen Woche freizubekommen.', 'Every Sunday I walk two dogs from the shelter. That helps not just the animals, but also helps me clear my head after a stressful week.'],
  ], [['das Tierheim', 'animal shelter'], ['den Kopf freibekommen', 'clear one’s head']],
    ['Wann hilft sie im Tierheim?', ['Jeden Samstag', 'Jeden Sonntag', 'Montags abends'], 1, 'Every Sunday.'],
    ['Welchen Vorteil hat sie persönlich?', ['Bezahlung', 'Kopf freibekommen nach Stress', 'Gratis Futter'], 1, 'Clears her head after a stressful week.']],

  ['Energie sparen im Haushalt', 'Energy consultant giving easy winter tips', 'Beraterin', [
    ['Beraterin', 'Wer die Raumtemperatur um nur ein Grad senkt, spart rund sechs Prozent Heizkosten. Außerdem sollte man im Winter kurz stoßlüften statt die Fenster dauerhaft zu kippen.', 'Lowering room temperature by just one degree saves around 6% heating costs. Also air out briefly and fully rather than tilting windows constantly.'],
  ], [['stoßlüften', 'short full airing'], ['kippen', 'to tilt']],
    ['Wie viel spart man pro gesenktem Grad?', ['Etwa 2%', 'Etwa 6%', 'Etwa 15%'], 1, 'Around 6% heating costs.'],
    ['Wie soll man im Winter lüften?', ['Fenster dauerhaft kippen', 'Kurz stoßlüften', 'Gar nicht lüften'], 1, 'Short full airing („stoßlüften“).']],

  ['Kleine Unternehmen und KI', 'Business host explaining practical automation', 'Moderator', [
    ['Moderator', 'Auch Handwerksbetriebe nutzen inzwischen digitale Tools für Terminplanung und Rechnungen. So bleibt den Mitarbeitenden mehr Zeit für das persönliche Gespräch mit Kunden.', 'Craft businesses too now use digital tools for scheduling and invoices. This leaves staff more time for personal talks with customers.'],
  ], [['der Handwerksbetrieb', 'craft/trades business'], ['inzwischen', 'meanwhile / now']],
    ['Wofür nutzen Handwerksbetriebe digitale Tools?', ['Nur für Werbung', 'Terminplanung und Rechnungen', 'Statt Werkzeuge'], 1, 'Scheduling and invoicing.'],
    ['Was gewinnen Mitarbeitende dadurch?', ['Weniger Urlaub', 'Mehr Zeit für Kunden', 'Kürzere Pausen'], 1, 'More time for personal customer service.']],

  ['Nachbarstädte vergleichen: Leben & Pendeln', 'Podcast guest explaining moving outside a big city', 'Gast', [
    ['Gast', 'Seit wir zwanzig Minuten außerhalb wohnen, haben wir einen Garten und zahlen trotzdem weniger Miete. Dank der S-Bahn bin ich fast genauso schnell im Büro wie früher.', 'Since living 20 minutes outside, we have a garden and still pay less rent. Thanks to the S-Bahn I reach the office almost as fast as before.'],
  ], [['außerhalb', 'outside (the city)'], ['trotzdem', 'nevertheless']],
    ['Was ist ein Vorteil der neuen Wohnung?', ['Kein Bahnanschluss', 'Garten bei niedrigerer Miete', 'Höhere Kosten'], 1, 'A garden and lower rent.'],
    ['Wie kommt der Gast ins Büro?', ['Mit der S-Bahn', 'Mit dem Boot', 'Zu Fuß'], 0, 'With the S-Bahn.']],

  ['Musikunterricht für Erwachsene', 'Music teacher dispelling the “too late” myth', 'Lehrerin', [
    ['Lehrerin', 'Viele Erwachsene haben Angst, zu spät mit dem Klavierspielen zu beginnen. Doch mit zwanzig Minuten täglicher Übung erzielen sie oft beeindruckende Fortschritte innerhalb eines halben Jahres.', 'Many adults fear starting piano too late. Yet with 20 minutes of daily practice they often make impressive progress within half a year.'],
  ], [['erzielen', 'to achieve'], ['beeindruckend', 'impressive']],
    ['Wie viel tägliches Üben empfiehlt sie?', ['10 Min.', '20 Min.', '2 Stunden'], 1, '20 minutes daily.'],
    ['Wann sieht man oft tolle Fortschritte?', ['Nach einem halben Jahr', 'Erst nach 10 Jahren', 'Sofort am ersten Tag'], 0, 'Within six months.']],

  ['Bewerbung: Lücken im Lebenslauf', 'Recruiter advising honesty on career gaps', 'Recruiter', [
    ['Recruiter', 'Eine Pause im Lebenslauf ist heute völlig normal — etwa für Familie oder Weiterbildung. Entscheidend ist, offen und selbstbewusst zu erklären, was man in dieser Zeit gelernt hat.', 'A gap in the CV is totally normal today — for family or further education. What matters is explaining openly and confidently what you learned in that time.'],
  ], [['der Lebenslauf', 'CV / resume'], ['selbstbewusst', 'confident']],
    ['Wie sieht der Recruiter eine Pause im Lebenslauf?', ['Immer negativ', 'Völlig normal', 'Ausschlussgrund'], 1, 'Completely normal today.'],
    ['Wie sollte man damit umgehen?', ['Verstecken', 'Offen und selbstbewusst erklären', 'Lügen'], 1, 'Explain openly what was learned.']],

  ['Buchrezension im Radio', 'Short book review highlighting pacing & humor', 'Kritikerin', [
    ['Kritikerin', 'Der neue Roman von Martin Berg beginnt ruhig, nimmt aber ab der Hälfte richtig Fahrt auf. Besonders überzeugt hat mich der trockene Humor, mit dem der Autor Alltagskonflikte beschreibt.', 'Martin Berg’s new novel starts calmly, yet picks up real pace from halfway. I was especially won over by the dry humor portraying everyday conflicts.'],
  ], [['Fahrt aufnehmen', 'pick up pace'], ['überzeugen', 'to convince']],
    ['Wie entwickelt sich das Tempo des Buchs?', ['Immer langsam', 'Ruhig zu Beginn, dann schneller', 'Immer chaotisch'], 1, 'Starts calm, accelerates halfway.'],
    ['Was hat der Kritikerin besonders gefallen?', ['Das Cover', 'Der trockene Humor', 'Die vielen Seiten'], 1, 'Dry humor.']],

  ['Bürgerservice: Terminbuchung', 'City hall note on online appointment slots', 'Ansage', [
    ['Ansage', 'Bitte beachten Sie: Für Reisepässe und Ummeldungen benötigen Sie ab sofort zwingend einen Online-Termin. Neue Termine werden jeden Werktag um sieben Uhr freigeschaltet.', 'Please note: For passports and address changes you now strictly need an online appointment. New slots unlock every workday at 7 am.'],
  ], [['zwingend', 'mandatory'], ['freischalten', 'to unlock/release']],
    ['Wofür braucht man zwingend einen Online-Termin?', ['Für die Bibliothek', 'Für Reisepässe und Ummeldungen', 'Für Parkscheine'], 1, 'Passports and address changes.'],
    ['Wann erscheinen neue Termine?', ['Montags um 12 Uhr', 'Jeden Werktag um 7 Uhr', 'Nachts um 2 Uhr'], 1, 'Every workday at 7 am.']],

  ['Schulprojekt: Schülerfirma', 'Teacher praising hands-on economics class', 'Lehrer', [
    ['Lehrer', 'In unserer Schülerfirma planen Jugendliche ein echtes Café — von der Kalkulation bis zum Kundenservice. So lernen sie wirtschaftliches Denken viel nachhaltiger als aus Lehrbüchern.', 'In our student company youths plan a real café — from costing to customer service. Thus they learn economic thinking much more lastingly than from textbooks.'],
  ], [['die Kalkulation', 'costing / budgeting'], ['nachhaltig', 'lastingly / sustainably']],
    ['Was betreibt die Schülerfirma?', ['Einen Buchladen', 'Ein echtes Café', 'Eine Bank'], 1, 'A real café.'],
    ['Warum ist es laut Lehrer so effektiv?', ['Es ist einfacher', 'Praxis wirkt nachhaltiger als nur Lehrbücher', 'Keine Noten'], 1, 'Hands-on experience sticks better.']],

  ['Umgang mit Fehlinformationen im Job', 'Team lead explaining transparent updates', 'Teamleiterin', [
    ['Teamleiterin', 'Gerüchte entstehen meistens dann, wenn zu wenig kommuniziert wird. Deshalb informieren wir das Team künftig jeden Freitag kurz über den aktuellen Stand.', 'Rumors usually arise when too little is communicated. Therefore we will briefly inform the team every Friday about the current status.'],
  ], [['das Gerücht', 'rumor'], ['künftig', 'in the future']],
    ['Wodurch entstehen Gerüchte laut Leiterin?', ['Durch Pausen', 'Durch zu wenig Kommunikation', 'Durch Meetings'], 1, 'Too little communication.'],
    ['Was ändert sie deshalb?', ['Monatlicher Brief', 'Kurzes Update jeden Freitag', 'Keine E-Mails mehr'], 1, 'Short weekly status update every Friday.']],

  ['Recycling von Elektrogeräten', 'Municipal reminder on proper e-waste disposal', 'Sprecher', [
    ['Sprecher', 'Alte Kabel, Toaster oder Kopfhörer gehören keinesfalls in den Hausmüll. Sie können sie kostenlos am Wertstoffhof abgeben — wertvolle Rohstoffe werden so zurückgewonnen.', 'Old cables, toasters, or headphones must never go into household trash. You can drop them free at the recycling center — valuable raw materials are recovered.'],
  ], [['der Wertstoffhof', 'recycling center'], ['zurückgewinnen', 'to recover']],
    ['Wo darf Elektroschrott NICHT hin?', ['Zum Wertstoffhof', 'In den Hausmüll', 'Ins Geschäft'], 1, 'Never into household trash.'],
    ['Was kostet die Abgabe am Wertstoffhof?', ['Kostenlos', '5 Euro', '10 Euro'], 0, 'Free of charge.']],

  ['Sport und psychische Gesundheit', 'Doctor connecting exercise to mood', 'Arzt', [
    ['Arzt', 'Regelmäßige Bewegung wirkt oft genauso ausgleichend wie Entspannungstraining. Schon drei zügige Spaziergänge pro Woche senken Stresshormone spürbar.', 'Regular movement often balances just like relaxation training. Even three brisk walks a week noticeably lower stress hormones.'],
  ], [['zügig', 'brisk'], ['spürbar', 'noticeably']],
    ['Was reicht laut Arzt bereits aus?', ['Täglich Marathon', 'Drei zügige Spaziergänge pro Woche', 'Nur Yoga'], 1, 'Three brisk walks weekly.'],
    ['Welchen Effekt hat das?', ['Mehr Hunger', 'Spürbare Senkung von Stresshormonen', 'Längere Arbeitszeit'], 1, 'Noticeably reduces stress hormones.']],

  ['Nachricht: Stromanbieter wechseln', 'Financial editor explaining how easy switching is', 'Redakteurin', [
    ['Redakteurin', 'Viele Haushalte zahlen jahrelang zu viel für Strom, weil sie einen Wechsel für kompliziert halten. Dabei übernimmt der neue Anbieter die komplette Abmeldung automatisch.', 'Many households overpay for electricity for years because they think switching is complicated. Yet the new provider handles the full cancellation automatically.'],
  ], [['die Abmeldung', 'deregistration / cancellation'], ['übernehmen', 'to take over']],
    ['Warum wechseln viele nicht?', ['Keine Auswahl', 'Sie halten es für kompliziert', 'Es ist verboten'], 1, 'They assume switching is complicated.'],
    ['Wer erledigt die Abmeldung?', ['Der Mieter selbst', 'Der neue Anbieter automatisch', 'Die Stadt'], 1, 'The new provider handles it automatically.']],

  ['Kunst im öffentlichen Raum', 'Curator explaining street sculptures', 'Kurator', [
    ['Kurator', 'Kunst gehört nicht nur hinter verschlossene Museumstüren. Skulpturen auf Plätzen laden alle Passanten ein, kurz stehen zu bleiben und die eigene Stadt neu zu entdecken.', 'Art does not belong only behind closed museum doors. Sculptures on squares invite all passersby to pause briefly and rediscover their own city.'],
  ], [['verschlossen', 'closed / locked'], ['neu entdecken', 'rediscover']],
    ['Wo stehen die Skulpturen?', ['Nur im Keller', 'Auf öffentlichen Plätzen', 'Nur in Schulen'], 1, 'On public squares.'],
    ['Was sollen sie bewirken?', ['Schneller gehen', 'Stehen bleiben und die Stadt neu entdecken', 'Eintritt zahlen'], 1, 'Pause and rediscover the city.']],

  ['Fazit: Berufsbegleitend weiterbilden', 'Adult learner reviewing an evening diploma', 'Teilnehmer', [
    ['Teilnehmer', 'Zwei Abende Unterricht nach der Arbeit waren manchmal anstrengend. Doch das erworbene Wissen hat mir bereits nach wenigen Monaten eine Beförderung eingebracht.', 'Two evenings of class after work were sometimes exhausting. Yet the knowledge gained brought me a promotion after just a few months.'],
  ], [['berufsbegleitend', 'while working'], ['die Beförderung', 'promotion']],
    ['Was fand er anstrengend?', ['Die Prüfungen', 'Zwei Abende Unterricht nach der Arbeit', 'Den Weg'], 1, 'Two evening classes after work.'],
    ['Welchen Erfolg brachte die Weiterbildung?', ['Einen Firmenwagen', 'Eine Beförderung', 'Mehr Urlaub'], 1, 'A promotion after a few months.']],
];

export const LISTENING_BANK_B1: ListeningActivity[] = B1_LISTENING_SEEDS.map(
  ([title, situation, speakers, lines, vocab, q1, q2], idx) => {
    const id = `LS-B1-B${String(idx + 1).padStart(2, '0')}`;
    return {
      id,
      level: 'B1',
      title,
      situation,
      speakers,
      scriptLines: lines.map(([speaker, de, en]) => ({ speaker, de, en })),
      vocabNotes: vocab.map(([word, meaning]) => ({ word, meaning })),
      questions: [
        { id: `${id}-Q1`, question: q1[0], options: q1[1], correctIndex: q1[2], explanation: q1[3] },
        { id: `${id}-Q2`, question: q2[0], options: q2[1], correctIndex: q2[2], explanation: q2[3] },
      ],
    };
  }
);
