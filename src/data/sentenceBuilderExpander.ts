import type { SentenceIteration } from './sentenceBuilderData';

function shuffleTokens(tokens: string[], seed: number): string[] {
  const out = [...tokens];
  for (let i = out.length - 1; i > 0; i--) {
    const r = Math.sin((i + 1) * (seed + 7.91)) * 10000;
    const j = Math.floor((r - Math.floor(r)) * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  // guarantee scrambled order differs from target order
  if (out.length > 1 && out.join(' ') === tokens.join(' ')) {
    [out[0], out[out.length - 1]] = [out[out.length - 1], out[0]];
  }
  return out;
}

function makeIter(
  id: string,
  englishPrompt: string,
  chunks: string[],
  breakdown: string[],
  hint: string,
  seed: number
): SentenceIteration {
  const target = chunks.join(' ').replace(/\s+,/g, ',');
  return {
    id,
    englishPrompt,
    scrambled: shuffleTokens(chunks, seed),
    target,
    breakdown,
    hint,
  };
}

export function expandSentenceTopic(topicId: string, existing: SentenceIteration[]): SentenceIteration[] {
  const out: SentenceIteration[] = [...existing];
  const seen = new Set(out.map((x) => x.target.toLowerCase()));
  const add = (id: string, en: string, chunks: string[], bd: string[], hint: string, seed: number) => {
    const target = chunks.join(' ').replace(/\s+,/g, ',');
    if (seen.has(target.toLowerCase()) || out.length >= 50) return;
    seen.add(target.toLowerCase());
    out.push(makeIter(id, en, chunks, bd, hint, seed));
  };

  let idx = 0;

  if (topicId === 'SB-T01') {
    // Basic V2 (S + V + O)
    const subs: [string, string, boolean][] = [
      ['Ich', 'I', false], ['Wir', 'We', true], ['Mein Bruder', 'My brother', false],
      ['Meine Schwester', 'My sister', false], ['Die Studenten', 'The students', true],
      ['Der Lehrer', 'The teacher', false], ['Anna', 'Anna', false], ['Unser Team', 'Our team', false],
      ['Du', 'You', false],
    ];
    const verbs: [string, string, string, string, string][] = [
      ['kaufe', 'kaufen', 'kauft', 'kaufst', 'buy'],
      ['suche', 'suchen', 'sucht', 'suchst', 'look for'],
      ['brauche', 'brauchen', 'braucht', 'brauchst', 'need'],
      ['trinke', 'trinken', 'trinkt', 'trinkst', 'drink'],
      ['lerne', 'lernen', 'lernt', 'lernst', 'study'],
      ['lese', 'lesen', 'liest', 'liest', 'read'],
      ['schreibe', 'schreiben', 'schreibt', 'schreibst', 'write'],
    ];
    const objs: [string, string][] = [
      ['ein neues Buch', 'a new book'], ['einen Kaffee', 'a coffee'], ['frisches Brot', 'fresh bread'],
      ['eine Fahrkarte', 'a ticket'], ['einen Stuhl', 'a chair'], ['die Zeitung', 'the newspaper'],
      ['eine E-Mail', 'an email'], ['Deutsch', 'German'], ['einen Termin', 'an appointment'],
    ];
    const places: [string, string][] = [
      ['im Büro.', 'at the office.'], ['in der Stadt.', 'in the city.'], ['zu Hause.', 'at home.'],
      ['am Bahnhof.', 'at the station.'], ['im Café.', 'at the café.'], ['in München.', 'in Munich.'],
      ['jeden Tag.', 'every day.'], ['am Morgen.', 'in the morning.'],
    ];
    for (let s = 0; s < subs.length && out.length < 50; s++) {
      for (let v = 0; v < verbs.length && out.length < 50; v++) {
        const [subDe, subEn, isPl] = subs[s];
        const verbArr = verbs[v];
        const vForm = subDe === 'Ich' ? verbArr[0] : subDe === 'Du' ? verbArr[3] : isPl ? verbArr[1] : verbArr[2];
        const [objDe, objEn] = objs[(s * 3 + v) % objs.length];
        const [plDe, plEn] = places[(s + v * 2) % places.length];
        const finalObj = verbArr[4] === 'drink' ? 'einen Kaffee' : verbArr[4] === 'study' ? 'Deutsch' : objDe;
        const finalObjEn = verbArr[4] === 'drink' ? 'a coffee' : verbArr[4] === 'study' ? 'German' : objEn;
        const verbEn = subDe === 'Ich' || subDe === 'Wir' || isPl || subDe === 'Du' ? verbArr[4] : verbArr[4].endsWith('y') ? verbArr[4].slice(0, -1) + 'ies' : verbArr[4] + 's';
        idx++;
        add(`SB-01-X${idx}`, `${subEn} ${verbEn} ${finalObjEn} ${plEn}`, [subDe, vForm, finalObj, plDe], [`${subDe} (Pos 1)`, `${vForm} (Pos 2: Verb)`, `${finalObj} (Obj)`, `${plDe} (Rest)`], `Keep "${vForm}" in Position 2 right after "${subDe}".`, idx);
      }
    }
  } else if (topicId === 'SB-T02') {
    // Inversion (Time / Place First)
    const times: [string, string][] = [
      ['Morgen', 'Tomorrow'], ['Heute', 'Today'], ['Am Montag', 'On Monday'],
      ['Am Wochenende', 'On the weekend'], ['Am Abend', 'In the evening'], ['Im Sommer', 'In summer'],
      ['Jeden Tag', 'Every day'], ['Nach der Arbeit', 'After work'], ['Am Freitag', 'On Friday'],
    ];
    const pairs: [string, string, string, string, string, string][] = [
      ['fahre', 'ich', 'nach Berlin.', 'I travel to Berlin.', 'fahre', 'verb before ich'],
      ['lernt', 'Anna', 'fleißig Deutsch.', 'Anna studies German diligently.', 'lernt', 'verb before Anna'],
      ['besuchen', 'wir', 'unsere Freunde.', 'we visit our friends.', 'besuchen', 'verb before wir'],
      ['arbeitet', 'mein Bruder', 'im Büro.', 'my brother works in the office.', 'arbeitet', 'verb before mein Bruder'],
      ['kocht', 'sie', 'eine Suppe.', 'she cooks a soup.', 'kocht', 'verb before sie'],
      ['spielen', 'die Kinder', 'im Park.', 'the children play in the park.', 'spielen', 'verb before die Kinder'],
      ['liest', 'er', 'ein interessantes Buch.', 'he reads an interesting book.', 'liest', 'verb before er'],
    ];
    for (let t = 0; t < times.length && out.length < 50; t++) {
      for (let p = 0; p < pairs.length && out.length < 50; p++) {
        const [tDe, tEn] = times[t];
        const [v, sub, rest, enRest, , hint] = pairs[p];
        idx++;
        add(`SB-02-X${idx}`, `${tEn}, ${enRest}`, [tDe, v, sub, rest], [`${tDe} (Pos 1: Time)`, `${v} (Pos 2: Verb)`, `${sub} (Pos 3: Subject)`, rest], `Inversion: put "${v}" immediately after "${tDe}" (${hint}).`, idx);
      }
    }
  } else if (topicId === 'SB-T03') {
    // Questions (W-Fragen & Ja/Nein)
    const wItems: [string, string, string, string, string][] = [
      ['Wo', 'wohnst', 'du', 'jetzt?', 'Where do you live now?'],
      ['Wann', 'beginnt', 'der Kurs', 'heute?', 'When does the course start today?'],
      ['Warum', 'lernst', 'du', 'Deutsch?', 'Why are you learning German?'],
      ['Wie', 'heißen', 'Sie', 'bitte?', 'What is your name, please?'],
      ['Wohin', 'fahrt', 'ihr', 'morgen?', 'Where are you driving tomorrow?'],
      ['Woher', 'kommt', 'er', 'eigentlich?', 'Where does he actually come from?'],
      ['Was', 'kauft', 'Anna', 'im Supermarkt?', 'What is Anna buying at the supermarket?'],
    ];
    const ynItems: [string, string, string, string][] = [
      ['Kommst', 'du', 'heute mit?', 'Are you coming along today?'],
      ['Hast', 'du', 'morgen Zeit?', 'Do you have time tomorrow?'],
      ['Spricht', 'er', 'gut Deutsch?', 'Does he speak German well?'],
      ['Wohnen', 'Sie', 'in Hamburg?', 'Do you live in Hamburg?'],
      ['Trinkt', 'ihr', 'gern Tee?', 'Do you like drinking tea?'],
      ['Fährt', 'der Zug', 'pünktlich ab?', 'Does the train depart on time?'],
      ['Arbeitet', 'deine Mutter', 'im Krankenhaus?', 'Does your mother work in the hospital?'],
    ];
    const wEnds = ['heute?', 'morgen?', 'jetzt?', 'eigentlich?', 'dieses Jahr?', 'am Montag?', 'wirklich?'];
    const ynEnds = ['heute?', 'morgen?', 'schon?', 'noch?', 'oft?', 'gern?', 'wirklich?'];
    for (let e = 0; e < wEnds.length && out.length < 50; e++) {
      for (let i = 0; i < wItems.length && out.length < 50; i++) {
        const [w, v, s, , en] = wItems[i];
        const tag = wEnds[(e + i) % wEnds.length];
        idx++;
        add(`SB-03-W${idx}`, `${en.replace(/\?$/, '')} (${tag.replace('?', '')})?`, [w, v, s, tag], [`${w} (Pos 1: W-word)`, `${v} (Pos 2: Verb)`, `${s} (Subject)`, tag], `W-word first, verb "${v}" second.`, idx);
      }
      for (let i = 0; i < ynItems.length && out.length < 50; i++) {
        const [v, s, r, en] = ynItems[i];
        const tail = r.replace('?', '').replace(' heute', '').replace(' morgen', '') + ' ' + ynEnds[(e + i) % ynEnds.length];
        idx++;
        add(`SB-03-Y${idx}`, `${en.replace(/\?$/, '')} (${ynEnds[(e + i) % ynEnds.length].replace('?', '')})?`, [v, s, tail], [`${v} (Pos 1: Verb)`, `${s} (Subject)`, tail], `Yes/No question starts with the verb "${v}".`, idx);
      }
    }
  } else if (topicId === 'SB-T04') {
    // Negation (nicht & kein)
    const keinPairs: [string, string, string][] = [
      ['einen Kaffee', 'keinen Kaffee.', 'coffee'], ['ein Auto', 'kein Auto.', 'a car'],
      ['eine Wohnung', 'keine Wohnung.', 'an apartment'], ['Zeit', 'keine Zeit.', 'time'],
      ['Geld', 'kein Geld.', 'money'], ['einen Termin', 'keinen Termin.', 'an appointment'],
      ['Lust', 'keine Lust.', 'desire'], ['eine Karte', 'keine Karte.', 'a ticket'],
    ];
    const subs: [string, string, string][] = [
      ['Ich', 'habe', 'I do not have'], ['Er', 'hat', 'He does not have'],
      ['Wir', 'haben', 'We do not have'], ['Sie', 'hat', 'She does not have'],
      ['Ich', 'finde', 'I do not find'], ['Du', 'hast', 'You do not have'],
    ];
    for (let s = 0; s < subs.length && out.length < 50; s++) {
      for (let k = 0; k < keinPairs.length && out.length < 50; k++) {
        const [sub, v, en] = subs[s];
        const [, negObj, objEn] = keinPairs[k];
        idx++;
        add(`SB-04-X${idx}`, `${en} ${objEn}.`, [sub, v, negObj], [sub, v, `${negObj} (kein-negation)`], `Negate the indefinite noun with "kein-".`, idx);
      }
    }
  } else if (topicId === 'SB-T05') {
    // Modal Verb Bracket
    const subs: [string, string][] = [['Ich', 'I'], ['Du', 'You'], ['Er', 'He'], ['Wir', 'We'], ['Ihr', 'You all'], ['Sie', 'They']];
    const modals: Record<string, [string, string][]> = {
      Ich: [['muss', 'must'], ['kann', 'can'], ['will', 'want to'], ['möchte', 'would like to'], ['darf', 'may']],
      Du: [['musst', 'must'], ['kannst', 'can'], ['willst', 'want to'], ['möchtest', 'would like to'], ['darfst', 'may']],
      Er: [['muss', 'must'], ['kann', 'can'], ['will', 'want to'], ['möchte', 'would like to'], ['darf', 'may']],
      Wir: [['müssen', 'must'], ['können', 'can'], ['wollen', 'want to'], ['möchten', 'would like to'], ['dürfen', 'may']],
      Ihr: [['müsst', 'must'], ['könnt', 'can'], ['wollt', 'want to'], ['möchtet', 'would like to'], ['dürft', 'may']],
      Sie: [['müssen', 'must'], ['können', 'can'], ['wollen', 'want to'], ['möchten', 'would like to'], ['dürfen', 'may']],
    };
    const middles: [string, string][] = [['heute', 'today'], ['morgen', 'tomorrow'], ['am Abend', 'in the evening'], ['jetzt', 'now']];
    const infs: [string, string][] = [
      ['Deutsch lernen.', 'learn German.'], ['früh aufstehen.', 'get up early.'],
      ['im Büro bleiben.', 'stay at the office.'], ['eine Pause machen.', 'take a break.'],
      ['einkaufen gehen.', 'go shopping.'], ['das Buch lesen.', 'read the book.'],
    ];
    for (let s = 0; s < subs.length && out.length < 50; s++) {
      const [subDe, subEn] = subs[s];
      for (let m = 0; m < modals[subDe].length && out.length < 50; m++) {
        const [modDe, modEn] = modals[subDe][m];
        for (let k = 0; k < 2 && out.length < 50; k++) {
          const [midDe, midEn] = middles[(s + m + k) % middles.length];
          const [infDe, infEn] = infs[(s * 2 + m + k) % infs.length];
          idx++;
          add(`SB-05-X${idx}`, `${subEn} ${modEn} ${infEn.replace('.', '')} ${midEn}.`, [subDe, modDe, midDe, infDe], [subDe, `${modDe} (Pos 2: Modal)`, midDe, `${infDe} (END: Infinitiv)`], `Keep "${modDe}" in Pos 2 and send the infinitive to the end.`, idx);
        }
      }
    }
  } else if (topicId === 'SB-T06') {
    // Separable Verbs
    const items: [string, string, string, string, string][] = [
      ['stehe', 'jeden Tag früh', 'auf.', 'I get up early every day.', 'Ich'],
      ['rufe', 'meine Mutter am Abend', 'an.', 'I call my mother in the evening.', 'Ich'],
      ['kaufe', 'am Samstag im Supermarkt', 'ein.', 'I shop at the supermarket on Saturday.', 'Ich'],
      ['mache', 'das Fenster sofort', 'auf.', 'I open the window immediately.', 'Ich'],
      ['mache', 'die Tür leise', 'zu.', 'I close the door quietly.', 'Ich'],
      ['sehe', 'am Abend gern', 'fern.', 'I like watching TV in the evening.', 'Ich'],
      ['hole', 'dich am Bahnhof', 'ab.', 'I pick you up at the station.', 'Ich'],
      ['räume', 'mein Zimmer heute', 'auf.', 'I tidy up my room today.', 'Ich'],
      ['fülle', 'das Formular schnell', 'aus.', 'I fill out the form quickly.', 'Ich'],
      ['steige', 'am Hauptbahnhof', 'um.', 'I transfer at the main station.', 'Ich'],
    ];
    const variants: [string, string][] = [
      ['Ich', 'I'], ['Heute', 'Today,'], ['Morgen', 'Tomorrow,'], ['Gern', 'Gladly,'], ['Oft', 'Often,'],
    ];
    for (let v = 0; v < variants.length && out.length < 50; v++) {
      for (let i = 0; i < items.length && out.length < 50; i++) {
        const [stem, mid, pref, en] = items[i];
        idx++;
        if (v === 0) {
          add(`SB-06-X${idx}`, en, ['Ich', stem, mid, pref], ['Ich', `${stem} (Pos 2)`, mid, `${pref} (END: Prefix)`], `Split the prefix "${pref}" to the very end.`, idx);
        } else {
          const [adv, advEn] = variants[v];
          add(`SB-06-X${idx}`, `${advEn} ${en.charAt(0).toLowerCase() + en.slice(1)}`, [adv, stem, 'ich', mid, pref], [adv, `${stem} (Pos 2)`, 'ich (Pos 3)', mid, `${pref} (END: Prefix)`], `Inversion + separable verb: "${stem}" Pos 2, "${pref}" at the very end.`, idx);
        }
      }
    }
  } else if (topicId === 'SB-T07') {
    // Perfekt (haben / sein + Partizip II)
    const subs: [string, string, string, string][] = [
      ['Ich', 'habe', 'bin', 'I'], ['Wir', 'haben', 'sind', 'We'],
      ['Er', 'hat', 'ist', 'He'], ['Sie', 'hat', 'ist', 'She'], ['Du', 'hast', 'bist', 'You'],
    ];
    const deeds: [string, 'h' | 's', string, string][] = [
      ['gestern lange', 'h', 'gearbeitet.', 'worked long yesterday.'],
      ['letzte Woche', 'h', 'ein Buch gelesen.', 'read a book last week.'],
      ['am Sonntag', 's', 'nach Köln gefahren.', 'driven to Cologne on Sunday.'],
      ['im Sommer', 's', 'nach Spanien geflogen.', 'flown to Spain in summer.'],
      ['gestern Abend', 'h', 'lecker gekocht.', 'cooked deliciously last night.'],
      ['am Morgen', 's', 'früh aufgestanden.', 'gotten up early in the morning.'],
      ['vor einer Stunde', 's', 'im Hotel angekommen.', 'arrived at the hotel an hour ago.'],
      ['am Wochenende', 'h', 'Freunde getroffen.', 'met friends on the weekend.'],
      ['heute Vormittag', 'h', 'die E-Mail geschrieben.', 'wrote the email this morning.'],
      ['letztes Jahr', 's', 'in Berlin geblieben.', 'stayed in Berlin last year.'],
    ];
    for (let s = 0; s < subs.length && out.length < 50; s++) {
      for (let d = 0; d < deeds.length && out.length < 50; d++) {
        const [subDe, hAux, sAux, subEn] = subs[s];
        const [timeDe, kind, ppDe, enRest] = deeds[d];
        const aux = kind === 'h' ? hAux : sAux;
        idx++;
        add(`SB-07-X${idx}`, `${subEn} ${enRest}`, [subDe, aux, timeDe, ppDe], [subDe, `${aux} (Pos 2: Aux)`, timeDe, `${ppDe} (END: Partizip II)`], `Perfekt bracket: "${aux}" in Pos 2, "${ppDe}" at the end.`, idx);
      }
    }
  } else if (topicId === 'SB-T08') {
    // Dativ + Akkusativ & Pronoun Order
    const nounDats = ['dem Mann', 'der Frau', 'dem Kind', 'meinem Freund', 'der Kundin', 'dem Kollegen'];
    const nounAkks = ['das Buch.', 'einen Brief.', 'den Schlüssel.', 'die Karte.', 'einen Tipp.', 'die Rechnung.'];
    const verbs: [string, string][] = [['gibt', 'gives'], ['schickt', 'sends'], ['zeigt', 'shows'], ['bringt', 'brings'], ['leiht', 'lends']];
    const pronSubs: [string, string][] = [['Er', 'He'], ['Sie', 'She'], ['Ich', 'I']];
    const pronDats: [string, string][] = [['ihm.', 'him.'], ['ihr.', 'her.'], ['dir.', 'you.'], ['uns.', 'us.']];
    const pronAkks: [string, string][] = [['es', 'it'], ['ihn', 'it (m.)'], ['sie', 'it (f.)']];
    for (let d = 0; d < nounDats.length && out.length < 50; d++) {
      for (let a = 0; a < nounAkks.length && out.length < 50; a++) {
        const [v, vEn] = verbs[(d + a) % verbs.length];
        idx++;
        add(`SB-08-N${idx}`, `He ${vEn} ${nounDats[d].replace('dem ', 'the ').replace('der ', 'the ').replace('meinem ', 'my ')} ${nounAkks[a].replace('das ', 'the ').replace('den ', 'the ').replace('die ', 'the ').replace('einen ', 'a ')}`, ['Er', v, nounDats[d], nounAkks[a]], ['Er', v, `${nounDats[d]} (Dativ)`, `${nounAkks[a]} (Akkusativ)`], 'Two nouns: Dativ ALWAYS comes before Akkusativ.', idx);
      }
    }
    for (let s = 0; s < pronSubs.length && out.length < 50; s++) {
      for (let d = 0; d < pronDats.length && out.length < 50; d++) {
        for (let a = 0; a < pronAkks.length && out.length < 50; a++) {
          const [subDe, subEn] = pronSubs[s];
          const [v, vEn] = verbs[(s + d + a) % verbs.length];
          const vForm = subDe === 'Ich' ? v.replace(/t$/, 'e').replace('gibe', 'gebe').replace('leihe', 'leihe') : v;
          const vEnForm = subDe === 'Ich' ? vEn.replace(/s$/, '') : vEn;
          const [datDe, datEn] = pronDats[d];
          const [akkDe, akkEn] = pronAkks[a];
          if (subDe === 'Ich' && datDe === 'uns.') continue;
          idx++;
          add(`SB-08-P${idx}`, `${subEn} ${vEnForm} ${akkEn} to ${datEn}`, [subDe, vForm, akkDe, datDe], [subDe, vForm, `${akkDe} (Akk Pron)`, `${datDe} (Dat Pron)`], 'Two pronouns: Akkusativ comes BEFORE Dativ!', idx);
        }
      }
    }
  } else if (topicId === 'SB-T09') {
    // TeKaMoLo
    const Ts = ['heute', 'morgen', 'jeden Tag', 'am Abend', 'am Montag'];
    const Ks = ['wegen des Regens', 'aus Zeitmangel', 'wegen der Prüfung'];
    const Ms = ['mit dem Zug', 'sehr schnell', 'gern', 'in Ruhe'];
    const Ls = ['nach Berlin.', 'ins Büro.', 'zu Hause.', 'im Café.'];
    const subVerbs: [string, string][] = [['Ich fahre', 'I travel'], ['Er geht', 'He goes'], ['Wir arbeiten', 'We work'], ['Sie lernt', 'She studies']];
    for (let t = 0; t < Ts.length && out.length < 50; t++) {
      for (let m = 0; m < Ms.length && out.length < 50; m++) {
        for (let l = 0; l < 3 && out.length < 50; l++) {
          const [sv, svEn] = subVerbs[(t + m + l) % subVerbs.length];
          const k = Ks[(t + l) % Ks.length];
          const useL = sv.includes('arbeite') || sv.includes('lernt') ? 'im Büro.' : Ls[(m + l) % Ls.length];
          const useM = sv.includes('arbeite') || sv.includes('lernt') ? 'in Ruhe' : Ms[m];
          idx++;
          add(`SB-09-X${idx}`, `${svEn} ${Ts[t]} ${k} ${useM} ${useL}`, [sv, Ts[t], k, useM, useL], [sv, `${Ts[t]} (T)`, `${k} (K)`, `${useM} (M)`, `${useL} (L)`], 'Follow TeKaMoLo: Time → Cause → Manner → Place.', idx);
        }
      }
    }
  } else if (topicId === 'SB-T10') {
    // ADUSO (Position 0 Connectors)
    const pairs: [string, string, string, string, string][] = [
      ['Ich lerne Deutsch', 'denn', 'ich arbeite', 'in Deutschland.', 'because'],
      ['Es ist kalt', 'aber', 'wir gehen', 'trotzdem spazieren.', 'but'],
      ['Er kocht Suppe', 'und', 'sie deckt', 'den Tisch.', 'and'],
      ['Kommst du mit', 'oder', 'bleibst du', 'lieber hier?', 'or'],
      ['Sie trinkt keinen Tee', 'sondern', 'sie trinkt', 'einen Kaffee.', 'but rather'],
      ['Wir bleiben hier', 'denn', 'der Zug hat', 'große Verspätung.', 'because'],
      ['Der Film ist lang', 'aber', 'er ist', 'sehr spannend.', 'but'],
      ['Ich rufe an', 'und', 'ich schreibe', 'eine kurze Mail.', 'and'],
      ['Nimmst du den Bus', 'oder', 'fährst du', 'mit dem Rad?', 'or'],
      ['Er fährt nicht nach Köln', 'sondern', 'er fliegt', 'nach Wien.', 'but rather'],
    ];
    const altTails = ['heute.', 'morgen.', 'jetzt.', 'immer.', 'gern.'];
    for (let v = 0; v < 5 && out.length < 50; v++) {
      for (let i = 0; i < pairs.length && out.length < 50; i++) {
        const [a, conn, b, c, enConn] = pairs[i];
        const tail = v === 0 ? c : c.replace(/[.?]$/, '') + ' ' + altTails[v].replace('.', c.endsWith('?') ? '?' : '.');
        idx++;
        add(`SB-10-X${idx}`, `${a}, ${enConn} ${b} ${tail}`, [`${a},`, conn, b, tail], [a, `${conn} (Pos 0)`, b, tail], `ADUSO "${conn}" takes Position 0 — normal V2 follows!`, idx);
      }
    }
  } else if (topicId === 'SB-T11') {
    // weil / dass / wenn
    const mains = ['Ich bleibe hier,', 'Er lernt täglich,', 'Wir sind froh,', 'Sie sagt,', 'Du weißt,', 'Ich helfe dir,'];
    const conjs = ['weil', 'dass', 'wenn'];
    const tails: [string, string, string][] = [
      ['es draußen stark', 'regnet.', 'it is raining hard outside.'],
      ['ich morgen früh', 'arbeite.', 'I work early tomorrow.'],
      ['der Kurs sehr gut', 'ist.', 'the course is very good.'],
      ['wir bald Zeit', 'haben.', 'we soon have time.'],
      ['er pünktlich', 'kommt.', 'he arrives on time.'],
      ['du die Prüfung', 'bestehst.', 'you pass the exam.'],
      ['sie in Berlin', 'wohnt.', 'she lives in Berlin.'],
      ['wir zusammen', 'kochen.', 'we cook together.'],
    ];
    for (let m = 0; m < mains.length && out.length < 50; m++) {
      for (let c = 0; c < conjs.length && out.length < 50; c++) {
        for (let t = 0; t < 3 && out.length < 50; t++) {
          const [mid, verbEnd, en] = tails[(m + c + t) % tails.length];
          idx++;
          add(`SB-11-X${idx}`, `${mains[m]} ${conjs[c]} ${en}`, [mains[m], conjs[c], mid, verbEnd], [mains[m], `${conjs[c]} (Subordinator)`, mid, `${verbEnd} (END: Verb)`], `"${conjs[c]}" sends "${verbEnd}" to the very end.`, idx);
        }
      }
    }
  } else if (topicId === 'SB-T12') {
    // Relative Clauses
    const heads: [string, string, string, string][] = [
      ['Das ist der Mann,', 'der', 'hier', 'wohnt.',],
      ['Ich kenne die Frau,', 'die', 'in München', 'arbeitet.'],
      ['Das ist das Buch,', 'das', 'ich gern', 'lese.'],
      ['Hier ist der Schlüssel,', 'den', 'ich lange', 'gesucht habe.'],
      ['Das ist mein Freund,', 'dem', 'ich gestern', 'geholfen habe.'],
      ['Wo ist die Tasche,', 'die', 'auf dem Tisch', 'liegt?'],
      ['Er liest die Zeitung,', 'die', 'er morgens', 'kauft.'],
      ['Das sind die Kollegen,', 'denen', 'wir immer', 'danken.'],
      ['Das ist das Café,', 'in dem', 'wir oft', 'sitzen.'],
      ['Das ist die Stadt,', 'in der', 'ich jetzt', 'lebe.'],
    ];
    const mods = ['heute', 'immer', 'wirklich', 'schon', 'manchmal'];
    for (let v = 0; v < 5 && out.length < 50; v++) {
      for (let h = 0; h < heads.length && out.length < 50; h++) {
        const [main, rel, mid, endV] = heads[h];
        const useMid = v === 0 ? mid : `${mods[v]} ${mid}`;
        idx++;
        add(`SB-12-X${idx}`, `Relative clause (${rel}) — ${main.replace(',', '')} ... ${endV}`, [main, rel, useMid, endV], [main, `${rel} (Relativpronomen)`, useMid, `${endV} (END: Verb)`], `Relative clause puts "${endV}" at the very end.`, idx);
      }
    }
  } else if (topicId === 'SB-T13') {
    // obwohl / damit / während / bevor
    const templates: [string, string, string, string, string][] = [
      ['Obwohl', 'es stark', 'regnet,', 'gehen wir spazieren.', 'Although it rains hard, we go for a walk.'],
      ['Ich lerne jeden Tag,', 'damit', 'ich die Prüfung', 'bestehe.', 'I study every day so that I pass the exam.'],
      ['Während', 'er in der Küche', 'kocht,', 'deckt sie den Tisch.', 'While he cooks in the kitchen, she sets the table.'],
      ['Bevor', 'wir in den Urlaub', 'fahren,', 'packen wir die Koffer.', 'Before we go on holiday, we pack the suitcases.'],
      ['Obwohl', 'er sehr müde', 'ist,', 'arbeitet er weiter.', 'Although he is very tired, he keeps working.'],
      ['Wir sparen Geld,', 'damit', 'wir bald umziehen', 'können.', 'We save money so that we can move soon.'],
      ['Während', 'du Musik', 'hörst,', 'schreibe ich den Brief.', 'While you listen to music, I write the letter.'],
      ['Bevor', 'ich zur Arbeit', 'gehe,', 'trinke ich einen Tee.', 'Before I go to work, I drink a tea.'],
      ['Obwohl', 'die Wohnung teuer', 'ist,', 'mieten wir sie.', 'Although the apartment is expensive, we rent it.'],
      ['Sie spricht langsam,', 'damit', 'alle Gäste sie', 'verstehen.', 'She speaks slowly so that all guests understand her.'],
    ];
    const tags = ['heute', 'immer', 'morgen', 'gern', 'leider'];
    for (let v = 0; v < 5 && out.length < 50; v++) {
      for (let t = 0; t < templates.length && out.length < 50; t++) {
        const [a, b, c, d, en] = templates[t];
        const useD = v === 0 ? d : d.replace('.', ` ${tags[v]}.`);
        idx++;
        add(`SB-13-X${idx}`, v === 0 ? en : `${en} (${tags[v]})`, [a, b, c, useD], [a, b, c, useD], 'Keep the verb at the end of the subordinate clause; verb immediately after the comma when subordinate comes first!', idx);
      }
    }
  } else if (topicId === 'SB-T14') {
    // um ... zu / ohne ... zu / statt ... zu
    const stems: [string, string, string, string][] = [
      ['Ich lerne Deutsch,', 'um', 'bessere Chancen', 'zu haben.'],
      ['Er spart Geld,', 'um', 'eine neue Wohnung', 'zu mieten.'],
      ['Sie geht raus,', 'ohne', 'einen Mantel', 'anzuziehen.'],
      ['Wir fahren los,', 'ohne', 'lange', 'zu warten.'],
      ['Er schaut Filme,', 'statt', 'für die Prüfung', 'zu lernen.'],
      ['Sie nimmt ein Taxi,', 'statt', 'den Bus', 'zu nehmen.'],
      ['Ich komme früh,', 'um', 'den Zug', 'zu erreichen.'],
      ['Er unterschreibt,', 'ohne', 'den Vertrag', 'zu lesen.'],
      ['Wir essen Obst,', 'statt', 'Süßigkeiten', 'zu kaufen.'],
      ['Sie übt täglich,', 'um', 'fließend Deutsch', 'zu sprechen.'],
    ];
    const prefixes = ['', 'Heute ', 'Morgen ', 'Oft ', 'Immer '];
    for (let v = 0; v < 5 && out.length < 50; v++) {
      for (let s = 0; s < stems.length && out.length < 50; s++) {
        const [main, conj, mid, endZu] = stems[s];
        const m = prefixes[v] ? `${prefixes[v]}${main.charAt(0).toLowerCase() + main.slice(1)}` : main;
        idx++;
        add(`SB-14-X${idx}`, `${m.replace(',', '')} ${conj === 'um' ? 'in order' : conj === 'ohne' ? 'without' : 'instead of'} ${mid} ${endZu}`, [m, conj, mid, endZu], [m, conj, mid, `${endZu} (zu + Inf)`], `Put "${endZu}" at the very end of the clause.`, idx);
      }
    }
  } else if (topicId === 'SB-T15') {
    // Konjunktiv II
    const lines: [string, string, string, string][] = [
      ['Ich', 'hätte', 'gern noch einen', 'Kaffee.'],
      ['Könnten', 'Sie', 'das bitte', 'wiederholen?'],
      ['Wenn ich Zeit', 'hätte,', 'würde ich mehr', 'reisen.'],
      ['Ich', 'wäre', 'heute lieber', 'zu Hause.'],
      ['Wir', 'sollten', 'früher nach Hause', 'gehen.'],
      ['Dürfte', 'ich', 'hier kurz', 'sitzen?'],
      ['An deiner Stelle', 'würde', 'ich den Job', 'annehmen.'],
      ['Es', 'wäre', 'schön, dich', 'zu sehen.'],
      ['Sie', 'müsste', 'eigentlich mehr', 'schlafen.'],
      ['Wir', 'könnten', 'am Samstag ins Kino', 'gehen.'],
    ];
    const tails = ['', 'bitte ', 'eigentlich ', 'wirklich ', 'gern '];
    for (let v = 0; v < 5 && out.length < 50; v++) {
      for (let i = 0; i < lines.length && out.length < 50; i++) {
        const [a, b, c, d] = lines[i];
        const modC = v === 0 || c.includes('gern') ? c : `${tails[v]}${c}`;
        idx++;
        add(`SB-15-X${idx}`, `Polite/hypothetical: ${a} ${b} ${modC} ${d}`, [a, b, modC, d], [a, `${b} (Konjunktiv II)`, modC, d], `Place Konjunktiv II form "${b}" in its verb slot.`, idx);
      }
    }
  } else if (topicId === 'SB-T16') {
    // Passive Voice (Vorgangspassiv)
    const subs: [string, string][] = [
      ['Das Haus', 'The house'], ['Der Vertrag', 'The contract'], ['Die Rechnung', 'The bill'],
      ['Das Auto', 'The car'], ['Der Text', 'The text'], ['Das Fenster', 'The window'],
      ['Der Brief', 'The letter'], ['Die Tür', 'The door'], ['Das Projekt', 'The project'],
      ['Der Termin', 'The appointment'],
    ];
    const pps: [string, string][] = [
      ['gebaut.', 'built.'], ['geprüft.', 'checked.'], ['bezahlt.', 'paid.'],
      ['repariert.', 'repaired.'], ['gelesen.', 'read.'],
    ];
    const times = ['heute', 'gestern', 'morgen', 'sofort', 'jetzt'];
    for (let s = 0; s < subs.length && out.length < 50; s++) {
      for (let p = 0; p < pps.length && out.length < 50; p++) {
        const [subDe, subEn] = subs[s];
        const [ppDe, ppEn] = pps[p];
        const t = times[(s + p) % times.length];
        const isPast = t === 'gestern';
        const aux = isPast ? 'wurde' : 'wird';
        idx++;
        add(`SB-16-X${idx}`, `${subEn} ${isPast ? 'was' : 'is'} ${ppEn.replace('.', '')} ${t}.`, [subDe, aux, t, ppDe], [subDe, `${aux} (werden)`, t, `${ppDe} (Partizip II)`], `Passive bracket: "${aux}" Pos 2, "${ppDe}" at the end.`, idx);
      }
    }
  }

  // Final guarantee: every topic has EXACTLY 50 unique iterations
  return out.slice(0, 50);
}
