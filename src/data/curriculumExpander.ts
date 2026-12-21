import { Level, PracticeQuestion } from '../types/academy';
import { VOCABULARY_DB } from './vocabularyData';

function shuffleDet<T>(arr: T[], seed: number): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const r = Math.sin((i + 1) * (seed + 9.21)) * 10000;
    const j = Math.floor((r - Math.floor(r)) * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function mk(
  id: string,
  level: Level,
  topic: string,
  category: PracticeQuestion['category'],
  question: string,
  answer: string,
  distractors: string[],
  translation: string,
  explanation: string,
  seed: number
): PracticeQuestion {
  return {
    id,
    level,
    topic,
    category,
    type: 'multiple_choice',
    question,
    options: shuffleDet(Array.from(new Set([answer, ...distractors])).slice(0, 4), seed),
    answer,
    translation,
    explanation,
    difficulty: level === 'A1' ? 'easy' : level === 'A2' ? 'medium' : 'hard',
  };
}

const MODULE_SCENARIOS: Record<string, [string, string, string[], string, string][]> = {
  'L-A1-01': [
    ['How do you formally ask someone’s name?', 'Wie heißen Sie?', ['Wie heißt du?', 'Wer bist du?', 'Wo wohnst du?'], 'What is your name? (formal)', 'Use "Sie" with strangers and officials.'],
    ['How do you say "I come from India"?', 'Ich komme aus Indien.', ['Ich wohne aus Indien.', 'Ich bin aus Indien kommen.', 'Ich komme in Indien.'], 'I come from India.', 'Origin uses "kommen aus + Country".'],
    ['How do you greet someone at 9:00 AM?', 'Guten Morgen!', ['Gute Nacht!', 'Guten Abend!', 'Bis bald!'], 'Good morning!', '"Guten Morgen" is used in the morning.'],
    ['How do you ask "Where do you live?" (informal)?', 'Wo wohnst du?', ['Wohin wohnst du?', 'Woher wohnst du?', 'Wie wohnst du?'], 'Where do you live?', 'Static location uses "wo".'],
    ['Answer politely: "Wie geht es Ihnen?"', 'Danke, gut! Und Ihnen?', ['Ich heiße Anna.', 'Ich komme aus Spanien.', 'Es ist acht Uhr.'], 'Thanks, well! And you?', 'Match formal "Ihnen" in your return question.'],
    ['How do you ask someone to spell their name?', 'Können Sie das bitte buchstabieren?', ['Wie alt sind Sie?', 'Wo arbeiten Sie?', 'Was trinken Sie?'], 'Could you spell that please?', '"buchstabieren" = to spell.'],
    ['Complete: "Ich ___ in Berlin."', 'wohne', ['wohnst', 'wohnt', 'wohnen'], 'I live in Berlin.', '"ich" takes the -e ending.'],
    ['Complete: "Mein Name ___ Lukas."', 'ist', ['bin', 'bist', 'sind'], 'My name is Lukas.', '3rd person singular "Name" takes "ist".'],
    ['How do you introduce a friend?', 'Das ist meine Freundin Maria.', ['Das bin ich Maria.', 'Ich wohne Maria.', 'Wie geht Maria?'], 'This is my friend Maria.', 'Use "Das ist..." to introduce others.'],
    ['How do you say goodbye formally on the phone?', 'Auf Wiederhören!', ['Guten Appetit!', 'Gute Besserung!', 'Viel Spaß!'], 'Goodbye (on phone)!', '"Auf Wiederhören" is used on phone calls.'],
  ],
  'L-A1-02': [
    ['Complete: "Ich stehe um sieben Uhr ___."', 'auf', ['ein', 'aus', 'zu'], 'I get up at seven.', 'aufstehen is separable → auf goes to the end.'],
    ['How do you say "at 8:30 AM" in German?', 'um halb neun', ['um halb acht', 'um acht Uhr dreißig?', 'am acht dreißig'], 'at half past eight (8:30).', '"halb neun" means halfway TO nine (8:30)!'],
    ['Complete: "___ Montag arbeite ich im Büro."', 'Am', ['Um', 'Im', 'Zu'], 'On Monday I work at the office.', 'Days of the week use "am" (an + dem).'],
    ['Complete: "___ Winter ist es kalt."', 'Im', ['Am', 'Um', 'Aus'], 'In winter it is cold.', 'Seasons and months use "im" (in + dem).'],
    ['What does "Es ist Viertel vor zehn" mean?', '9:45', ['10:15', '9:15', '10:45'], 'It is quarter to ten.', '"vor" = before (to the hour).'],
    ['What does "Es ist Viertel nach zwei" mean?', '2:15', ['1:45', '2:45', '3:15'], 'It is quarter past two.', '"nach" = past the hour.'],
    ['Complete: "Ich ___ am Morgen Kaffee."', 'trinke', ['trinkst', 'trinkt', 'trinken'], 'I drink coffee in the morning.', 'First-person singular uses -e.'],
    ['Complete: "Wann ___ du einkaufen?"', 'gehst', ['geht', 'gehe', 'gehen'], 'When do you go shopping?', '"du" takes -st.'],
    ['Pick correct word order: "am Abend / fern / ich / sehe"', 'Am Abend sehe ich fern.', ['Am Abend ich sehe fern.', 'Ich am Abend fern sehe.', 'Am Abend fern ich sehe.'], 'In the evening I watch TV.', 'Time Pos 1 → verb Pos 2 → subject Pos 3 → prefix at end.'],
    ['Complete: "Er ___ jeden Tag früh los."', 'fährt', ['fahrt', 'fahre', 'fahren'], 'He sets off early every day.', 'Stem-change verb fahren → er fährt.'],
  ],
  'L-A1-03': [
    ['Polite way to order in a café:', 'Ich hätte gern einen Kaffee, bitte.', ['Gib mir Kaffee!', 'Ich brauche Kaffee jetzt.', 'Kaffee für ich.'], 'I would like a coffee, please.', '"Ich hätte gern + Akk" is standard polite phrasing.'],
    ['How do you ask for the bill?', 'Die Rechnung, bitte!', ['Die Speisekarte, bitte!', 'Der Preis, bitte!', 'Der Tisch, bitte!'], 'The bill, please!', 'Rechnung = bill.'],
    ['How do you answer "Zusammen oder getrennt?"', 'Getrennt, bitte.', ['Nach links, bitte.', 'Sehr lecker!', 'Auf Wiedersehen!'], 'Separately, please.', '"getrennt" = separate bills; "zusammen" = together.'],
    ['How do you ask the price of one item?', 'Was kostet das?', ['Wie heißt das?', 'Wo liegt das?', 'Wann kommt das?'], 'How much does that cost?', 'Singular price question: Was kostet...?'],
    ['Complete: "Ich möchte ___ Brötchen kaufen."', 'vier', ['einen', 'ein', 'der'], 'I would like to buy four rolls.', 'Plural "Brötchen" takes a number (no "ein").'],
    ['Complete: "Haben Sie ___ Tomatensuppe?"', 'eine', ['einen', 'ein', 'einem'], 'Do you have tomato soup?', 'Suppe is feminine (die) → Akkusativ "eine".'],
    ['Complete: "Kann ich mit Karte ___?"', 'bezahlen', ['bezahlt', 'bezahlst', 'bezahle'], 'Can I pay by card?', 'Modal verb "kann" sends infinitive to end.'],
    ['Response to "Guten Appetit!"', 'Danke, gleichfalls!', ['Gute Besserung!', 'Herzlichen Glückwunsch!', 'Gute Reise!'], 'Thanks, same to you!', '"gleichfalls" = likewise.'],
    ['How do you ask if a table is free?', 'Ist dieser Tisch noch frei?', ['Ist dieser Tisch teuer?', 'Hat der Tisch Hunger?', 'Kommt der Tisch?'], 'Is this table still free?', 'frei = available; besetzt = occupied.'],
    ['Complete: "Der Tee kostet zwei ___ fünfzig."', 'Euro', ['Euros', 'Geld', 'Preis'], 'The tea costs two euros fifty.', 'Currency "Euro" stays singular after numbers.'],
  ],
  'L-A2-01': [
    ['Complete: "Letzten Sommer ___ wir nach Italien gefahren."', 'sind', ['haben', 'waren', 'werden'], 'Last summer we went to Italy.', 'fahren expresses movement → Perfekt with "sein".'],
    ['Complete: "Im Urlaub ___ ich viele Fotos gemacht."', 'habe', ['bin', 'hat', 'war'], 'On holiday I took many photos.', 'machen takes "haben".'],
    ['How do you ask "How was your trip?"', 'Wie war deine Reise?', ['Wie bist deine Reise?', 'Wo warst deine Reise?', 'Was hat deine Reise?'], 'How was your trip?', 'Simple past of sein = war.'],
    ['Complete: "Das Hotel ___ direkt am Strand."', 'lag', ['liegt', 'habe gelegen', 'lagte'], 'The hotel was located right on the beach.', 'Präteritum of liegen = lag.'],
    ['Complete: "Wir sind zwei Wochen dort ___."', 'geblieben', ['gebleibt', 'bleiben', 'gebleiben'], 'We stayed there for two weeks.', 'Partizip II of bleiben = geblieben (with sein).'],
    ['Complete: "Leider ___ es drei Tage lang geregnet."', 'hat', ['ist', 'war', 'haben'], 'Unfortunately it rained for three days.', 'Weather verbs take "haben".'],
    ['Complete: "Ich habe mich im Urlaub gut ___."', 'erholt', ['erholen', 'geerholt', 'erholte'], 'I relaxed well on holiday.', 'Inseparable prefix er- gets NO "ge-".'],
    ['Complete: "Wir ___ gestern im Meer geschwommen."', 'sind', ['haben', 'wurden', 'seid'], 'Yesterday we swam in the sea.', 'schwimmen (movement) takes "sein".'],
    ['Complete: "Wann bist du nach Hause ___?"', 'zurückgekommen', ['zurückkommen', 'gezurückkommen', 'zurückkam'], 'When did you come back home?', 'Separable verb puts -ge- between prefix and stem.'],
    ['Complete: "Der Flug ___ pünktlich gelandet."', 'ist', ['hat', 'war', 'wurde'], 'The flight landed on time.', 'landen takes "sein" (change of state/location).'],
  ],
  'L-A2-02': [
    ['How do you politely postpone an appointment?', 'Könnten wir den Termin verschieben?', ['Ich vergesse den Termin.', 'Der Termin ist weg.', 'Komm nicht!'], 'Could we postpone the appointment?', '"verschieben" = reschedule/postpone.'],
    ['How do you cancel an appointment politely?', 'Ich muss den Termin leider absagen.', ['Ich muss den Termin kaufen.', 'Ich sage den Termin an.', 'Der Termin trinkt.'], 'I unfortunately have to cancel the appointment.', '"absagen" = cancel.'],
    ['How do you complain about a broken item?', 'Das Gerät ist leider kaputt.', ['Das Gerät ist lecker.', 'Das Gerät ist müde.', 'Das Gerät ist fleißig.'], 'Unfortunately the device is broken.', 'kaputt = broken / defective.'],
    ['What do you ask for when returning goods?', 'Ich möchte das umtauschen.', ['Ich möchte das bestellen.', 'Ich möchte das schlafen.', 'Ich möchte das lesen.'], 'I would like to exchange this.', '"umtauschen" = exchange.'],
    ['What document do you need for a return?', 'den Kassenbon', ['die Speisekarte', 'den Fahrplan', 'das Wörterbuch'], 'the receipt', 'Kassenbon = store receipt.'],
    ['Complete: "Ich bin mit dem Service nicht ___."', 'zufrieden', ['pünktlich', 'lecker', 'kalt'], 'I am not satisfied with the service.', 'zufrieden mit = satisfied with.'],
    ['Polite opening of a customer service email:', 'Sehr geehrte Damen und Herren,', ['Hallo Kumpel,', 'Tschüss!', 'Hey du,'], 'Dear Sir or Madam,', 'Standard formal greeting.'],
    ['Complete: "Könnten Sie mir ___ helfen?"', 'weiter', ['aus', 'vor', 'zu'], 'Could you help me further?', 'weiterhelfen = assist further.'],
    ['Complete: "Ich habe am Montag ___ Termin."', 'einen', ['ein', 'eine', 'einem'], 'I have an appointment on Monday.', 'Termin is masculine (der) → Akkusativ einen.'],
    ['Complete: "Vielen Dank für Ihr ___."', 'Verständnis', ['Hunger', 'Wetter', 'Gepäck'], 'Thank you for your understanding.', 'Polite closing formula.'],
  ],
  'L-B1-01': [
    ['How do you introduce a balanced argument?', 'Einerseits ..., andererseits ...', ['Weder ..., noch ...', 'Entweder ..., oder ...', 'Zwar ..., oder ...'], 'On the one hand ..., on the other ...', 'Classic B1 pros/cons structure.'],
    ['How do you express your personal opinion?', 'Meiner Meinung nach ...', ['Meine Meinung nach ...', 'In meine Meinung ...', 'Mein Meinung ist ...'], 'In my opinion ...', '"nach" takes Dativ feminine → Meiner Meinung nach.'],
    ['Complete: "___ es regnet, gehen wir spazieren."', 'Obwohl', ['Deshalb', 'Denn', 'Sondern'], 'Although it is raining, we go for a walk.', 'Concessive subordinate clause → Obwohl.'],
    ['Complete: "Ich spare, ___ ich bald reisen kann."', 'damit', ['obwohl', 'während', 'weil'], 'I save so that I can travel soon.', 'Purpose clause with different/repeated subject → damit.'],
    ['Complete: "Die Idee hat Vor- und ___."', 'Nachteile', ['Nachbarn', 'Namen', 'Noten'], 'The idea has advantages and disadvantages.', 'Vorteile und Nachteile = pros and cons.'],
    ['Polite disagreement in B1 speaking:', 'Ich verstehe deinen Punkt, aber ...', ['Du hast komplett unrecht!', 'Das ist dumm.', 'Hör auf!'], 'I understand your point, but ...', 'Acknowledge first, then present your view.'],
    ['Complete: "Die Maßnahme ist sehr ___."', 'sinnvoll', ['kaputt', 'nass', 'durstig'], 'The measure is very sensible.', 'sinnvoll = meaningful / sensible.'],
    ['Complete: "Ein guter ___ wäre hilfreich."', 'Kompromiss', ['Regen', 'Stuhl', 'Teller'], 'A good compromise would be helpful.', 'Kompromiss (der) = compromise.'],
    ['Complete: "Das hängt ___ der Situation ab."', 'von', ['mit', 'bei', 'für'], 'That depends on the situation.', 'abhängen von + Dativ.'],
    ['Complete: "Ich bin davon ___, dass das klappt."', 'überzeugt', ['umgezogen', 'aufgewacht', 'vergessen'], 'I am convinced that it will work.', 'überzeugt von + Dativ.'],
  ],
  'L-B1-02': [
    ['What do you send together with a cover letter?', 'den Lebenslauf', ['die Speisekarte', 'den Kassenbon', 'die Fahrkarte'], 'the CV / résumé', 'Bewerbungsunterlagen include Anschreiben + Lebenslauf.'],
    ['Complete: "Ich bewerbe mich ___ die Stelle."', 'um', ['auf', 'mit', 'aus'], 'I am applying for the position.', 'sich bewerben um + Akkusativ (position) / bei + Dativ (company).'],
    ['Complete: "Im Anhang finden Sie meine ___."', 'Bewerbung', ['Rechnung', 'Mahlzeit', 'Erkältung'], 'Attached you will find my application.', 'Standard B1 formal email sentence.'],
    ['How do you describe being dependable in an interview?', 'Ich bin sehr zuverlässig.', ['Ich bin oft unpünktlich.', 'Ich bin schnell müde.', 'Ich bin selten da.'], 'I am very reliable.', 'zuverlässig = reliable.'],
    ['Complete: "Welche Erfahrungen ___ Sie mit?"', 'bringen', ['kaufen', 'schlafen', 'kochen'], 'What experience do you bring along?', 'Erfahrungen mitbringen = bring experience.'],
    ['Complete: "Ich habe an einer ___ teilgenommen."', 'Weiterbildung', ['Ampel', 'Kasse', 'Haltestelle'], 'I participated in further training.', 'teilnehmen an + Dativ.'],
    ['How do you ask about flexible hours formally?', 'Gibt es flexible Arbeitszeiten?', ['Muss ich überhaupt arbeiten?', 'Wann ist Feierabend sofort?', 'Kann ich immer frei haben?'], 'Are there flexible working hours?', 'Professional interview question.'],
    ['Complete: "Ich übernehme gerne ___ im Team."', 'Verantwortung', ['Verspätung', 'Erkältung', 'Rechnung'], 'I gladly take on responsibility in the team.', 'Verantwortung übernehmen = take responsibility.'],
    ['Formal closing of a job application:', 'Über eine Einladung zum Gespräch freue ich mich sehr.', ['Melde dich mal bald!', 'Bis morgen vielleicht!', 'Schick mir den Job!'], 'I look forward to an interview invitation.', 'Polite, natural B1 closing.'],
    ['Complete: "Vorstellungsgespräch" means:', 'job interview', ['driving test', 'apartment viewing', 'hotel check-in'], 'Vorstellungsgespräch = job interview', 'Common TELC B1 workplace term.'],
  ],
};

export function expandCurriculumPractice(
  lessonId: string,
  level: Level,
  title: string,
  existing: PracticeQuestion[]
): PracticeQuestion[] {
  const out = [...existing];
  const seen = new Set(out.map((q) => q.question.toLowerCase()));
  const add = (q: PracticeQuestion) => {
    const k = q.question.toLowerCase();
    if (seen.has(k) || out.length >= 100) return;
    seen.add(k);
    out.push(q);
  };

  // 1. Add module-specific hand-crafted scenarios
  const scenarios = MODULE_SCENARIOS[lessonId] || [];
  scenarios.forEach(([q, a, d, en, why], idx) => {
    add(mk(`${lessonId}-S${idx + 1}`, level, title, 'grammar', q, a, d, en, why, idx + 3));
  });

  // 2. Add level-matched authentic vocabulary checks from VOCABULARY_DB (unique German words)
  const levelWords = VOCABULARY_DB.filter((v) => v.level === level);
  const poolOffset = lessonId.charCodeAt(lessonId.length - 1) * 37;
  for (let i = 0; i < levelWords.length && out.length < 100; i++) {
    const w = levelWords[(i + poolOffset) % levelWords.length];
    const mode = i % 3;
    if (mode === 0) {
      // German -> English
      const dist = levelWords
        .filter((x) => x.id !== w.id && x.category === w.category)
        .slice((i * 5) % 40, (i * 5) % 40 + 3)
        .map((x) => x.english);
      if (dist.length < 3) continue;
      add(
        mk(
          `${lessonId}-V${out.length + 1}`,
          level,
          title,
          'vocabulary',
          `What does "${w.article ? w.article + ' ' : ''}${w.german}" mean?`,
          w.english,
          dist,
          `${w.german} = ${w.english}`,
          `Example: ${w.exampleDe} (${w.exampleEn})`,
          i + poolOffset
        )
      );
    } else if (mode === 1 && w.category === 'noun' && (w.article === 'der' || w.article === 'die' || w.article === 'das')) {
      // Article drill
      add(
        mk(
          `${lessonId}-A${out.length + 1}`,
          level,
          title,
          'articles',
          `Choose the correct article: ___ ${w.german} (${w.english})`,
          w.article,
          ['der', 'die', 'das'].filter((x) => x !== w.article),
          `${w.article} ${w.german} (${w.english})`,
          `Memorize noun + article together: "${w.article} ${w.german}".`,
          i + poolOffset + 19
        )
      );
    } else {
      // English -> German
      const dist = levelWords
        .filter((x) => x.id !== w.id && x.category === w.category)
        .slice((i * 7 + 5) % 40, (i * 7 + 5) % 40 + 3)
        .map((x) => (x.article ? `${x.article} ${x.german}` : x.german));
      if (dist.length < 3) continue;
      const ans = w.article ? `${w.article} ${w.german}` : w.german;
      add(
        mk(
          `${lessonId}-E${out.length + 1}`,
          level,
          title,
          'vocabulary',
          `Which German word means "${w.english}"?`,
          ans,
          dist,
          `${w.english} = ${ans}`,
          `Example: ${w.exampleDe}`,
          i + poolOffset + 31
        )
      );
    }
  }

  return out.slice(0, 100);
}
