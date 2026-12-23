// Exact-format official-blueprint TELC A1 exams:
// 1. telc Deutsch A1 für Zuwanderer (Übungstest 1 — 100 pts, Antwortbogen S30 numbering 1–40)
// 2. Start Deutsch 1 — Hören (Authentic studio MP3 with chapter timestamps, 15 scored items + 2 Beispiele)
// 3. Original randomized exact-format A1 variants (fresh every attempt!)

export interface ClozeOptionItem {
  num: number;
  options: { key: 'a' | 'b'; text: string }[];
  correct: 'a' | 'b';
  explanation: string;
}

export interface ClozeEmailBlock {
  header: string;
  greeting: string;
  /** Segments separated by blank markers like {{1}}, {{2}} */
  bodyTemplate: string;
  closingTemplate: string;
  items: ClozeOptionItem[];
}

export interface ListeningTFItem {
  num: number;
  situation: string;
  statement: string;
  correct: '+' | '-';
  transcript: string;
  explanation: string;
}

export interface ListeningMCQItem {
  num: number;
  prompt: string;
  sentenceTemplate?: string;
  options: { key: 'a' | 'b' | 'c'; text: string }[];
  correct: 'a' | 'b' | 'c';
  transcript: string;
  explanation: string;
}

export interface MatchingItem {
  num: number;
  audioText: string;
  correct: string;
  explanation: string;
}

export interface MatchingBlock {
  partLabel: string;
  instructions: string;
  options: { key: string; text: string }[];
  items: MatchingItem[];
}

export interface ReadingHeadlineItem {
  num: number;
  text: string;
  correct: string;
  explanation: string;
}

export interface ReadingAdPairItem {
  num: number;
  situation: string;
  question: string;
  ads: {
    key: 'a' | 'b';
    url: string;
    title: string;
    body: string;
  }[];
  correct: 'a' | 'b';
  explanation: string;
}

export interface FormFillField {
  num: number;
  label: string;
  prefilled?: string;
  acceptedAnswers?: string[];
  placeholder?: string;
  hint?: string;
}

export interface SpeakingActionCard {
  id: string;
  label: string;
  iconName:
    | 'cake'
    | 'flower'
    | 'laptop'
    | 'banana'
    | 'glass'
    | 'apple'
    | 'chair'
    | 'pencil'
    | 'stamp'
    | 'milk'
    | 'newspaper'
    | 'smartphone';
  sampleRequest: string;
  sampleReaction: string;
  translation: string;
}

export interface ExactA1Exam {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  isOfficialRef: boolean;
  pdfUrl?: string;
  passPoints: number;
  totalPoints: number;
  sprachbausteine: {
    durationMin: number;
    pointsPerItem: number;
    emails: ClozeEmailBlock[];
  };
  hoeren: {
    durationMin: number;
    teilA: {
      pointsPerItem: number;
      maxPlays: number;
      items: ListeningTFItem[];
    };
    teilB: {
      pointsPerItem: number;
      maxPlays: number;
      items: ListeningMCQItem[];
    };
  };
  hoerenAntworten: {
    teilA: MatchingBlock & { pointsPerItem: number; maxPlays: number };
    teilB: MatchingBlock & { pointsPerItem: number; maxPlays: number };
  };
  lesen: {
    durationMin: number;
    teilA: {
      pointsPerItem: number;
      headlines: { key: string; text: string }[];
      items: ReadingHeadlineItem[];
    };
    teilB: {
      pointsPerItem: number;
      letterText: string;
      items: { num: number; statement: string; correct: '+' | '-'; explanation: string }[];
    };
    teilC: {
      pointsPerItem: number;
      intro: string;
      items: ReadingAdPairItem[];
    };
  };
  schreiben: {
    durationMin: number;
    teilA: {
      pointsPerItem: number;
      formTitle: string;
      introParagraph: string;
      fields: FormFillField[];
    };
    teilB: {
      maxPoints: number;
      situation: string;
      contentPoints: string[];
      exampleStarters: string[];
      minWords: number;
      modelAnswer: string;
    };
  };
  sprechen: {
    durationMin: number;
    teilA: {
      maxPoints: number;
      keywords: string[];
      exampleIntro: string;
      spellingPrompt: string;
      numberPrompt: string;
    };
    teilB: {
      maxPoints: number;
      themes: {
        theme: string;
        cards: { word: string; sampleQuestion: string; sampleAnswer: string }[];
      }[];
    };
    teilC: {
      maxPoints: number;
      cards: SpeakingActionCard[];
    };
  };
}

