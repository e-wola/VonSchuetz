(function () {
  var base = document.currentScript.src.replace(/js\/main\.js.*$/, ''); // works in a sub-folder too
  var $ = function (s, c) { return (c || document).querySelector(s); }, $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, burger = $('.burger'), nav = $('#nav'), kf = $('#kf'), G, ST, motion = false;
  function menu(o) { nav.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'Menü schließen' : 'Menü öffnen'); }
  burger.addEventListener('click', function () { menu(!nav.classList.contains('open')); });
  var has = $('.has'), tg = $('.tg'); function subm(o) { has.classList.toggle('on', o); tg.setAttribute('aria-expanded', o); }
  tg.addEventListener('click', function () { subm(!has.classList.contains('on')); }); has.addEventListener('focusout', function (e) { if (!has.contains(e.relatedTarget) && matchMedia('(min-width:1201px)').matches) subm(false); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && has.classList.contains('on')) { subm(false); if (has.contains(document.activeElement)) tg.focus(); } });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); burger.focus(); } });
  function pick(sel, v) { if (kf && v && $$('option', kf.elements[sel]).some(function (o) { return o.value === v; })) kf.elements[sel].value = v; }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href*="#"]'); if (!a) { if (!e.target.closest('.hd')) menu(false); return; } menu(false);
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.pathname !== location.pathname) return;
    var t = document.getElementById(a.hash.slice(1)); if (!t) return; e.preventDefault(); history.pushState(null, '', a.hash);
    if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    pick('rolle', a.dataset.role); pick('thema', a.dataset.topic);
    if (a.dataset.carry !== undefined) { pick('rolle', 'Gesellschafter'); pick('thema', 'Gesellschaftsvertrag'); var n = kf.elements.nachricht, m = 'Mein Anteil an der GmbH: ' + de(share) + ' Prozent.'; if (!n.value.trim() || n.value === n.dataset.auto) { n.value = m; n.dataset.auto = m; } }
  });

  // ---- header turns solid once the page moves; phone bar shows between hero and forms
  var hd = $('.hd'), bar = $('#bar'); function top() { hd.classList.toggle('solid', scrollY > 24); } addEventListener('scroll', top, { passive: true }); requestAnimationFrame(function () { setTimeout(top, 0); }); // after the first paint, otherwise it forces an early layout
  if (bar && 'IntersectionObserver' in window) { var vis = new Set(), bo = new IntersectionObserver(function (l) { l.forEach(function (x) { vis[x.isIntersecting ? 'add' : 'delete'](x.target); }); bar.classList.toggle('show', !vis.size); }); $$('.hero-t,.sub,.fm,.ft').forEach(function (x) { bo.observe(x); }); }

  // ---- share tool: one value drives ring, slider, sentence and rights. No scroll lock.
  var probe = $('#probe'), input = $('#share'), share = 25.1, manual = false, tw;
  function de(v) { return String(v).replace('.', ','); }
  function show(v) {
    v = Math.round(Math.max(1, Math.min(100, v)) * 10) / 10; share = v; input.value = v; input.style.setProperty('--s', v); input.setAttribute('aria-valuetext', de(v) + ' Prozent');
    $('.r1', probe).setAttribute('stroke-dasharray', v + ' 100'); $('.num', probe).textContent = de(v) + ' %';
    var s = SAY.filter(function (x) { var m = /v(>=|==|>)(\d+)/.exec(x[0]), k = +m[2]; return m[1] === '>=' ? v >= k : m[1] === '>' ? v > k : v === k; })[0][1]; if ($('#say').textContent !== s) $('#say').textContent = s;
    $$('.rights li').forEach(function (l) { var on = l.dataset.min !== undefined ? v >= +l.dataset.min : v > +l.dataset.over; if (on !== l.classList.contains('on')) { l.classList.toggle('on', on); $('.st', l).textContent = on ? 'trifft zu' : 'trifft nicht zu'; } });
    $$('.pre button').forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.v === v); });
  }
  function go(v, d) { if (tw) tw.kill(); if (!motion) return show(v); var o = { v: share }; tw = G.to(o, { v: v, duration: d || .7, ease: 'power2.inOut', onUpdate: function () { show(o.v); }, onComplete: function () { show(v); } }); } // "ring-turn"
  if (probe) {
    var SAY = JSON.parse($('#say-d').textContent);
    input.addEventListener('input', function () { if (tw) tw.kill(); manual = true; show(+input.value); });
    $$('.pre button').forEach(function (b) { b.addEventListener('click', function () { manual = true; go(+b.dataset.v); }); });
  }

  // ---- one month from the day of the resolution (shareholder dispute page)
  var bd = $('#bd');
  if (bd) {
    var fmt = function (d) { return d.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); }, last = null, calc = function () {
      var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(bd.value), now = new Date(), box = $('#mo'), h, p = ''; now = new Date(now.getFullYear(), now.getMonth(), now.getDate()); last = null; if (!m || +m[1] < 2000) return;
      var y = +m[1], mo = +m[2], d = +m[3], end = new Date(y, mo, Math.min(d, new Date(y, mo + 1, 0).getDate())), left = Math.round((end - now) / 864e5);
      if (new Date(y, mo - 1, d) > now) h = 'Der Beschluss liegt noch vor Ihnen. Lassen Sie jetzt schon die Einladung prüfen.';
      else { last = end; h = left < 0 ? 'Der Monat ist am ' + fmt(end) + ' abgelaufen.' : left === 0 ? 'Heute ist der letzte Tag.' : 'Der Monat endet am ' + fmt(end) + '.'; p = left < 0 ? 'Rufen Sie trotzdem an. Bei schweren Fehlern kann ein Beschluss auch später noch angreifbar sein.' : left === 0 ? 'Rufen Sie bitte sofort an.' : left === 1 ? 'Ihnen bleibt noch ein Tag. Rufen Sie bitte gleich an.' : 'Ihnen bleiben noch ' + left + ' Tage. Davon brauche ich einige, um die Klage vorzubereiten.'; }
      box.innerHTML = '<p class="say"></p><p></p>'; box.firstChild.textContent = h; box.lastChild.textContent = p;
    };
    bd.addEventListener('input', calc); $('#mf').addEventListener('submit', function (e) { e.preventDefault(); });
    $('[data-frist]').addEventListener('click', function () { var n = kf.elements.nachricht; if (!last) return; var v = bd.value.split('-').reverse().join('.'), m = 'Der Beschluss wurde am ' + v + ' gefasst.'; if (!n.value.trim() || n.value === n.dataset.auto) { n.value = m; n.dataset.auto = m; } });
  }

  // ---- questions: on wide screens one answer always stays open beside the list
  $$('.qa summary').forEach(function (s) { s.addEventListener('click', function (e) { if (s.parentNode.open && matchMedia('(min-width:1001px)').matches) e.preventDefault(); }); });

  // ---- both forms: call-back and enquiry
  $$('.fm').forEach(function (f) { f.addEventListener('submit', function (e) {
    e.preventDefault(); var miss = [], first = null, err = $('.err', f);
    $$('[required]', f).forEach(function (x) {
      var ok = x.type === 'checkbox' ? x.checked : x.type === 'tel' ? x.value.replace(/\D/g, '').length > 5 : !!x.value.trim();
      x.setAttribute('aria-invalid', !ok); if (ok) x.removeAttribute('aria-describedby'); else { x.setAttribute('aria-describedby', err.id); miss.push(x.dataset.n); first = first || x; }
    });
    err.hidden = !miss.length; err.textContent = miss.length ? 'Bitte ergänzen Sie: ' + miss.join(', ') + '.' : ''; if (first) first.focus(); else if (!f.elements.website.value) location.href = f.getAttribute('action');
  }); });
  if (reduce || !probe) return;

  // ---- scroll scenes. GSAP loads after the page is visible, so it never delays the first picture
  function scenes() {
    G = window.gsap; ST = window.ScrollTrigger; if (!G || !ST) return; G.registerPlugin(ST); motion = true;


  var big = matchMedia('(min-width:1001px)').matches;
  G.fromTo('.hero-p', { yPercent: 0 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } }); // "study-drift"
  G.fromTo('.cb-p', { scale: .9 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.cb-in', start: 'top 85%', end: 'top 25%', scrub: .5 } }); // "step-forward"
  $$('.cases .ph').forEach(function (x) { if (x.getBoundingClientRect().top < innerHeight) return; G.fromTo(x, { clipPath: 'inset(0% 0% 100% 0% round 18px)' }, { clipPath: 'inset(0% 0% 0% 0% round 18px)', duration: .95, ease: 'power3.inOut', scrollTrigger: { trigger: x, start: 'top 82%' } }); }); // "file-open"
  $$('.cases>div>ol>li').forEach(function (x) { ST.create({ trigger: x, start: 'top 62%', end: 'bottom 38%', toggleClass: 'now' }); });
  G.fromTo('.at-p img', { yPercent: 7 }, { yPercent: -4, ease: 'none', scrollTrigger: { trigger: '.at-g', start: 'top bottom', end: 'bottom top', scrub: .5 } }); // "weight"
  var rd = $('.read'); rd.innerHTML = rd.textContent.split(' ').map(function (w) { return '<span>' + w + '</span>'; }).join(' ');
  G.fromTo('.read span', { color: '#85888e' }, { color: '#ffffff', stagger: .1, ease: 'none', scrollTrigger: { trigger: rd, start: 'top 78%', end: 'bottom 45%', scrub: .3 } }); // "read-through"

  ST.create({ trigger: probe, start: 'top 65%', once: true, onEnter: function () { if (!manual) { show(1); go(25.1, 1.4); } } });

  $$('.atlas dl>div').forEach(function (r) { G.fromTo(r, { '--l': 0 }, { '--l': 1, duration: 1.1, ease: 'power3.inOut', scrollTrigger: { trigger: r, start: 'top 88%' } }); G.from($('b', r), { x: -18, opacity: 0, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: r, start: 'top 88%' } }); }); // "clock-rows"
  G.fromTo('.steps', { '--p': 0 }, { '--p': 1, ease: 'none', scrollTrigger: { trigger: '.steps', start: 'top 70%', end: 'bottom 60%', scrub: .4 } }); // "line-fill"
  if (big) G.fromTo('.pe-p img', { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: '.person', start: 'top bottom', end: 'bottom top', scrub: true } }); // "desk-drift"
  $$('details').forEach(function (x) { x.addEventListener('toggle', function () { ST.refresh(); }); });
  ST.refresh();
  }
  function load(u, next) { var s = document.createElement('script'); s.src = u; s.onload = next; document.head.appendChild(s); }
  var asked = false; function ask() { if (asked) return; asked = true; removeEventListener('scroll', ask); load(base + 'vendor/gsap.min.js', function () { load(base + 'vendor/ScrollTrigger.min.js', scenes); }); }
  addEventListener('scroll', ask, { passive: true }); addEventListener('load', function () { setTimeout(function () { (window.requestIdleCallback || setTimeout)(ask); }, 600); });
})();
