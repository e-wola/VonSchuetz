// Home page sections, version 2 ("the lawyer on stage"). Copy that is reused elsewhere lives in content.mjs
import { PRACTICE } from './practice.mjs';
import { MOMENTS, CLOCK, OWN, OTHERS, STEPS, COSTS, FAQ } from './content.mjs';
const CUT = { buehne: [950, 1423], scheibe: [1, 1], hemd: [868, 1516], atlas: [864, 1507] };
export default ({ C, tel, ic, pic }) => {
  const cut = (f, alt, cls, sizes, first) => `<img class="${cls}" src="/img/${f}-560.webp" srcset="/img/${f}-560.webp 560w, ${f === 'buehne' ? `/img/${f}-680.webp 680w, ` : ''}/img/${f}-1000.webp ${CUT[f][0]}w" sizes="${sizes}" width="${CUT[f][0]}" height="${CUT[f][1]}" alt="${alt}" ${first ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
  const consent = (t) => `<label class="chk"><input type="checkbox" name="consent" required data-n="Einwilligung"><span>${t}</span></label><input class="hp" tabindex="-1" autocomplete="off" name="website" aria-hidden="true">`;

  const obj = (f, w, h) => `<img class="obj" src="/img/${f}.webp" width="${w}" height="${h}" alt="" loading="lazy" decoding="async">`;
  const hero = () => `<section class="hero" id="top" aria-labelledby="h1"><div class="hero-bg">${pic('buero', '', 'hero-p', '100vw', true)}</div><span class="vert" aria-hidden="true">von Schütz</span>
<div class="wrap hero-in"><div class="hero-t"><h1 id="h1"><span class="ln"><span>Ihr Anwalt,</span></span> <span class="ln"><span>wenn es um</span></span> <span class="ln"><span class="acc">die Firma geht</span></span></h1>
<p class="lead">Dr. Maximilian von Schütz, Rechtsanwalt für Wirtschafts- und Gesellschaftsrecht in Olching. Ich berate Gesellschafter, Geschäftsführer und Gründer.</p>
<p class="cta"><a class="btn xl" href="#kontakt">Fall schildern${ic('arrow')}</a><a class="btn inv xl" href="${tel}">${ic('phone')}Anrufen</a></p><p class="hint">Drei Sätze reichen. <b>Ich lese sie selbst</b> und rufe Sie zurück.</p></div>
<div class="man">${cut('buehne', 'Dr. Maximilian von Schütz im dunklen Anzug, eine Hand am Jackenknopf', 'man-p', '(max-width:560px) 86vw, (max-width:1000px) 520px, 40vw', true)}</div>
<ul class="glass"><li><a href="#anteile">${obj('obj-scheibe', 220, 220)}<b>Was bewirkt Ihr Anteil?</b><span>Stellen Sie Ihre Prozente ein und sehen Sie, was Sie damit verhindern können.</span></a></li><li><a href="#geschaeftsfuehrer">${obj('obj-atlas', 126, 220)}<b>Haften Sie als Geschäftsführer?</b><span>Vier Fristen, die Sie kennen sollten, bevor es eng wird.</span></a></li></ul></div></section>`;

  const callback = () => `<section class="cb" aria-labelledby="h-cb"><div class="wrap"><div class="cb-in"><div class="cb-t"><h2 id="h-cb">Sie haben Post vom Mitgesellschafter, vom Notar oder vom Gericht?</h2><p>Rufen Sie an, bevor Sie antworten. Im ersten Gespräch klären wir, welche Frist läuft und was Sie jetzt besser nicht unterschreiben.</p><p class="who"><b>Dr. Maximilian von Schütz</b><span>Rechtsanwalt</span></p></div>
<div class="cb-f">${cut('hemd', 'Dr. Maximilian von Schütz im weißen Hemd, die Arme verschränkt', 'cb-p', '(max-width:1000px) 70vw, 34vw')}</div>
<form class="fm card" action="/danke/" method="post" novalidate aria-labelledby="h-rr"><h3 id="h-rr">Ich rufe Sie zurück</h3><label class="f"><span>Ihr Name</span><input name="name" autocomplete="name" required data-n="Name"></label><label class="f"><span>Ihre Telefonnummer</span><input name="telefon" type="tel" autocomplete="tel" required data-n="Telefonnummer"></label>${consent('Ich habe die <a href="/datenschutz/">Datenschutzhinweise</a> gelesen und möchte zurückgerufen werden.')}<p class="err" id="cb-err" role="alert" hidden></p><button class="btn" type="submit">Rückruf anfordern${ic('phone')}</button></form></div></div></section>`;

  const NEXT = { gruenden: 'Gründung', fuehren: 'Verträge', streiten: 'Streit', verkaufen: 'Verkauf' };
  const cases = () => `<section class="cases" id="anlaesse" aria-labelledby="h-mo"><div class="wrap"><div class="sh"><h2 id="h-mo">In welcher Lage ist Ihr Unternehmen?</h2><p>Wählen Sie den Punkt, der am besten passt. Ihre Anfrage ist damit schon halb geschrieben.</p></div><ol>${MOMENTS.map((m) => `<li id="${m.id}"><div class="ph">${pic(m.img, m.alt, '', '(max-width:700px) 100vw, 300px')}</div><div class="cs"><h3>${m.t}</h3><p>${m.q}</p><a class="btn line" href="#kontakt" data-topic="${m.t}" aria-label="Das ist mein Fall: ${NEXT[m.id]}">Das ist mein Fall${ic('arrow')}</a><a class="more" href="/${PRACTICE.find((x) => x.topic === m.t).slug}/">${PRACTICE.find((x) => x.topic === m.t).nav}</a></div><div class="sol"><h4>Was ich dann tue</h4><p>${m.p}</p><ul>${m.l.map((x) => `<li>${ic('check')}${x}</li>`).join('')}</ul></div></li>`).join('')}</ol></div></section>`;

  const row = ([n, t, p, l]) => `<div><dt><b>${n}</b>${t}</dt><dd>${p} <small>${l}</small></dd></div>`;
  const atlas = () => `<section class="atlas" id="geschaeftsfuehrer" aria-labelledby="h-cl"><div class="wrap"><div class="sh"><h2 id="h-cl">Wer eine GmbH führt, trägt auch das Risiko</h2><p>Als Geschäftsführer haften Sie in manchen Fällen mit Ihrem eigenen Geld. Diese vier Fristen entscheiden oft darüber.</p></div>
<div class="at-g"><dl>${CLOCK.slice(0, 2).map(row).join('')}</dl><div class="at-p">${cut('atlas', 'Dunkle Bronzefigur des Atlas, der kniend eine große Kugel auf den Schultern trägt', '', '(max-width:1000px) 66vw, 32vw')}</div><dl>${CLOCK.slice(2).map(row).join('')}</dl></div>
<p class="at-c"><a class="btn" href="#kontakt" data-role="Geschäftsführer" data-topic="Haftung">Haftung klären${ic('arrow')}</a></p></div></section>`;

  const person = () => `<section class="person" id="arbeitsweise" aria-labelledby="h-wo"><div class="pe-p">${pic('lesen', 'Dr. Maximilian von Schütz liest am Schreibtisch einen Vertrag und markiert eine Zeile', '', '(max-width:1000px) 100vw, 74vw')}</div>
<div class="wrap"><div class="pe-t"><h2 id="h-wo">Ich arbeite allein. <span>Das ist Absicht.</span></h2><p class="read">Ein guter Vertrag liegt in der Schublade, und niemand muss ihn suchen. Ich schreibe ihn so, als käme es morgen darauf an.</p><p>Sie sprechen immer mit mir selbst, vom ersten Anruf bis zur letzten Fassung. Ihre Akte wird nicht weitergereicht.</p><a class="btn" href="#kontakt">Mit mir sprechen${ic('arrow')}</a></div>
<div class="duo"><div><h3>Das mache ich selbst</h3><ul class="own">${OWN.map((x) => `<li>${ic('check')}${x}</li>`).join('')}</ul></div><div><h3>Dafür hole ich jemanden dazu</h3><ul>${OTHERS.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul></div></div></div></section>`;

  const SI = ['phone', 'doc', 'tag', 'check'];
  const proc = () => `<section class="proc" id="kosten" aria-labelledby="h-ko"><div class="wrap"><div class="pr-g"><div class="pr-p">${pic('hero', 'Ein Vertrag wird über einen Besprechungstisch gereicht, zu sehen sind nur die Hände', '', '(max-width:1000px) 100vw, 44vw')}<p>Im dritten Schritt steht der Preis fest. Erst danach fange ich an.</p></div>
<div class="pr-t"><h2 id="h-ko">Sie kennen den Preis, bevor ich anfange</h2><ol class="steps">${STEPS.map(([t, p], i) => `<li${i === 2 ? ' class="hot"' : ''}>${ic(SI[i])}<div><h3>${t}</h3><p>${p}</p></div></li>`).join('')}</ol></div></div>
<dl class="costs">${COSTS.map(([t, p]) => `<div><dt>${t}</dt><dd>${p}</dd></div>`).join('')}</dl></div></section>`;

  const faq = () => `<section class="faq" id="fragen" aria-labelledby="h-fq"><div class="wrap"><div class="sh"><h2 id="h-fq">Was Mandanten zuerst fragen</h2><p>Wählen Sie eine Frage. Ihre steht nicht dabei? Dann stellen Sie sie mir direkt.</p></div><div class="qa">${FAQ.map(([q, a], i) => `<details name="faq"${i ? '' : ' open'}><summary>${q}${ic('arrow')}</summary><div class="an"><p class="an-q" aria-hidden="true">${q}</p><p>${a}</p><a class="btn" href="#kontakt">Eigene Frage stellen${ic('arrow')}</a></div></details>`).join('')}</div></div></section>`;
  return { hero, callback, cases, atlas, person, proc, faq, consent };
};