export const TELC_A1_ZUWANDERER_TEST_1: ExactA1Exam = {
  id: 'telc-a1-zuwanderer-1',
  title: 'telc Deutsch A1 für Zuwanderer — Übungstest 1',
  subtitle: 'Exact 6-section exam structure, Antwortbogen S30 numbering (1–40), and official 100-point scoring.',
  badge: 'Exact PDF Format',
  isOfficialRef: true,
  pdfUrl: './assets/aistudio/20201225_5069-b00-010104_web_deec0fae.pdf',
  passPoints: 60,
  totalPoints: 100,
  sprachbausteine: {
    durationMin: 10,
    pointsPerItem: 1.5,
    emails: [
      {
        header: 'E-Mail 1 · Aufgaben 1–5',
        greeting: 'Liebe Namila,',
        bodyTemplate:
          'es hat mich sehr gefreut, {{1}} kennen zu lernen! Ich weiß, du {{2}} neu in Deutschland und lernst noch Deutsch. Ich {{3}} dir gern beim Einkaufen, oder wenn du zum Arzt musst. Ruf mich einfach an {{4}} schreib mir eine E-Mail.',
        closingTemplate: 'Herzliche {{5}}\nSilvia',
        items: [
          { num: 1, options: [{ key: 'a', text: 'dich' }, { key: 'b', text: 'dir' }], correct: 'a', explanation: '„kennenlernen“ takes the Akkusativ case: dich.' },
          { num: 2, options: [{ key: 'a', text: 'bin' }, { key: 'b', text: 'bist' }], correct: 'b', explanation: 'Conjugation of „sein“ with „du“ is „bist“.' },
          { num: 3, options: [{ key: 'a', text: 'helfe' }, { key: 'b', text: 'helfen' }], correct: 'a', explanation: 'Conjugation of „helfen“ with „ich“ is „helfe“.' },
          { num: 4, options: [{ key: 'a', text: 'also' }, { key: 'b', text: 'oder' }], correct: 'b', explanation: '„oder“ means “or” (call me OR write me an email).' },
          { num: 5, options: [{ key: 'a', text: 'Gruß' }, { key: 'b', text: 'Grüße' }], correct: 'b', explanation: '„Herzliche“ is plural, so it pairs with „Grüße“.' },
        ],
      },
      {
        header: 'E-Mail 2 · Aufgaben 6–10',
        greeting: 'Liebe Silvia,',
        bodyTemplate:
          'vielen {{6}} für deine nette E-Mail. Ich habe {{7}} Frage. Es gibt doch hier {{8}} der Stadt einen arabischen Supermarkt. {{9}} ist der? Kannst du mir den Supermarkt zeigen? {{10}} du Zeit?',
        closingTemplate: 'Bis bald\nNamila',
        items: [
          { num: 6, options: [{ key: 'a', text: 'Dank' }, { key: 'b', text: 'danken' }], correct: 'a', explanation: 'Fixed expression: „Vielen Dank für …“ (noun, capitalized).' },
          { num: 7, options: [{ key: 'a', text: 'ein' }, { key: 'b', text: 'eine' }], correct: 'b', explanation: '„die Frage“ is feminine → Akkusativ indefinite article is „eine“.' },
          { num: 8, options: [{ key: 'a', text: 'auf' }, { key: 'b', text: 'in' }], correct: 'b', explanation: 'Location inside a city uses Dativ „in der Stadt“.' },
          { num: 9, options: [{ key: 'a', text: 'Wann' }, { key: 'b', text: 'Wo' }], correct: 'b', explanation: 'Asking for location uses „Wo?“ (Where?).' },
          { num: 10, options: [{ key: 'a', text: 'Hast' }, { key: 'b', text: 'Hat' }], correct: 'a', explanation: 'Conjugation of „haben“ with „du“ is „Hast“.' },
        ],
      },
    ],
  },
  hoeren: {
    durationMin: 15,
    teilA: {
      pointsPerItem: 3,
      maxPlays: 2,
      items: [
        {
          num: 11,
          situation: 'Sie haben eine Nachricht auf Ihrer Mailbox.',
          statement: 'Andreas geht es heute nicht gut.',
          correct: '+',
          transcript: 'Hallo, hier ist Andreas. Du, ich bin krank. Ich kann dich heute nicht besuchen. Vielleicht morgen oder übermorgen? Wir telefonieren!',
          explanation: 'Andreas says „ich bin krank“ → statement is RICHTIG (+).',
        },
        {
          num: 12,
          situation: 'Sie sind in einem Supermarkt und hören eine Durchsage.',
          statement: 'Der Supermarkt öffnet morgen um zehn Uhr.',
          correct: '-',
          transcript: 'Liebe Kundinnen und Kunden! Wir schließen in zehn Minuten. Morgen früh sind wir wieder ab 8:00 Uhr für Sie da.',
          explanation: 'The supermarket opens at 8:00 Uhr, NOT 10:00 Uhr → FALSCH (−).',
        },
        {
          num: 13,
          situation: 'Sie sind in einem Reisebus und hören eine Durchsage.',
          statement: 'Der Bus fährt um 16:30 Uhr weiter.',
          correct: '-',
          transcript: 'Liebe Fahrgäste! Wir machen jetzt eine kurze Pause. Wir treffen uns wieder in einer halben Stunde, also um halb vier, am Bus. Sie können jetzt aussteigen.',
          explanation: '„halb vier“ is 15:30 Uhr, NOT 16:30 Uhr → FALSCH (−).',
        },
        {
          num: 14,
          situation: 'Sie haben eine Nachricht auf Ihrer Mailbox.',
          statement: 'Julia hat ein Problem.',
          correct: '+',
          transcript: 'Hallo, ich bin’s, Julia. Ruf mich doch bitte schnell zurück! Mein Computer ist kaputt. Vielleicht kannst du mir ja helfen …',
          explanation: 'Her computer is broken and she asks for help → RICHTIG (+).',
        },
      ],
    },
    teilB: {
      pointsPerItem: 1,
      maxPlays: 2,
      items: [
        {
          num: 15,
          prompt: 'Wie viel kostet das Buch?',
          sentenceTemplate: 'Es kostet _____ .',
          options: [{ key: 'a', text: '15,69 €' }, { key: 'b', text: '16,95 €' }],
          correct: 'b',
          transcript: 'Wie viel kostet das Buch? – Es kostet sechzehn Euro fünfundneunzig.',
          explanation: '„sechzehn Euro fünfundneunzig“ = 16,95 €.',
        },
        {
          num: 16,
          prompt: 'Was ist die Hausaufgabe?',
          sentenceTemplate: 'Die Hausaufgabe ist _____ .',
          options: [{ key: 'a', text: 'Übung 3 auf Seite 19' }, { key: 'b', text: 'Übung 9 auf Seite 13' }],
          correct: 'b',
          transcript: 'Was ist die Hausaufgabe? – Die Hausaufgabe ist Übung 9 auf Seite 13.',
          explanation: 'Übung 9 auf Seite 13 matches option b.',
        },
        {
          num: 17,
          prompt: 'Wie lange leben Sie schon in Frankfurt?',
          sentenceTemplate: 'Seit _____ Jahren.',
          options: [{ key: 'a', text: '2' }, { key: 'b', text: '3' }],
          correct: 'a',
          transcript: 'Wie lange leben Sie schon in Frankfurt? – Seit zwei Jahren.',
          explanation: '„Seit zwei Jahren“ = 2.',
        },
        {
          num: 18,
          prompt: 'Wann fährt der nächste Zug nach München?',
          sentenceTemplate: 'Er fährt um _____ .',
          options: [{ key: 'a', text: '11:15 Uhr' }, { key: 'b', text: '11:45 Uhr' }],
          correct: 'a',
          transcript: 'Wann fährt der nächste Zug nach München? – Er fährt um elf Uhr fünfzehn.',
          explanation: '„elf Uhr fünfzehn“ = 11:15 Uhr.',
        },
        {
          num: 19,
          prompt: 'Wie schreiben Sie Ihren Vornamen? Bitte buchstabieren Sie!',
          sentenceTemplate: 'Ich buchstabiere _____ .',
          options: [{ key: 'a', text: 'S-A-L-I-M' }, { key: 'b', text: 'S-E-L-I-M' }],
          correct: 'a',
          transcript: 'Wie schreiben Sie Ihren Vornamen? Bitte buchstabieren Sie! – Ich buchstabiere: S – A – L – I – M.',
          explanation: 'Spelled S-A-L-I-M → option a.',
        },
      ],
    },
  },
  hoerenAntworten: {
    teilA: {
      partLabel: 'Hören und antworten, Teil A',
      instructions: 'Hören Sie drei kurze Aussagen oder Fragen. Wählen Sie die passende Antwort (a–d). Eine Antwort passt nicht.',
      pointsPerItem: 2,
      maxPlays: 2,
      options: [
        { key: 'a', text: 'Ach, das tut mir aber leid!' },
        { key: 'b', text: 'Für mich nicht, danke!' },
        { key: 'c', text: 'Gern, was soll ich tun?' },
        { key: 'd', text: 'Vielen Dank, das ist sehr nett.' },
      ],
      items: [
        { num: 20, audioText: 'Herzlichen Glückwunsch zum Geburtstag!', correct: 'd', explanation: 'Birthday wish → „Vielen Dank, das ist sehr nett.“' },
        { num: 21, audioText: 'Ich kann heute leider nicht kommen.', correct: 'a', explanation: 'Cancellation → „Ach, das tut mir aber leid!“' },
        { num: 22, audioText: 'Kannst du mir bitte helfen?', correct: 'c', explanation: 'Request for help → „Gern, was soll ich tun?“' },
      ],
    },
    teilB: {
      partLabel: 'Hören und antworten, Teil B',
      instructions: 'Hören Sie vier kurze Fragen. Wählen Sie die passende Antwort (e–i). Eine Antwort passt nicht.',
      pointsPerItem: 2,
      maxPlays: 2,
      options: [
        { key: 'e', text: 'Danke, es geht mir gut.' },
        { key: 'f', text: 'Ein Glas Apfelsaft, bitte.' },
        { key: 'g', text: 'Entschuldigung!' },
        { key: 'h', text: 'Nein, da habe ich einen Termin.' },
        { key: 'i', text: 'Nein, das gehört mir nicht.' },
      ],
      items: [
        { num: 23, audioText: 'Hast du morgen Abend Zeit?', correct: 'h', explanation: 'Asking about availability → „Nein, da habe ich einen Termin.“' },
        { num: 24, audioText: 'Ist alles in Ordnung mit dir?', correct: 'e', explanation: 'Asking how someone is → „Danke, es geht mir gut.“' },
        { num: 25, audioText: 'Ist das Ihr Handy?', correct: 'i', explanation: 'Asking about ownership → „Nein, das gehört mir nicht.“' },
        { num: 26, audioText: 'Was möchten Sie denn trinken?', correct: 'f', explanation: 'Ordering a drink → „Ein Glas Apfelsaft, bitte.“' },
      ],
    },
  },
  lesen: {
    durationMin: 30,
    teilA: {
      pointsPerItem: 3,
      headlines: [
        { key: 'a', text: 'Im Sommer viel trinken' },
        { key: 'b', text: 'Mehr Besucher in Bädern und Seen' },
        { key: 'c', text: 'Tschüss, Sommer!' },
        { key: 'd', text: 'Wasser im Sommer teurer' },
      ],
      items: [
        {
          num: 27,
          text: 'Der Sommer ist zu Ende. Das Wetter wird kalt und nass. Regen, Wind und kalte Temperaturen kommen vom Nordwesten nach Deutschland. Der Herbst ist da.',
          correct: 'c',
          explanation: 'The text announces summer is over and autumn has arrived → c.',
        },
        {
          num: 28,
          text: 'Es ist Sommer – endlich! Doch bei Temperaturen über 25°C braucht der Körper besonders viel Flüssigkeit. Daher soll man im Sommer 2–3 Liter Wasser am Tag trinken.',
          correct: 'a',
          explanation: 'Advising people to drink 2–3 liters of water a day → a.',
        },
        {
          num: 29,
          text: 'Sommer, Sonne, Badespaß: Der heiße Sommer bringt dieses Jahr mehr Gäste in die Schwimmbäder und Badeseen und sorgt für volle Kassen.',
          correct: 'b',
          explanation: 'More guests visiting swimming pools and bathing lakes → b.',
        },
      ],
    },
    teilB: {
      pointsPerItem: 3,
      letterText: `Guten Tag,\n\nwir laden Sie zu einer Busfahrt durch unsere Stadt ein. Wir zeigen Ihnen Schulen, Ämter, Geschäfte, Firmen und Sehenswürdigkeiten.\n\nDie Fahrt ist kostenlos und dauert ca. zwei Stunden. Wir treffen uns am Mittwoch um 9:00 Uhr vor dem Rathaus.\n\nMit freundlichen Grüßen\nDie Stadtverwaltung`,
      items: [
        { num: 30, statement: 'Die Fahrt kostet zwei Euro.', correct: '-', explanation: '„Die Fahrt ist kostenlos“ means free (0 €) → FALSCH (−).' },
        { num: 31, statement: 'Sie können auf der Fahrt die Stadt kennen lernen.', correct: '+', explanation: 'Shows schools, offices, shops, companies, and sights → RICHTIG (+).' },
        { num: 32, statement: 'Die Fahrt ist am Mittwochvormittag.', correct: '+', explanation: 'Wednesday at 9:00 Uhr is morning (Vormittag) → RICHTIG (+).' },
      ],
    },
    teilC: {
      pointsPerItem: 2,
      intro: 'Sie sind neu in Deutschland und möchten Menschen kennen lernen. Welche Internetadresse passt?',
      items: [
        {
          num: 33,
          situation: 'Sie möchten zusammen mit anderen Menschen Sport machen.',
          question: 'Welche Internetadresse passt?',
          ads: [
            { key: 'a', url: 'www.fussballshow.net', title: 'Sie interessieren sich für Fußball?', body: 'Sie können alle wichtigen Spiele im Internet sehen auf www.fussballshow.net' },
            { key: 'b', url: 'www.schwarz-gelb.de', title: 'Sportverein Schwarz-Gelb', body: 'Nette Leute treffen sich beim Sportverein Schwarz-Gelb · Fußball · Laufen · Gymnastik' },
          ],
          correct: 'b',
          explanation: 'Option a is only watching football online; b is a sports club to do sport with people.',
        },
        {
          num: 34,
          situation: 'Ihre Kinder sind drei und sechs Jahre alt. Sie möchten andere Familien mit kleinen Kindern kennen lernen.',
          question: 'Welche Internetadresse passt?',
          ads: [
            { key: 'a', url: 'www.mini-club.de', title: 'MINI-CLUB', body: 'Der Verein für Kinder von 0–12 Jahren und ihre Mamas und Papas. Wir spielen, essen und lachen zusammen.' },
            { key: 'b', url: 'www.stadtkino.net', title: 'Kindernachmittag im Stadtkino', body: 'Jeden Montag ab 15:00 Uhr. Wir zeigen nur Filme für Kinder von 6–12 Jahren.' },
          ],
          correct: 'a',
          explanation: 'Mini-Club covers ages 0–12 AND parents meeting together; cinema is only ages 6–12.',
        },
        {
          num: 35,
          situation: 'Sie möchten in einem Kurs Deutsch lernen.',
          question: 'Welche Internetadresse passt?',
          ads: [
            { key: 'a', url: 'www.deutschfueralle.net', title: 'Deutsch', body: 'alle Stufen · kleine Gruppen · vormittags, nachmittags, abends · erfahrene Lehrer' },
            { key: 'b', url: 'www.wortschatz.net', title: 'Deutsch', body: 'Wortschatzübungen mit Bildern für Computer und Smartphones' },
          ],
          correct: 'a',
          explanation: 'Option a offers taught courses with groups & teachers; b is only self-study vocab exercises.',
        },
      ],
    },
  },
  schreiben: {
    durationMin: 15,
    teilA: {
      pointsPerItem: 0.5,
      formTitle: 'Anmeldung · Fußballverein FSV Rot-Weiß',
      introParagraph:
        'Ihr Freund Muhammad Karam möchte sich bei einem Fußballverein anmelden. Muhammad ist am 12. Dezember 1987 in Aleppo in Syrien geboren. Er ist verheiratet und wohnt in der Elefantengasse 3 in 60322 Frankfurt. Er hat ein Konto bei der Sparkasse Frankfurt. Seine Bankverbindung ist: BIC: HELADEF 1822; IBAN: DE26 5005 0201 0000 3374 65.',
      fields: [
        { num: 0, label: 'Nachname', prefilled: 'Karam' },
        { num: 0, label: 'Vorname', prefilled: 'Muhammad' },
        { num: 36, label: 'Straße', acceptedAnswers: ['Elefantengasse 3', 'Elefantengasse3'], placeholder: 'Straße und Hausnummer' },
        { num: 37, label: 'Postleitzahl und Stadt', acceptedAnswers: ['60322 Frankfurt', '60322 Frankfurt am Main'], placeholder: 'PLZ Stadt' },
        { num: 38, label: 'Geburtsdatum', acceptedAnswers: ['12. Dezember 1987', '12.12.1987', '12.12.87', '12 Dezember 1987'], placeholder: 'TT.MM.JJJJ' },
        { num: 0, label: 'Geburtsort', prefilled: 'Aleppo in Syrien' },
        { num: 39, label: 'Familienstand', acceptedAnswers: ['verheiratet'], placeholder: 'z. B. ledig / verheiratet' },
        { num: 40, label: 'Bank', acceptedAnswers: ['Sparkasse Frankfurt', 'Sparkasse'], placeholder: 'Name der Bank' },
        { num: 0, label: 'BIC', prefilled: 'HELADEF 1822' },
        { num: 0, label: 'IBAN', prefilled: 'DE26 5005 0201 0000 3374 65' },
      ],
    },
    teilB: {
      maxPoints: 7.5,
      situation: 'Familie Müller hilft Ihnen in Deutschland. Sie wollen Familie Müller danke sagen und die Familie zu einem Treffen einladen. Schreiben Sie eine kurze E-Mail an Familie Müller (~30 Wörter):',
      contentPoints: [
        'Danke für …',
        'Wo Sie sich treffen möchten',
        'Wann Sie sich treffen möchten',
      ],
      exampleStarters: ['Liebe Familie Müller,', 'vielen Dank für …', 'Ich habe eine Idee: Wollen wir uns …', 'Vielleicht …', 'Wann …?'],
      minWords: 25,
      modelAnswer: `Liebe Familie Müller,\n\nvielen Dank für Ihre freundliche Hilfe! Ich möchte Sie gern zum Kaffee einladen. Wollen wir uns am Samstag um 15 Uhr im Café Central treffen? Bitte schreiben Sie mir kurz.\n\nHerzliche Grüße\nAli`,
    },
  },
  sprechen: {
    durationMin: 15,
    teilA: {
      maxPoints: 6,
      keywords: ['Name?', 'Alter?', 'Wohnort?', 'Familie?', 'Sprachen?', 'Beruf?', 'Hobby?'],
      exampleIntro: 'Mein Name ist … Ich bin … Jahre alt. Ich komme aus … Ich lebe in … Ich spreche Deutsch, … und ein bisschen … Von Beruf bin ich … Mein Hobby ist …',
      spellingPrompt: 'Können Sie bitte Ihren Familiennamen / Ihre Straße buchstabieren?',
      numberPrompt: 'Und wie ist Ihre Telefonnummer / Hausnummer?',
    },
    teilB: {
      maxPoints: 7,
      themes: [
        {
          theme: 'Thema 1: Deutschkurs',
          cards: [
            { word: 'Buch', sampleQuestion: 'Welches Buch brauchen wir für den Deutschkurs?', sampleAnswer: 'Wir brauchen das Buch „Schritte Plus Neu A1“.' },
            { word: 'Lehrer', sampleQuestion: 'Wie heißt Ihr Lehrer?', sampleAnswer: 'Mein Lehrer heißt Stephan.' },
            { word: 'Computer', sampleQuestion: 'Lernen Sie auch am Computer?', sampleAnswer: 'Ja, ich mache oft Übungen am Computer.' },
            { word: 'Lesen', sampleQuestion: 'Lesen Sie gern auf Deutsch?', sampleAnswer: 'Ja, ich lese kurze Texte und E-Mails auf Deutsch.' },
            { word: 'Hausaufgaben', sampleQuestion: 'Machen Sie jeden Tag Hausaufgaben?', sampleAnswer: 'Ja, ich mache abends eine halbe Stunde Hausaufgaben.' },
            { word: 'Stift', sampleQuestion: 'Haben Sie bitte einen Stift für mich?', sampleAnswer: 'Ja, natürlich! Hier, bitte.' },
          ],
        },
        {
          theme: 'Thema 2: Einkaufen',
          cards: [
            { word: 'Gemüse', sampleQuestion: 'Wo kaufen Sie frisches Gemüse?', sampleAnswer: 'Ich kaufe Gemüse auf dem Markt oder im Supermarkt.' },
            { word: 'Kasse', sampleQuestion: 'Entschuldigung, wo ist die Kasse?', sampleAnswer: 'Die Kasse ist dort vorne rechts.' },
            { word: 'Supermarkt', sampleQuestion: 'Gibt es hier einen Supermarkt?', sampleAnswer: 'Ja, gleich um die Ecke in der Hauptstraße.' },
            { word: 'Geld', sampleQuestion: 'Kann man hier mit Karte oder nur mit Geld bezahlen?', sampleAnswer: 'Sie können bar oder mit Karte bezahlen.' },
            { word: 'Kaufhaus', sampleQuestion: 'Wann öffnet das Kaufhaus?', sampleAnswer: 'Das Kaufhaus öffnet um 9:30 Uhr.' },
            { word: 'Brot', sampleQuestion: 'Wie viel kostet das Brot?', sampleAnswer: 'Das Brot kostet zwei Euro fünfzig.' },
          ],
        },
      ],
    },
    teilC: {
      maxPoints: 7,
      cards: [
        { id: 'c1', label: 'Kuchen', iconName: 'cake', sampleRequest: 'Möchten Sie ein Stück Kuchen essen?', sampleReaction: 'Ja, gerne! Der Kuchen sieht sehr lecker aus.', translation: 'Would you like a piece of cake?' },
        { id: 'c2', label: 'Blumen', iconName: 'flower', sampleRequest: 'Ich möchte Blumen kaufen. Kannst du mir helfen?', sampleReaction: 'Gern, diese gelben Tulpen sind sehr schön.', translation: 'I would like to buy flowers. Can you help me?' },
        { id: 'c3', label: 'Laptop', iconName: 'laptop', sampleRequest: 'Könnte ich bitte kurz deinen Laptop benutzen?', sampleReaction: 'Natürlich, hier ist er!', translation: 'Could I please use your laptop briefly?' },
        { id: 'c4', label: 'Bananen', iconName: 'banana', sampleRequest: 'Kaufst du bitte drei Bananen im Supermarkt?', sampleReaction: 'Klar, ich bringe welche mit.', translation: 'Please buy three bananas at the supermarket?' },
        { id: 'c5', label: 'Saft', iconName: 'glass', sampleRequest: 'Darf ich dir ein Glas Orangensaft anbieten?', sampleReaction: 'Vielen Dank, das ist sehr nett!', translation: 'May I offer you a glass of orange juice?' },
        { id: 'c6', label: 'Äpfel', iconName: 'apple', sampleRequest: 'Lass uns Äpfel essen!', sampleReaction: 'Gerne. Ich habe Hunger.', translation: 'Let us eat apples!' },
        { id: 'c7', label: 'Stuhl', iconName: 'chair', sampleRequest: 'Können Sie mir bitte einen Stuhl geben?', sampleReaction: 'Ja, selbstverständlich. Bitte nehmen Sie Platz.', translation: 'Could you please give me a chair?' },
        { id: 'c8', label: 'Bleistifte', iconName: 'pencil', sampleRequest: 'Hast du bitte einen Bleistift für mich?', sampleReaction: 'Ja, hier bitte! Brauchst du auch einen Radiergummi?', translation: 'Do you have a pencil for me?' },
        { id: 'c9', label: 'Briefmarken', iconName: 'stamp', sampleRequest: 'Entschuldigung, wo kann ich Briefmarken kaufen?', sampleReaction: 'Briefmarken bekommen Sie bei der Post oder am Kiosk.', translation: 'Excuse me, where can I buy stamps?' },
        { id: 'c10', label: 'Milch', iconName: 'milk', sampleRequest: 'Haben wir noch Milch im Kühlschrank?', sampleReaction: 'Nein, leider nicht. Ich kaufe heute Nachmittag zwei Flaschen.', translation: 'Do we still have milk in the fridge?' },
        { id: 'c11', label: 'Zeitung', iconName: 'newspaper', sampleRequest: 'Darf ich deine Zeitung kurz lesen?', sampleReaction: 'Ja, klar, ich bin schon fertig damit.', translation: 'May I read your newspaper briefly?' },
        { id: 'c12', label: 'Handy', iconName: 'smartphone', sampleRequest: 'Mein Handy hat keinen Akku. Darf ich kurz telefonieren?', sampleReaction: 'Kein Problem, hier ist mein Handy.', translation: 'My phone is out of battery. May I make a quick call?' },
      ],
    },
  },
};

