// All editable copy. Voice: "ich" (solo lawyer). No invented names, titles or figures. Legal sources: docs/03-build-notes.md
export const PRESETS = [10, 25, 25.1, 50, 50.1, 75, 100];
// m: min = from this share on; over = strictly more than this share
export const RIGHTS = [
  { h: 'Das können Sie verlangen', l: [
    { t: 'Auskunft und Einblick in die Bücher', w: '§ 51a GmbHG', min: 0, f: 'immer' },
    { t: 'Eine Gesellschafterversammlung', w: '§ 50 GmbHG', min: 10, f: 'ab 10 %' },
    { t: 'Auflösung per Klage aus wichtigem Grund', w: '§ 61 GmbHG', min: 10, f: 'ab 10 %' }] },
  { h: 'Das können Sie verhindern', l: [
    { t: 'Eine Änderung der Satzung', w: '§ 53 GmbHG', over: 25, f: 'über 25 %' },
    { t: 'Den Beschluss, die Gesellschaft aufzulösen', w: '§ 60 GmbHG', over: 25, f: 'über 25 %' },
    { t: 'Jeden einfachen Beschluss', w: '§ 47 GmbHG', min: 50, f: 'ab 50 %' }] },
  { h: 'Das setzen Sie allein durch', l: [
    { t: 'Geschäftsführer bestellen und abberufen', w: '§§ 38, 46 GmbHG', over: 50, f: 'über 50 %' },
    { t: 'Jahresabschluss und Gewinnverwendung', w: '§ 46 GmbHG', over: 50, f: 'über 50 %' },
    { t: 'Satzung ändern oder Gesellschaft auflösen', w: '§§ 53, 60 GmbHG', min: 75, f: 'ab 75 %' }] }
];
export const SAY = [ // first match wins: [test, sentence]
  ['v>=100', 'Sie entscheiden allein. Halten Sie jeden Beschluss sofort schriftlich fest und unterschreiben Sie ihn.'],
  ['v>=75', 'Sie bestimmen auch über die Satzung. Die anderen behalten nur ihre Minderheitenrechte.'],
  ['v>50', 'Im Alltag entscheiden Sie. Für die Satzung brauchen Sie weiter die anderen.'],
  ['v==50', 'Patt. Gegen Sie geht nichts, ohne die andere Seite aber auch nichts.'],
  ['v>25', 'An Ihnen kommt niemand vorbei, der die Satzung ändern will.'],
  ['v==25', 'Knapp daneben. Mit genau 25 Prozent halten Sie eine Satzungsänderung nicht auf.'],
  ['v>=10', 'Sie können eine Versammlung erzwingen. Aufhalten können Sie dort noch nichts.'],
  ['v>=0', 'Sie dürfen fragen und Einblick nehmen. Mehr gibt das Gesetz Ihnen allein nicht.']
];
export const MOMENTS = [
  { id: 'gruenden', t: 'Gründen', q: 'Sie fangen zu zweit an und sind sich noch einig.', img: 'gruenden', alt: 'Zwei Gründer von hinten, über Pläne und ein Bauteil an der Werkbank gebeugt', p: 'Jetzt ist der beste Zeitpunkt für die Fragen, die später teuer werden: Wer entscheidet? Was passiert, wenn einer aufhört?', l: ['Rechtsform und Gesellschaftsvertrag', 'Vereinbarung unter Gründern', 'Beteiligung von Geldgebern und Mitarbeitern'] },
  { id: 'fuehren', t: 'Führen', q: 'Der Betrieb läuft, die Verträge sind mitgewachsen.', img: 'fuehren', alt: 'Ein Geschäftsführer blickt von einer Galerie in seine Produktionshalle', p: 'Ich ordne, was sich angesammelt hat, und sage Ihnen, welche Klausel wirklich ein Risiko ist und welche nur unschön klingt.', l: ['Geschäftsführervertrag und Haftung', 'Liefer-, Vertriebs- und Rahmenverträge', 'Allgemeine Geschäftsbedingungen'] },
  { id: 'streiten', t: 'Streiten', q: 'Einer von Ihnen will nicht mehr. Oder nicht mehr so.', img: 'streiten', alt: 'Leerer Besprechungsraum, zwei weggeschobene Stühle an gegenüberliegenden Tischseiten', p: 'Zuerst klären wir, wer was beschließen kann. Danach wissen Sie, ob Verhandeln, Trennen oder Klagen der bessere Weg ist.', l: ['Streit unter Gesellschaftern', 'Beschlüsse prüfen und angreifen', 'Ausscheiden, Abfindung, Wettbewerbsverbot'] },
  { id: 'verkaufen', t: 'Übergeben', q: 'Sie wollen verkaufen oder ein Unternehmen kaufen.', img: 'verkaufen', alt: 'Schlüssel werden in einer Werkstatt neben einem Vertrag auf die Werkbank gelegt', p: 'Den Preis verhandeln Sie. Ich achte darauf, wofür Sie nach der Unterschrift noch einstehen müssen.', l: ['Absichtserklärung und Vertraulichkeit', 'Prüfung der Verträge vor dem Kauf', 'Kaufvertrag über Anteile oder Betrieb'] }
];
export const CLOCK = [
  ['3 Wochen', 'Insolvenzantrag nach Zahlungsunfähigkeit', 'So lange haben Sie höchstens. Wer früher weiß, dass es nicht reicht, muss früher handeln.', '§ 15a InsO'],
  ['6 Wochen', 'Insolvenzantrag nach Überschuldung', 'Auch das ist eine Höchstfrist und kein Zeitraum zum Abwarten.', '§ 15a InsO'],
  ['Sofort', 'Versammlung bei halbem Stammkapital', 'Zeigt eine Bilanz, dass die Hälfte des Stammkapitals verloren ist, müssen Sie die Gesellschafter unverzüglich einberufen.', '§ 49 GmbHG'],
  ['5 Jahre', 'Ansprüche der Gesellschaft gegen Sie', 'So lange kann eine falsche Entscheidung nachwirken. Dokumentieren Sie deshalb, warum Sie so entschieden haben.', '§ 43 GmbHG']
];
export const OWN = ['Verträge entwerfen und prüfen', 'Verhandeln, am Tisch oder im Hintergrund', 'Beschlüsse und Versammlungen vorbereiten', 'Auftreten vor Gericht'];
export const OTHERS = [['Notar', 'für Gründung und Anteilsübertragung'], ['Steuerberater', 'am besten Ihr eigener'], ['Kollegen', 'für Strafrecht und Kündigungsschutz']];
export const STEPS = [
  ['Sie rufen an oder schreiben', 'Drei Sätze reichen. Nennen Sie bitte auch die Gegenseite, damit ich einen Interessenkonflikt ausschließen kann.'],
  ['Ich lese', 'Satzung, Vertrag oder Schreiben. Erst danach sage ich Ihnen, ob ich helfen kann.'],
  ['Sie bekommen ein Angebot', 'Mit dem Umfang, dem Honorar und dem, was nicht enthalten ist.'],
  ['Ich arbeite, Sie entscheiden', 'Sie erhalten kurze Antworten mit einer Empfehlung und keine Gutachten, die Sie erst übersetzen müssen.']
];
export const COSTS = [
  ['Beratung und Verträge', 'Festpreis oder Stundensatz. Was es wird, vereinbare ich mit Ihnen in Textform, bevor ich anfange.'],
  ['Streit vor Gericht', 'Die gesetzlichen Gebühren richten sich nach dem Streitwert. Ich rechne Ihnen vorher aus, was Gewinnen und was Verlieren kostet.'],
  ['Erstberatung für Verbraucher', 'Höchstens 190 Euro plus Umsatzsteuer, so steht es in § 34 RVG. Für Unternehmen gilt diese Grenze nicht.']
];
export const FAQ = [
  ['Vertreten Sie die Gesellschaft oder mich als Gesellschafter?', 'Eine Seite, nie beide. Bei Streit in der GmbH haben die Gesellschaft und ihre Gesellschafter oft verschiedene Interessen. Das kläre ich im ersten Gespräch, bevor ich Unterlagen lese.'],
  ['Wir sind zu zweit mit je 50 Prozent. Ist das ein Problem?', 'Solange Sie sich einig sind, nicht. Bei Stimmengleichheit kommt aber kein Beschluss zustande. Der Gesellschaftsvertrag sollte deshalb regeln, wie Sie aus einem Patt wieder herauskommen.'],
  ['Kann ich als Geschäftsführer jederzeit abberufen werden?', 'Grundsätzlich ja. Der Gesellschaftsvertrag kann das auf wichtige Gründe beschränken. Ihr Anstellungsvertrag endet mit der Abberufung nicht automatisch, Ihre Ansprüche daraus bleiben bestehen.'],
  ['Reicht für die Gründung das Musterprotokoll?', 'Es ist für höchstens drei Gesellschafter und einen Geschäftsführer gedacht. Eigene Regeln, etwa für den Ausstieg oder ein Patt, lassen sich darin nicht unterbringen. Zu zweit oder zu dritt rate ich deshalb meist zu einem eigenen Vertrag.'],
  ['Muss ich für den Verkauf von GmbH-Anteilen zum Notar?', 'Ja. Der Verkauf und die Übertragung müssen beurkundet werden. Ich bereite den Vertrag vor, stimme ihn mit dem Notar ab und begleite Sie zum Termin.'],
  ['Muss ich nach Olching kommen?', 'Nein. Vieles klären wir am Telefon oder per Video. Wenn mehrere Gesellschafter am Tisch sitzen sollten, komme ich auch zu Ihnen in den Betrieb.']
];
