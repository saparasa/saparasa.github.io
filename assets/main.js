/* SAPARASA site behaviour. Plain JavaScript, no build step. */
(function () {
  var D = document, T = window.SAPARASA_TREATS || [], I = window.SaparasaIllus, M = window.SAPARASA_MAPS;
  D.documentElement.classList.remove('no-js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(s, r) { return (r || D).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); }
  function bySlug(s) { for (var i = 0; i < T.length; i++) if (T[i].slug === s) return T[i]; return null; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function url(t) { return '/treats/' + t.slug + '/'; }

  /* nav */
  var tog = $('.nav-toggle'), nav = $('.nav');
  if (tog && nav) tog.addEventListener('click', function () {
    var o = nav.classList.toggle('open'); tog.setAttribute('aria-expanded', o ? 'true' : 'false');
  });
  var y = $('[data-year]'); if (y) y.textContent = new Date().getFullYear();

  /* illustrations */
  function hydrate(root) {
    $$('[data-jar]', root).forEach(function (el) { el.innerHTML = I.jar(el.getAttribute('data-jar'), +el.getAttribute('data-seed') || 1) + (el.innerHTML || ''); });
    $$('[data-single]', root).forEach(function (el) { el.innerHTML = I.single(el.getAttribute('data-single'), +el.getAttribute('data-seed') || 3, el.hasAttribute('data-anim') && !reduce); });
    $$('[data-extra]', root).forEach(function (el) { el.innerHTML = I.extra[el.getAttribute('data-extra')] || ''; });
  }

  /* treat lists */
  function jarLink(t) {
    return '<a class="jar-link" href="' + url(t) + '"><span class="jar" data-jar="' + t.slug + '"></span>' +
      '<span class="jar-name">' + esc(t.name) + '</span><span class="jar-origin">' + esc(t.origin) + '</span>' +
      '<span class="jar-desc">' + esc(t.descriptor) + '</span></a>';
  }
  $$('[data-treat-list]').forEach(function (el) {
    var ex = el.getAttribute('data-exclude');
    el.innerHTML = T.filter(function (t) { return t.slug !== ex; }).map(function (t) { return '<li data-slug="' + t.slug + '">' + jarLink(t) + '</li>'; }).join('');
  });

  /* hero table composition */
  var HERO = [[30, 31, 42], [71, 27, 34], [73, 68, 40], [31, 73, 33], [53, 50, 25], [11, 50, 21], [90, 48, 18]];
  $$('[data-hero-table]').forEach(function (el) {
    el.innerHTML = T.slice(0, HERO.length).map(function (t, i) {
      var p = HERO[i];
      return '<a class="jar" href="' + url(t) + '" style="--x:' + p[0] + '%;--y:' + p[1] + '%;--s:' + p[2] + '%;--d:-' + (i * 1.3) + 's" data-jar="' + t.slug + '" data-seed="' + (i + 2) + '" aria-label="' + esc(t.name + ', ' + t.origin) + '"><span class="tag">' + esc(t.name) + '</span></a>';
    }).join('');
  });

  /* explore: a seat at the table */
  var seat = $('[data-seat]');
  if (seat) {
    var n = T.length, ring = n > 8 ? 40 : 36, size = n > 8 ? 17 : 24, sel = null;
    var center = '<div class="seat-center" aria-live="polite"><p class="eyebrow">A seat at the table</p><h2>Pick a jar</h2><p>Tap a jar to see what is inside.</p></div>';
    seat.innerHTML = T.map(function (t, i) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / n, r = (n > 8 && i % 2) ? ring - 14 : ring;
      return '<button type="button" class="seat-jar" data-slug="' + t.slug + '" aria-pressed="false" style="--x:' + (50 + r * Math.cos(a)).toFixed(2) + '%;--y:' + (50 + r * Math.sin(a)).toFixed(2) + '%;--s:' + size + '%"><span class="jar" data-jar="' + t.slug + '" data-seed="' + (i + 3) + '"></span><span class="name">' + esc(t.name) + '</span><span class="visually-hidden" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">' + esc(t.name + ', ' + t.origin) + '</span></button>';
    }).join('') + center;
    var cEl = $('.seat-center', seat);
    seat.addEventListener('click', function (e) {
      var b = e.target.closest('.seat-jar'); if (!b) return;
      var t = bySlug(b.getAttribute('data-slug'));
      if (sel === t.slug) { location.href = url(t); return; }
      sel = t.slug;
      $$('.seat-jar', seat).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      cEl.innerHTML = '<p class="eyebrow">' + esc(t.origin) + '</p><h2>' + esc(t.name) + '</h2><p>' + esc(t.descriptor) + '</p><a class="link-arrow" href="' + url(t) + '">Read the story</a>';
    });
    /* filters */
    var groups = { taste: 'Taste', texture: 'Texture', island: 'Region' }, active = { taste: [], texture: [], island: [] };
    var fEl = $('[data-filters]');
    if (fEl) {
      fEl.innerHTML = Object.keys(groups).map(function (g) {
        var vals = [];
        T.forEach(function (t) { [].concat(t[g]).forEach(function (v) { if (vals.indexOf(v) < 0) vals.push(v); }); });
        return '<div class="filter-group" role="group" aria-label="' + groups[g] + '"><span class="eyebrow">' + groups[g] + '</span>' +
          vals.map(function (v) { return '<button type="button" class="chip" data-g="' + g + '" data-v="' + esc(v) + '" aria-pressed="false">' + esc(v) + '</button>'; }).join('') + '</div>';
      }).join('');
      var live = $('[data-filter-status]');
      fEl.addEventListener('click', function (e) {
        var c = e.target.closest('.chip'); if (!c) return;
        var g = c.getAttribute('data-g'), v = c.getAttribute('data-v'), on = c.getAttribute('aria-pressed') !== 'true', k = active[g].indexOf(v);
        c.setAttribute('aria-pressed', on ? 'true' : 'false');
        if (on && k < 0) active[g].push(v); if (!on && k > -1) active[g].splice(k, 1);
        var count = 0;
        T.forEach(function (t) {
          var ok = Object.keys(active).every(function (gg) { return !active[gg].length || [].concat(t[gg]).some(function (x) { return active[gg].indexOf(x) > -1; }); });
          if (ok) count++;
          var j = $('.seat-jar[data-slug="' + t.slug + '"]', seat); if (j) j.classList.toggle('dim', !ok);
          var li = $('[data-treat-list] li[data-slug="' + t.slug + '"]'); if (li) li.hidden = !ok;
        });
        if (live) live.textContent = count + (count === 1 ? ' treat matches' : ' treats match');
      });
    }
  }

  /* maps */
  function drawMap(el, view) {
    var V = M[view], home = el.getAttribute('data-home'), panel = D.getElementById(el.getAttribute('data-panel'));
    var pins = '';
    if (view === 'indonesia') {
      T.forEach(function (t) {
        var p = V.points[t.slug]; if (!p) return;
        pins += '<button type="button" class="pin' + (t.slug === home ? ' home' : '') + '" style="--px:' + (p[0] / V.w * 100).toFixed(2) + '%;--py:' + (p[1] / V.h * 100).toFixed(2) + '%;--c:' + t.color + '" data-slug="' + t.slug + '" aria-pressed="false" aria-label="' + esc(t.name + ', ' + t.origin) + '"><span class="dot"></span>' + (home ? (t.slug === home ? '<span class="lbl">' + esc(t.name) + '</span>' : '') : '<span class="lbl">' + esc(t.name) + '</span>') + '</button>';
      });
    } else {
      var C = { semarang: 'Semarang', yogyakarta: 'Yogyakarta', jakarta: 'Jakarta', bali: 'Bali' };
      Object.keys(C).forEach(function (k) { var p = V.points[k]; pins += '<span class="pin city" style="--px:' + (p[0] / V.w * 100).toFixed(2) + '%;--py:' + (p[1] / V.h * 100).toFixed(2) + '%"><span class="dot"></span><span class="lbl">' + C[k] + '</span></span>'; });
      var g = V.points.grubi;
      pins += '<button type="button" class="pin home" style="--px:' + (g[0] / V.w * 100).toFixed(2) + '%;--py:' + (g[1] / V.h * 100).toFixed(2) + '%" data-slug="grubi" aria-pressed="true" aria-label="Magelang, Central Java"><span class="dot"></span><span class="lbl">Magelang</span></button>';
    }
    el.innerHTML = '<svg viewBox="0 0 ' + V.w + ' ' + V.h + '" role="img" aria-label="' + (view === 'indonesia' ? 'Map of Indonesia showing where each treat comes from' : 'Map of Java showing Magelang in Central Java, between Semarang and Yogyakarta') + '"><path class="others" d="' + V.others + '"/><path class="land" d="' + V.land + '"/></svg>' + pins;
    if (panel && view === 'indonesia' && !home) panel.innerHTML = '<p class="eyebrow muted">From island to island</p><h3>Tap a point on the map</h3><p class="muted">Each point marks where a treat comes from.</p>';
  }
  $$('[data-map]').forEach(function (el) {
    var view = el.getAttribute('data-map'), panel = D.getElementById(el.getAttribute('data-panel'));
    drawMap(el, view);
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button.pin'); if (!b || !panel) return;
      var t = bySlug(b.getAttribute('data-slug'));
      $$('button.pin', el).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      if (el.getAttribute('data-home') === t.slug) return;
      panel.innerHTML = '<span class="jar" data-jar="' + t.slug + '"></span><p class="eyebrow">' + esc(t.origin) + ' &middot; ' + esc(t.island) + '</p><h3>' + esc(t.name) + '</h3><p class="muted">' + esc(t.descriptor) + '</p><a class="link-arrow" href="' + url(t) + '">Read the story</a>';
      hydrate(panel);
    });
    var tg = D.querySelector('[data-map-toggle="' + el.id + '"]');
    if (tg) tg.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      $$('button', tg).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      drawMap(el, b.getAttribute('data-view'));
      var cap = D.getElementById(el.id + '-caption'); if (cap) cap.textContent = b.getAttribute('data-caption');
    });
  });

  /* scroll sequence */
  var steps = $$('.seq-steps li');
  if (steps.length && 'IntersectionObserver' in window) {
    var figs = $$('.seq-visual figure');
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var k = +e.target.getAttribute('data-step');
        steps.forEach(function (s, i) { s.classList.toggle('on', i === k); });
        figs.forEach(function (f, i) { f.classList.toggle('on', i === k); });
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    steps.forEach(function (s) { so.observe(s); });
  } else steps.forEach(function (s) { s.classList.add('on'); });

  /* chapter nav */
  var chap = $$('.chapter-nav a');
  if (chap.length && 'IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        chap.forEach(function (a) {
          var on = a.getAttribute('href') === '#' + e.target.id;
          a.classList.toggle('active', on);
          if (on) { a.setAttribute('aria-current', 'true'); var ol = a.closest('ol'); ol.scrollTo({ left: a.offsetLeft - 20, behavior: reduce ? 'auto' : 'smooth' }); } else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    chap.forEach(function (a) { var s = D.querySelector(a.getAttribute('href')); if (s) co.observe(s); });
  }

  /* template treat pages */
  var tp = D.body.getAttribute('data-treat-page');
  if (tp) {
    var t = bySlug(tp);
    if (t) {
      D.title = t.name + ' | SAPARASA';
      D.documentElement.style.setProperty('--accent', t.color);
      D.documentElement.style.setProperty('--accent-ink', t.ink);
      $$('[data-t]').forEach(function (el) { var k = el.getAttribute('data-t'); if (t[k]) el.textContent = t[k]; else if (el.hasAttribute('data-optional')) el.hidden = true; });
      $$('[data-jar-auto]').forEach(function (el) { el.setAttribute('data-jar', t.slug); });
      $$('[data-single-auto]').forEach(function (el) { el.setAttribute('data-single', t.slug); });
      $$('[data-treat-list][data-exclude-auto]').forEach(function (el) {
        el.innerHTML = T.filter(function (x) { return x.slug !== t.slug; }).map(function (x) { return '<li>' + jarLink(x) + '</li>'; }).join('');
      });
    }
  }

  hydrate(D);

  /* reveal */
  if ('IntersectionObserver' in window && !reduce) {
    var ro = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } }); }, { rootMargin: '0px 0px -10% 0px' });
    $$('.reveal').forEach(function (el) { ro.observe(el); });
  } else $$('.reveal').forEach(function (el) { el.classList.add('in'); });
})();