/* ───────────────────────────────────────────────────────────────
   START DEUTSCH 1 — AUTHENTIC STUDIO AUDIO HÖREN (Übungstest 1)
   MP3 Path: ./assets/aistudio/telc_deutsch_a1_uebungstest_1_54c87548.mp3 (16:53)
   ─────────────────────────────────────────────────────────────── */
export interface AudioChapterQuestion {
  num: number;
  isExample?: boolean;
  startSec: number;
  endSec: number;
  prompt: string;
  options: { key: 'a' | 'b' | 'c' | '+' | '-'; text: string }[];
  correct: 'a' | 'b' | 'c' | '+' | '-';
  maxPlays: number;
  transcriptHint: string;
  explanation: string;
}

export interface StartDeutsch1AudioExam {
  id: string;
  title: string;
  subtitle: string;
  audioUrl: string;
  totalDurationSec: number;
  parts: {
    partNumber: 1 | 2 | 3;
    title: string;
    instructions: string;
    maxPlaysLabel: string;
    items: AudioChapterQuestion[];
  }[];
}

export const START_DEUTSCH_1_AUDIO_TEST_1: StartDeutsch1AudioExam = {
  id: 'start-deutsch-1-audio-1',
  title: 'Start Deutsch 1 (telc A1) — Official Studio Hören',
  subtitle: 'Authentic studio-recorded Hören audio track (16:53) with chapter playback, replay limits, and instant 25-point scoring.',
  audioUrl: './assets/aistudio/telc_deutsch_a1_uebungstest_1_54c87548.mp3',
  totalDurationSec: 1013,
  parts: [
    {
      partNumber: 1,
      title: 'Teil 1 · Kurze Gespräche (Aufgaben 1–6)',
      instructions: 'Was ist richtig? Kreuzen Sie an: a, b oder c. Sie hören jeden Text zweimal.',
      maxPlaysLabel: '2× playback (exam rule)',
      items: [
        {
          num: 0,
          isExample: true,
          startSec: 48,
          endSec: 102,
          prompt: 'Beispiel: Welche Zimmernummer hat Herr Schneider?',
          options: [
            { key: 'a', text: 'Zimmer 2' },
            { key: 'b', text: 'Zimmer 245' },
            { key: 'c', text: 'Zimmer 254' },
          ],
          correct: 'c',
          maxPlays: 2,
          transcriptHint: 'Betriebsrat Herr Schneider, zweiter Stock, Zimmer 254.',
          explanation: 'The reception directs the visitor to Zimmer 254 in the 2nd floor.',
        },
        {
          num: 1,
          startSec: 121,
          endSec: 170,
          prompt: 'Was kostet der Pullover?',
          options: [
            { key: 'a', text: '30,00 Euro' },
            { key: 'b', text: '19,95 Euro' },
            { key: 'c', text: '9,95 Euro' },
          ],
          correct: 'b',
          maxPlays: 2,
          transcriptHint: 'Der Pullover ist 30 % billiger und kostet jetzt 19,95 €.',
          explanation: '30% off is the discount, while the actual price is 19,95 €.',
        },
        {
          num: 2,
          startSec: 188,
          endSec: 225,
          prompt: 'Wie spät ist es?',
          options: [
            { key: 'a', text: '15:00 Uhr' },
            { key: 'b', text: '16:00 Uhr' },
            { key: 'c', text: '17:00 Uhr' },
          ],
          correct: 'c',
          maxPlays: 2,
          transcriptHint: 'Es ist gleich fünf Uhr.',
          explanation: '„Gleich fünf Uhr“ in the afternoon is 17:00 Uhr.',
        },
        {
          num: 3,
          startSec: 245,
          endSec: 306,
          prompt: 'Was isst der Mann?',
          options: [
            { key: 'a', text: 'Bratwurst mit Salat' },
            { key: 'b', text: 'Pommes' },
            { key: 'c', text: 'Gemischten Salat' },
          ],
          correct: 'b',
          maxPlays: 2,
          transcriptHint: 'Er isst kein Fleisch und Salat ist leider aus — also nimmt er Pommes.',
          explanation: 'No meat rules out sausage; salad is sold out, so he orders Pommes.',
        },
        {
          num: 4,
          startSec: 324,
          endSec: 356,
          prompt: 'Wie alt ist der Sohn von Frau Heger?',
          options: [
            { key: 'a', text: '3 Jahre' },
            { key: 'b', text: '8 Jahre' },
            { key: 'c', text: '9 Jahre' },
          ],
          correct: 'c',
          maxPlays: 2,
          transcriptHint: 'Seit gestern ist er 9 Jahre alt und geht in die 3. Klasse.',
          explanation: 'He turned 9 yesterday (3rd grade is a distractor for the number 3).',
        },
        {
          num: 5,
          startSec: 375,
          endSec: 411,
          prompt: 'Wo geht der Mann in den zweiten Stock?',
          options: [
            { key: 'a', text: 'Mit der Rolltreppe' },
            { key: 'b', text: 'Mit dem Aufzug rechts um die Ecke' },
            { key: 'c', text: 'Über die Treppe links' },
          ],
          correct: 'b',
          maxPlays: 2,
          transcriptHint: 'Die Rolltreppe ist kaputt. Gehen Sie rechts um die Ecke zum Aufzug.',
          explanation: 'The escalator is out of order; take the lift around the corner on the right.',
        },
        {
          num: 6,
          startSec: 430,
          endSec: 475,
          prompt: 'Wohin fährt Herr Albers in Urlaub?',
          options: [
            { key: 'a', text: 'Für zwei Wochen nach Italien' },
            { key: 'b', text: 'Für drei Wochen nach Polen' },
            { key: 'c', text: 'Für drei Tage nach Berlin' },
          ],
          correct: 'b',
          maxPlays: 2,
          transcriptHint: 'Morgen fährt er für drei Wochen nach Polen zu Verwandten.',
          explanation: 'Herr Albers travels to Poland for 3 weeks to visit relatives.',
        },
      ],
    },
    {
      partNumber: 2,
      title: 'Teil 2 · Durchsagen (Aufgaben 7–10)',
      instructions: 'Kreuzen Sie an: Richtig (+) oder Falsch (−). Sie hören jeden Text EINMAL.',
      maxPlaysLabel: '1× playback (official rule)',
      items: [
        {
          num: 0,
          isExample: true,
          startSec: 505,
          endSec: 527,
          prompt: 'Beispiel: Katrin Gundlach soll zum Informationsschalter in Ankunftshalle C kommen.',
          options: [
            { key: '+', text: 'Richtig (+)' },
            { key: '-', text: 'Falsch (−)' },
          ],
          correct: '+',
          maxPlays: 1,
          transcriptHint: 'Fluggast Katrin Gundlach aus Budapest wird zum Informationsschalter Ankunftshalle C gebeten.',
          explanation: 'Exact match with the airport announcement.',
        },
        {
          num: 7,
          startSec: 546,
          endSec: 575,
          prompt: 'Der Weißwein im dritten Stock ist billiger als der Rotwein.',
          options: [
            { key: '+', text: 'Richtig (+)' },
            { key: '-', text: 'Falsch (−)' },
          ],
          correct: '-',
          maxPlays: 1,
          transcriptHint: 'Weißwein kostet 12,78 €, Rotwein kostet 9,88 € im dritten Stock.',
          explanation: 'White wine (12,78 €) is MORE expensive than red wine (9,88 €) → FALSCH (−).',
        },
        {
          num: 8,
          startSec: 594,
          endSec: 615,
          prompt: 'Die Reisegruppe trifft sich um 12:30 Uhr wieder am Bus.',
          options: [
            { key: '+', text: 'Richtig (+)' },
            { key: '-', text: 'Falsch (−)' },
          ],
          correct: '+',
          maxPlays: 1,
          transcriptHint: 'Eine Stunde Pause bei Würzburg — treffen um halb eins am Bus.',
          explanation: '„halb eins“ = 12:30 Uhr → RICHTIG (+).',
        },
        {
          num: 9,
          startSec: 635,
          endSec: 662,
          prompt: 'Die Fahrgäste sollen jetzt sofort aus dem Zug aussteigen.',
          options: [
            { key: '+', text: 'Richtig (+)' },
            { key: '-', text: 'Falsch (−)' },
          ],
          correct: '-',
          maxPlays: 1,
          transcriptHint: 'Außerplanmäßiger Halt — bitte nicht aussteigen! Ankunft in Bonn-Bad Godesberg in wenigen Minuten.',
          explanation: 'The conductor asks passengers NOT to get off → FALSCH (−).',
        },
        {
          num: 10,
          startSec: 681,
          endSec: 706,
          prompt: 'Der Schalter F7 für den Flug LH 737 nach Warschau schließt gleich.',
          options: [
            { key: '+', text: 'Richtig (+)' },
            { key: '-', text: 'Falsch (−)' },
          ],
          correct: '+',
          maxPlays: 1,
          transcriptHint: 'Flug LH 737 nach Warschau: Schalter F7 schließt in wenigen Minuten.',
          explanation: 'Matches the boarding announcement directly → RICHTIG (+).',
        },
      ],
    },
    {
      partNumber: 3,
      title: 'Teil 3 · Telefonansagen & Mailbox (Aufgaben 11–15)',
      instructions: 'Was ist richtig? Kreuzen Sie an: a, b oder c. Sie hören jeden Text zweimal.',
      maxPlaysLabel: '2× playback (exam rule)',
      items: [
        {
          num: 11,
          startSec: 739,
          endSec: 784,
          prompt: 'Wie lautet die neue Telefonnummer der Auskunft?',
          options: [
            { key: 'a', text: '11 8 33' },
            { key: 'b', text: '11 8 83' },
            { key: 'c', text: '11 3 88' },
          ],
          correct: 'a',
          maxPlays: 2,
          transcriptHint: 'Die Nummer hat sich geändert: Bitte wählen Sie ab sofort die 11 8 33.',
          explanation: 'The recorded Telekom message gives 11 8 33.',
        },
        {
          num: 12,
          startSec: 802,
          endSec: 830,
          prompt: 'Wo möchte Boris von Jan am Bahnhof abgeholt werden?',
          options: [
            { key: 'a', text: 'Am Gleis 4' },
            { key: 'b', text: 'An der Information' },
            { key: 'c', text: 'Vor dem Café' },
          ],
          correct: 'b',
          maxPlays: 2,
          transcriptHint: 'Boris ruft aus dem Zug an und bittet Jan, ihn an der Information zu treffen.',
          explanation: 'Boris says to meet him „an der Information“.',
        },
        {
          num: 13,
          startSec: 848,
          endSec: 889,
          prompt: 'Wie lange wartet Boris noch am Bahnhof?',
          options: [
            { key: 'a', text: 'Bis halb zwei' },
            { key: 'b', text: 'Bis zwei Uhr, dann nimmt er ein Taxi' },
            { key: 'c', text: 'Bis halb drei' },
          ],
          correct: 'b',
          maxPlays: 2,
          transcriptHint: 'Er wartet noch 10 Minuten bis zwei Uhr, dann fährt er mit dem Taxi.',
          explanation: 'He gives Jan until 2:00 („bis zwei“) before taking a taxi.',
        },
        {
          num: 14,
          startSec: 908,
          endSec: 941,
          prompt: 'Wann kann Frau/Herr Rogala kommen?',
          options: [
            { key: 'a', text: 'Am Freitag' },
            { key: 'b', text: 'Am Samstag' },
            { key: 'c', text: 'Am Sonntag' },
          ],
          correct: 'c',
          maxPlays: 2,
          transcriptHint: 'Samstag geht es leider nicht, aber am Sonntag habe ich Zeit.',
          explanation: 'Saturday is cancelled; Sunday („Sonntag“) is free.',
        },
        {
          num: 15,
          startSec: 959,
          endSec: 993,
          prompt: 'Was ist Walters Problem?',
          options: [
            { key: 'a', text: 'Sein Telefon ist kaputt' },
            { key: 'b', text: 'Er kann nichts drucken' },
            { key: 'c', text: 'Er hat keinen Strom' },
          ],
          correct: 'b',
          maxPlays: 2,
          transcriptHint: 'Walter sagt zu Alex: Computerfehler — ich kann nichts drucken!',
          explanation: 'Walter asks Alex to help because his printer/computer will not print.',
        },
      ],
    },
  ],
};

/* ───────────────────────────────────────────────────────────────
   ORIGINAL RANDOMIZED EXACT-FORMAT A1 VARIANT GENERATOR
   Gives a completely fresh exact-format 100-pt A1 simulation every attempt!
   ─────────────────────────────────────────────────────────────── */
function pick<T>(arr: T[], idxOffset = 0): T {
  return arr[(Math.floor(Math.random() * arr.length) + idxOffset) % arr.length];
}

const VARIANT_EMAIL_PAIRS: { pair: [ClozeEmailBlock, ClozeEmailBlock] }[] = [
  {
    pair: [
      {
        header: 'E-Mail 1 · Aufgaben 1–5',
        greeting: 'Lieber Lukas,',
        bodyTemplate:
          'vielen Dank für {{1}} Einladung! Ich komme {{2}} Samstag sehr gern zu deiner Party. Soll ich {{3}} mitbringen? Ich backe gern einen Kuchen {{4}} kaufe Getränke ein. Wann fängt die Party genau {{5}}?',
        closingTemplate: 'Bis bald\nMaya',
        items: [
          { num: 1, options: [{ key: 'a', text: 'deine' }, { key: 'b', text: 'deinen' }], correct: 'a', explanation: '„die Einladung“ is feminine → Akkusativ „deine“.' },
          { num: 2, options: [{ key: 'a', text: 'am' }, { key: 'b', text: 'im' }], correct: 'a', explanation: 'Days of the week use „am“ (am Samstag).' },
          { num: 3, options: [{ key: 'a', text: 'etwas' }, { key: 'b', text: 'nichts' }], correct: 'a', explanation: 'Polite offer: „Soll ich etwas mitbringen?“ (something).' },
          { num: 4, options: [{ key: 'a', text: 'weil' }, { key: 'b', text: 'oder' }], correct: 'b', explanation: 'Offering two options uses „oder“ (or).' },
          { num: 5, options: [{ key: 'a', text: 'an' }, { key: 'b', text: 'auf' }], correct: 'a', explanation: 'Separable verb „anfangen“ sends „an“ to the end.' },
        ],
      },
      {
        header: 'E-Mail 2 · Aufgaben 6–10',
        greeting: 'Liebe Maya,',
        bodyTemplate:
          'super, dass du kommst! Wir {{6}} um 19 Uhr an. Ein Salat oder Getränke {{7}} perfekt. Du kannst gern {{8}} Freund mitbringen. Meine Wohnung ist {{9}} der dritten Etage links. Ich freue {{10}} schon sehr!',
        closingTemplate: 'Viele Grüße\nLukas',
        items: [
          { num: 6, options: [{ key: 'a', text: 'fangen' }, { key: 'b', text: 'fängt' }], correct: 'a', explanation: '„wir“ takes the plural ending „-en“: wir fangen an.' },
          { num: 7, options: [{ key: 'a', text: 'ist' }, { key: 'b', text: 'wären' }], correct: 'b', explanation: 'Polite/conditional plural: „wären perfekt“ (would be perfect).' },
          { num: 8, options: [{ key: 'a', text: 'einen' }, { key: 'b', text: 'ein' }], correct: 'a', explanation: '„der Freund“ is masculine → Akkusativ „einen“.' },
          { num: 9, options: [{ key: 'a', text: 'in' }, { key: 'b', text: 'zu' }], correct: 'a', explanation: 'Location on a floor: „in der dritten Etage“.' },
          { num: 10, options: [{ key: 'a', text: 'mir' }, { key: 'b', text: 'mich' }], correct: 'b', explanation: 'Reflexive „sich freuen“ uses Akkusativ: ich freue mich.' },
        ],
      },
    ],
  },
  {
    pair: [
      {
        header: 'E-Mail 1 · Aufgaben 1–5',
        greeting: 'Liebe Sara,',
        bodyTemplate:
          'ich bin jetzt {{1}} zwei Wochen in München und habe {{2}} schöne Wohnung gefunden. Leider fehlt mir noch ein Tisch. Kennst du {{3}} gutes Möbelgeschäft? Am Wochenende habe ich frei und {{4}} dich gern einladen. Hast du {{5}}?',
        closingTemplate: 'Herzliche Grüße\nKarim',
        items: [
          { num: 1, options: [{ key: 'a', text: 'seit' }, { key: 'b', text: 'für' }], correct: 'a', explanation: 'Ongoing duration from the past into now uses „seit“.' },
          { num: 2, options: [{ key: 'a', text: 'ein' }, { key: 'b', text: 'eine' }], correct: 'b', explanation: '„die Wohnung“ is feminine → Akkusativ „eine“.' },
          { num: 3, options: [{ key: 'a', text: 'ein' }, { key: 'b', text: 'einen' }], correct: 'a', explanation: '„das Geschäft“ is neuter → Akkusativ „ein“.' },
          { num: 4, options: [{ key: 'a', text: 'möchte' }, { key: 'b', text: 'möchtest' }], correct: 'a', explanation: 'Subject is „ich“ → „möchte“.' },
          { num: 5, options: [{ key: 'a', text: 'Zeit' }, { key: 'b', text: 'Uhr' }], correct: 'a', explanation: 'Fixed phrase: „Hast du Zeit?“ (Do you have time?).' },
        ],
      },
      {
        header: 'E-Mail 2 · Aufgaben 6–10',
        greeting: 'Lieber Karim,',
        bodyTemplate:
          'herzlichen Glückwunsch zur Wohnung! Ich weiß, {{6}} man günstige Möbel bekommt. In der Nähe {{7}} Bahnhofs gibt es einen großen Laden. Wollen wir {{8}} Samstag zusammen dorthin fahren? Ruf mich an, {{9}} du möchtest. Bis {{10}}!',
        closingTemplate: 'Liebe Grüße\nSara',
        items: [
          { num: 6, options: [{ key: 'a', text: 'wo' }, { key: 'b', text: 'wer' }], correct: 'a', explanation: 'Place question word: „wo man günstige Möbel bekommt“.' },
          { num: 7, options: [{ key: 'a', text: 'dem' }, { key: 'b', text: 'des' }], correct: 'b', explanation: '„in der Nähe“ takes Genitiv: „des Bahnhofs“.' },
          { num: 8, options: [{ key: 'a', text: 'am' }, { key: 'b', text: 'um' }], correct: 'a', explanation: 'Days take „am“: am Samstag.' },
          { num: 9, options: [{ key: 'a', text: 'wenn' }, { key: 'b', text: 'aber' }], correct: 'a', explanation: 'Conditional „if“ = „wenn“.' },
          { num: 10, options: [{ key: 'a', text: 'bald' }, { key: 'b', text: 'gern' }], correct: 'a', explanation: 'Standard farewell: „Bis bald!“ (See you soon!).' },
        ],
      },
    ],
  },
];

const VARIANT_FORMS: {
  formTitle: string;
  introParagraph: string;
  fields: FormFillField[];
}[] = [
  {
    formTitle: 'Anmeldung · Stadtbibliothek Leipzig',
    introParagraph:
      'Ihre Freundin Elena Novak möchte einen Bibliotheksausweis bekommen. Elena ist am 4. Mai 1994 in Brünn geboren. Sie ist ledig und wohnt in der Beethovenstraße 18 in 04107 Leipzig. Ihre E-Mail-Adresse ist elena.novak@mail.de und sie hat ein Konto bei der Deutschen Bank.',
    fields: [
      { num: 0, label: 'Nachname', prefilled: 'Novak' },
      { num: 0, label: 'Vorname', prefilled: 'Elena' },
      { num: 36, label: 'Straße', acceptedAnswers: ['Beethovenstraße 18', 'Beethovenstr. 18'], placeholder: 'Straße und Hausnummer' },
      { num: 37, label: 'PLZ und Stadt', acceptedAnswers: ['04107 Leipzig'], placeholder: 'PLZ Stadt' },
      { num: 38, label: 'Geburtsdatum', acceptedAnswers: ['4. Mai 1994', '04.05.1994', '4.5.1994', '04. Mai 1994'], placeholder: 'TT.MM.JJJJ' },
      { num: 39, label: 'Familienstand', acceptedAnswers: ['ledig'], placeholder: 'ledig / verheiratet' },
      { num: 40, label: 'Bank', acceptedAnswers: ['Deutsche Bank'], placeholder: 'Name der Bank' },
    ],
  },
  {
    formTitle: 'Anmeldung · Volkshochschule Bremen',
    introParagraph:
      'Ihr Kollege Mateo Silva meldet sich für einen Deutschkurs an. Mateo ist am 22. August 1990 in Porto geboren. Er ist verheiratet und wohnt in der Marktstraße 7 in 28195 Bremen. Er bezahlt über sein Konto bei der Commerzbank Bremen.',
    fields: [
      { num: 0, label: 'Nachname', prefilled: 'Silva' },
      { num: 0, label: 'Vorname', prefilled: 'Mateo' },
      { num: 36, label: 'Straße', acceptedAnswers: ['Marktstraße 7', 'Marktstr. 7'], placeholder: 'Straße und Hausnummer' },
      { num: 37, label: 'PLZ und Stadt', acceptedAnswers: ['28195 Bremen'], placeholder: 'PLZ Stadt' },
      { num: 38, label: 'Geburtsdatum', acceptedAnswers: ['22. August 1990', '22.08.1990', '22.8.1990'], placeholder: 'TT.MM.JJJJ' },
      { num: 39, label: 'Familienstand', acceptedAnswers: ['verheiratet'], placeholder: 'ledig / verheiratet' },
      { num: 40, label: 'Bank', acceptedAnswers: ['Commerzbank Bremen', 'Commerzbank'], placeholder: 'Name der Bank' },
    ],
  },
];

const VARIANT_WRITINGS = [
  {
    situation: 'Ihr Freund Tobias hat am nächsten Wochenende Geburtstag. Sie können leider nicht kommen. Schreiben Sie eine kurze E-Mail an Tobias (~30 Wörter):',
    contentPoints: ['Entschuldigung: Warum können Sie nicht kommen?', 'Glückwünsche zum Geburtstag', 'Wann möchten Sie sich später treffen?'],
    exampleStarters: ['Lieber Tobias,', 'alles Gute …', 'Es tut mir leid, aber …', 'Wollen wir uns …?'],
    modelAnswer: `Lieber Tobias,\n\nherzlichen Glückwunsch zum Geburtstag! Leider kann ich am Samstag nicht kommen, weil ich arbeiten muss. Wollen wir uns am Dienstag auf einen Kaffee treffen? Viele Grüße\nAnna`,
  },
  {
    situation: 'Ihre Kursleiterin Frau Becker hat Sie gefragt, warum Sie morgen fehlen. Schreiben Sie eine kurze E-Mail an Frau Becker (~30 Wörter):',
    contentPoints: ['Warum kommen Sie morgen nicht?', 'Fragen Sie nach den Hausaufgaben', 'Wann kommen Sie wieder in den Kurs?'],
    exampleStarters: ['Sehr geehrte Frau Becker,', 'leider kann ich morgen …', 'Können Sie mir bitte …?', 'Mit freundlichen Grüßen'],
    modelAnswer: `Sehr geehrte Frau Becker,\n\nleider kann ich morgen nicht in den Deutschkurs kommen, weil ich einen Arzttermin habe. Was ist die Hausaufgabe für übermorgen? Am Donnerstag bin ich wieder da.\n\nMit freundlichen Grüßen\nAli`,
  },
];

const VARIANT_LISTENING_SETS = [
  {
    teilA: [
      { num: 11, situation: 'Sie hören eine Nachricht auf der Mailbox.', statement: 'Der Zahnarzttermin ist heute Nachmittag.', correct: '-' as const, transcript: 'Guten Tag, hier ist die Praxis Dr. Meier. Ihr Termin heute Nachmittag fällt leider aus. Bitte kommen Sie morgen um 10:30 Uhr.', explanation: 'Today’s appointment is cancelled and moved to tomorrow morning → FALSCH (−).' },
      { num: 12, situation: 'Sie sind am Bahnhof und hören eine Durchsage.', statement: 'Der Zug nach Hamburg hat zwanzig Minuten Verspätung.', correct: '+' as const, transcript: 'Achtung auf Gleis 5! Der ICE nach Hamburg hat heute etwa zwanzig Minuten Verspätung. Wir bitten um Verständnis.', explanation: 'The ICE to Hamburg is delayed by 20 minutes → RICHTIG (+).' },
      { num: 13, situation: 'Sie hören eine Durchsage im Kaufhaus.', statement: 'Das Restaurant schließt um 18 Uhr.', correct: '-' as const, transcript: 'Liebe Gäste, unser Restaurant im vierten Stock ist heute bis 19:30 Uhr für Sie geöffnet.', explanation: 'It stays open until 19:30 Uhr, not 18 Uhr → FALSCH (−).' },
      { num: 14, situation: 'Sie hören eine Nachricht von Ihrem Freund Jonas.', statement: 'Jonas braucht Hilfe beim Umzug.', correct: '+' as const, transcript: 'Hallo! Ich ziehe am Samstag um und habe viele schwere Kartons. Kannst du mir um 10 Uhr helfen?', explanation: 'Jonas asks for help carrying boxes for his move → RICHTIG (+).' },
    ],
    teilB: [
      { num: 15, prompt: 'Wie viel kosten die Äpfel?', sentenceTemplate: 'Sie kosten _____ .', options: [{ key: 'a' as const, text: '2,40 €' }, { key: 'b' as const, text: '4,20 €' }], correct: 'a' as const, transcript: 'Was kostet ein Kilo Äpfel? – Ein Kilo kostet zwei Euro vierzig.', explanation: '„zwei Euro vierzig“ = 2,40 €.' },
      { num: 16, prompt: 'In welchem Raum ist der Kurs?', sentenceTemplate: 'Der Kurs ist in Raum _____ .', options: [{ key: 'a' as const, text: '314' }, { key: 'b' as const, text: '340' }], correct: 'a' as const, transcript: 'Unser Deutschkurs findet heute im Raum dreihundertvierzehn statt.', explanation: '„dreihundertvierzehn“ = 314.' },
      { num: 17, prompt: 'Wann beginnt der Film?', sentenceTemplate: 'Er beginnt um _____ .', options: [{ key: 'a' as const, text: '20:15 Uhr' }, { key: 'b' as const, text: '20:45 Uhr' }], correct: 'a' as const, transcript: 'Der Film beginnt pünktlich um zwanzig Uhr fünfzehn.', explanation: '„zwanzig Uhr fünfzehn“ = 20:15 Uhr.' },
      { num: 18, prompt: 'Wie viele Personen kommen zum Essen?', sentenceTemplate: 'Es kommen _____ Personen.', options: [{ key: 'a' as const, text: '6' }, { key: 'b' as const, text: '7' }], correct: 'b' as const, transcript: 'Einen Tisch für sieben Personen, bitte! – Gern, für heute Abend.', explanation: 'Seven people = 7.' },
      { num: 19, prompt: 'Wie buchstabiert man den Nachnamen?', sentenceTemplate: 'Ich buchstabiere _____ .', options: [{ key: 'a' as const, text: 'K-L-E-I-N' }, { key: 'b' as const, text: 'K-L-I-E-N' }], correct: 'a' as const, transcript: 'Wie schreibt man Ihren Namen? – K – L – E – I – N.', explanation: 'K-L-E-I-N = Klein.' },
    ],
  },
];

const VARIANT_HA_SETS = [
  {
    teilA: {
      partLabel: 'Hören und antworten, Teil A',
      instructions: 'Hören Sie drei kurze Aussagen oder Fragen. Wählen Sie die passende Antwort (a–d). Eine Antwort passt nicht.',
      pointsPerItem: 2,
      maxPlays: 2,
      options: [
        { key: 'a', text: 'Gern, in der Hauptstraße links.' },
        { key: 'b', text: 'Gute Besserung!' },
        { key: 'c', text: 'Nein, ich habe schon einen Termin.' },
        { key: 'd', text: 'Sehr gern, ich komme pünktlich!' },
      ],
      items: [
        { num: 20, audioText: 'Mir geht es heute nicht gut, ich habe Fieber.', correct: 'b', explanation: 'Someone is sick → „Gute Besserung!“ (Get well soon!).' },
        { num: 21, audioText: 'Können Sie mir sagen, wo die Apotheke ist?', correct: 'a', explanation: 'Asking for directions → „Gern, in der Hauptstraße links.“' },
        { num: 22, audioText: 'Möchtest du am Freitag mit ins Kino kommen?', correct: 'd', explanation: 'Invitation → „Sehr gern, ich komme pünktlich!“' },
      ],
    },
    teilB: {
      partLabel: 'Hören und antworten, Teil B',
      instructions: 'Hören Sie vier kurze Fragen. Wählen Sie die passende Antwort (e–i). Eine Antwort passt nicht.',
      pointsPerItem: 2,
      maxPlays: 2,
      options: [
        { key: 'e', text: 'Mit dem Bus Nummer 42.' },
        { key: 'f', text: 'Zwei Euro fünfzig, bitte.' },
        { key: 'g', text: 'Um Viertel vor neun.' },
        { key: 'h', text: 'Ja, hier ist ein Stift.' },
        { key: 'i', text: 'Aus der Türkei.' },
      ],
      items: [
        { num: 23, audioText: 'Woher kommen Sie?', correct: 'i', explanation: 'Origin question „Woher?“ → „Aus der Türkei.“' },
        { num: 24, audioText: 'Wie viel kostet das Brot?', correct: 'f', explanation: 'Price question → „Zwei Euro fünfzig, bitte.“' },
        { num: 25, audioText: 'Wann beginnt der Unterricht?', correct: 'g', explanation: 'Time question → „Um Viertel vor neun.“' },
        { num: 26, audioText: 'Wie fährst du zur Arbeit?', correct: 'e', explanation: 'Transport question → „Mit dem Bus Nummer 42.“' },
      ],
    },
  },
];

const VARIANT_LESEN_SETS = [
  {
    durationMin: 30,
    teilA: {
      pointsPerItem: 3,
      headlines: [
        { key: 'a', text: 'Neues Café am Marktplatz' },
        { key: 'b', text: 'Günstige Fahrräder zu verkaufen' },
        { key: 'c', text: 'Kein Unterricht am Freitag' },
        { key: 'd', text: 'Neue Öffnungszeiten im Schwimmbad' },
      ],
      items: [
        { num: 27, text: 'Liebe Kursteilnehmer! Am Freitag ist unsere Sprachschule wegen einer Lehrerfortbildung geschlossen. Wir sehen uns wieder am Montag um 9 Uhr.', correct: 'c', explanation: 'School is closed on Friday → „Kein Unterricht am Freitag“ (c).' },
        { num: 28, text: 'Endlich ist es so weit: Direkt neben dem Rathaus öffnet am Samstag das „Café Sonne“. Es gibt frischen Kuchen und italienischen Kaffee.', correct: 'a', explanation: 'Announcing a new café opening → a.' },
        { num: 29, text: 'Ab dem 1. Mai bleibt das Hallenbad länger offen! Von Montag bis Samstag können Sie jetzt von 7 Uhr bis 21 Uhr schwimmen.', correct: 'd', explanation: 'Longer opening hours at the pool → d.' },
      ],
    },
    teilB: {
      pointsPerItem: 3,
      letterText: `Liebe Nachbarinnen und Nachbarn,\n\nam Samstag machen wir ein kleines Hausfest im Garten. Es beginnt um 16:00 Uhr. Für Getränke und Grillwürstchen ist gesorgt — Sie können gern einen Salat oder Kuchen mitbringen.\n\nBei Regen treffen wir uns im großen Kellerraum.\n\nHerzliche Grüße\nFamilie Weber (2. Stock)`,
      items: [
        { num: 30, statement: 'Das Fest ist am Sonntagabend.', correct: '-' as const, explanation: 'It is on Saturday at 16:00 Uhr → FALSCH (−).' },
        { num: 31, statement: 'Die Nachbarn dürfen Salat oder Kuchen mitbringen.', correct: '+' as const, explanation: '„Sie können gern einen Salat oder Kuchen mitbringen.“ → RICHTIG (+).' },
        { num: 32, statement: 'Wenn es regnet, findet das Fest im Kellerraum statt.', correct: '+' as const, explanation: '„Bei Regen treffen wir uns im großen Kellerraum.“ → RICHTIG (+).' },
      ],
    },
    teilC: {
      pointsPerItem: 2,
      intro: 'Lesen Sie die Situationen und wählen Sie die passende Anzeige (a oder b).',
      items: [
        {
          num: 33,
          situation: 'Sie suchen ein günstiges Zimmer in einer Wohngemeinschaft (WG).',
          question: 'Welche Website passt?',
          ads: [
            { key: 'a' as const, url: 'www.luxury-hotel.de', title: 'Grand Hotel Zentrum', body: 'Komfortable Doppelzimmer mit Frühstücksbuffet ab 140 € pro Nacht.' },
            { key: 'b' as const, url: 'www.wg-leben.de', title: 'WG-Zimmer frei!', body: 'Studenten-WG sucht netten Mitbewohner. 16 qm, 340 € warm, Nähe Uni.' },
          ],
          correct: 'b' as const,
          explanation: 'Option b offers an affordable flatshare room (WG); a is an expensive hotel.',
        },
        {
          num: 34,
          situation: 'Ihr Fahrrad ist kaputt und Sie möchten es reparieren lassen.',
          question: 'Welche Website passt?',
          ads: [
            { key: 'a' as const, url: 'www.radwerkstatt-blitz.de', title: 'Fahrrad-Service Blitz', body: 'Reifen, Bremsen, Licht — schnelle Reparatur ohne Termin! Mo–Sa 9–18 Uhr.' },
            { key: 'b' as const, url: 'www.fahrrad-reisen.de', title: 'Radtouren an der Donau', body: 'Organisierte Fahrradurlaube im Sommer mit Gepäcktransport.' },
          ],
          correct: 'a' as const,
          explanation: 'Option a repairs bikes; b sells bicycle holiday tours.',
        },
        {
          num: 35,
          situation: 'Sie möchten am Abend spanisch kochen lernen.',
          question: 'Welche Website passt?',
          ads: [
            { key: 'a' as const, url: 'www.kochkurse-abend.de', title: 'Tapas & Paella Kurs', body: 'Jeden Donnerstag von 18:30 bis 21:00 Uhr. Zusammen kochen und genießen!' },
            { key: 'b' as const, url: 'www.el-sol-restaurant.de', title: 'Restaurant El Sol', body: 'Spanische Spezialitäten zum Mitnehmen oder hier essen. Geöffnet ab 17 Uhr.' },
          ],
          correct: 'a' as const,
          explanation: 'Option a is an evening cooking course; b is just a restaurant.',
        },
      ],
    },
  },
];

export function generateExactA1Variant(): ExactA1Exam {
  const emailPair = pick(VARIANT_EMAIL_PAIRS).pair;
  const form = pick(VARIANT_FORMS);
  const writing = pick(VARIANT_WRITINGS);
  const listeningSet = pick(VARIANT_LISTENING_SETS);
  const haSet = pick(VARIANT_HA_SETS);
  const lesenSet = pick(VARIANT_LESEN_SETS);
  const runCode = Math.floor(100 + Math.random() * 899);

  return {
    id: `telc-a1-variant-${Date.now()}-${runCode}`,
    title: `telc Deutsch A1 Exact-Format Variant #${runCode}`,
    subtitle: 'Original randomized A1 simulation following the exact 100-point official structure (Sprachbausteine, Hören, Lesen, Schreiben, Sprechen).',
    badge: `Fresh Variant #${runCode}`,
    isOfficialRef: false,
    passPoints: 60,
    totalPoints: 100,
    sprachbausteine: {
      durationMin: 10,
      pointsPerItem: 1.5,
      emails: emailPair,
    },
    hoeren: {
      durationMin: 15,
      teilA: {
        pointsPerItem: 3,
        maxPlays: 2,
        items: listeningSet.teilA,
      },
      teilB: {
        pointsPerItem: 1,
        maxPlays: 2,
        items: listeningSet.teilB,
      },
    },
    hoerenAntworten: haSet,
    lesen: lesenSet,
    schreiben: {
      durationMin: 15,
      teilA: {
        pointsPerItem: 0.5,
        formTitle: form.formTitle,
        introParagraph: form.introParagraph,
        fields: form.fields,
      },
      teilB: {
        maxPoints: 7.5,
        situation: writing.situation,
        contentPoints: writing.contentPoints,
        exampleStarters: writing.exampleStarters,
        minWords: 25,
        modelAnswer: writing.modelAnswer,
      },
    },
    sprechen: TELC_A1_ZUWANDERER_TEST_1.sprechen,
  };
}
