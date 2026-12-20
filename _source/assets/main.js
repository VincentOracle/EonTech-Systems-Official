/* EonTech Systems — site behaviour (vanilla JS, no dependencies) */
(function () {
  'use strict';
  var d = document, w = window;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  d.documentElement.classList.remove('no-js');
  var reduce = w.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── Dynamic years (auto-updates every year) ── */
  var Y = new Date().getFullYear();
  $$('[data-year]').forEach(function (e) { e.textContent = Y; });
  $$('[data-year-range]').forEach(function (e) { var s = +e.getAttribute('data-since'); e.textContent = s >= Y ? Y : s + '–' + Y; });
  $$('[data-years-since]').forEach(function (e) { e.setAttribute('data-count', Math.max(1, Y - +e.getAttribute('data-years-since'))); });

  /* ── Header: stuck state + back to top ── */
  var header = $('#header'), toTop = $('#toTop');
  function onScroll() {
    var y = w.pageYOffset;
    if (header) header.classList.toggle('is-stuck', y > 40);
    if (toTop) toTop.classList.toggle('show', y > 700);
  }
  w.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  if (toTop) toTop.addEventListener('click', function () { w.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });

  /* ── Mega menu (desktop): hover-intent, click, keyboard ── */
  var items = $$('.has-mega'), scrim = $('#megaScrim'), timer;
  function closeMega(except) {
    items.forEach(function (li) {
      if (li === except) return;
      var b = $('.nav__btn', li), p = $('.mega', li);
      b.setAttribute('aria-expanded', 'false'); p.hidden = true;
    });
    if (scrim && !except) scrim.hidden = true;
  }
  function openMega(li) {
    closeMega(li);
    $('.nav__btn', li).setAttribute('aria-expanded', 'true');
    $('.mega', li).hidden = false;
    if (scrim) scrim.hidden = false;
  }
  var fine = w.matchMedia('(hover:hover) and (pointer:fine)');
  items.forEach(function (li) {
    var b = $('.nav__btn', li);
    b.addEventListener('click', function () { b.getAttribute('aria-expanded') === 'true' ? closeMega() : openMega(li); });
    li.addEventListener('mouseenter', function () { if (!fine.matches) return; clearTimeout(timer); timer = setTimeout(function () { openMega(li); }, 90); });
    li.addEventListener('mouseleave', function () { if (!fine.matches) return; clearTimeout(timer); timer = setTimeout(closeMega, 160); });
    li.addEventListener('focusout', function (e) { if (!li.contains(e.relatedTarget)) closeMega(); });
  });
  if (scrim) scrim.addEventListener('click', function () { closeMega(); });
  d.addEventListener('click', function (e) { if (!e.target.closest('.has-mega')) closeMega(); });
  $$('.mega a').forEach(function (a) { a.addEventListener('click', function () { closeMega(); }); });

  /* ── Mobile drawer ── */
  var drawer = $('#drawer'), burger = $('#burger'), lastFocus;
  function focusables(root) { return $$('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])', root).filter(function (e) { return e.offsetParent !== null; }); }
  function trap(root, e) {
    if (e.key !== 'Tab') return;
    var f = focusables(root); if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && d.activeElement === first) { last.focus(); e.preventDefault(); }
    else if (!e.shiftKey && d.activeElement === last) { first.focus(); e.preventDefault(); }
  }
  function openDrawer() {
    lastFocus = d.activeElement; drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false');
    burger.setAttribute('aria-expanded', 'true'); burger.setAttribute('aria-label', 'Close menu'); d.body.classList.add('no-scroll');
    setTimeout(function () { var c = $('.drawer__close', drawer); c && c.focus(); }, 50);
  }
  function closeDrawer() {
    drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true');
    burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Open menu'); d.body.classList.remove('no-scroll');
    lastFocus && lastFocus.focus && lastFocus.focus();
  }
  if (drawer && burger) {
    burger.addEventListener('click', function () { drawer.classList.contains('is-open') ? closeDrawer() : openDrawer(); });
    $('.drawer__close', drawer).addEventListener('click', closeDrawer);
    $('.drawer__scrim', drawer).addEventListener('click', closeDrawer);
    $$('.drawer__btn', drawer).forEach(function (b) {
      b.addEventListener('click', function () {
        var open = b.getAttribute('aria-expanded') === 'true';
        $$('.drawer__btn', drawer).forEach(function (o) { o.setAttribute('aria-expanded', 'false'); o.nextElementSibling.hidden = true; });
        if (!open) { b.setAttribute('aria-expanded', 'true'); b.nextElementSibling.hidden = false; }
      });
    });
    $$('a', drawer).forEach(function (a) { a.addEventListener('click', closeDrawer); });
    drawer.addEventListener('keydown', function (e) { trap(drawer, e); });
    w.matchMedia('(min-width:1100px)').addEventListener('change', function (m) { if (m.matches && drawer.classList.contains('is-open')) closeDrawer(); });
  }

  /* ── Modals (lead popup) & lightbox ── */
  var modal = $('#leadModal');
  function openModal() {
    if (!modal || modal.classList.contains('is-open')) return;
    lastFocus = d.activeElement; modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false'); d.body.classList.add('no-scroll');
    store.set('eon_popup', Date.now()); var f = $('input', modal); f && setTimeout(function () { f.focus(); }, 80);
  }
  function closeModal() { if (!modal) return; modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true'); d.body.classList.remove('no-scroll'); lastFocus && lastFocus.focus && lastFocus.focus(); }
  if (modal) {
    $$('[data-close]', modal).forEach(function (b) { b.addEventListener('click', closeModal); });
    modal.addEventListener('keydown', function (e) { trap(modal, e); });
    $$('[data-open-lead]').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); openModal(); }); });
    // Smart triggers: time, scroll depth, exit-intent (desktop) — at most once every 3 days, never on the contact page
    var seen = +store.get('eon_popup') || 0, converted = store.get('eon_lead');
    var allowed = !converted && Date.now() - seen > 3 * 864e5 && d.body.getAttribute('data-page') !== 'contact.html';
    if (allowed) {
      var fired = false, fire = function () { if (!fired && !d.querySelector('.is-open')) { fired = true; openModal(); } };
      setTimeout(fire, 35000);
      w.addEventListener('scroll', function s() { if ((w.pageYOffset + w.innerHeight) / d.documentElement.scrollHeight > .72) { w.removeEventListener('scroll', s); setTimeout(fire, 1500); } }, { passive: true });
      d.addEventListener('mouseout', function (e) { if (!e.relatedTarget && e.clientY < 8 && fine.matches) fire(); });
    }
  }
  var cookie = $('#cookie');
  if (cookie && !store.get('eon_cookie')) { setTimeout(function () { cookie.hidden = false; }, 1800); $('#cookieOk').addEventListener('click', function () { store.set('eon_cookie', '1'); cookie.hidden = true; }); }

  var lb = $('#lightbox'), lbImgs = [], lbI = 0;
  function lbShow(i) { lbI = (i + lbImgs.length) % lbImgs.length; var it = lbImgs[lbI]; $('img', lb).src = it.src; $('img', lb).alt = it.alt; $('figcaption', lb).textContent = it.cap; }
  function lbClose() { lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true'); d.body.classList.remove('no-scroll'); }
  if (lb) {
    $$('[data-lightbox]').forEach(function (a, i) {
      lbImgs.push({ src: a.getAttribute('href'), alt: a.querySelector('img').alt, cap: a.getAttribute('data-cap') || '' });
      a.addEventListener('click', function (e) { e.preventDefault(); lbShow(i); lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false'); d.body.classList.add('no-scroll'); $('.lightbox__x', lb).focus(); });
    });
    $('.lightbox__x', lb).addEventListener('click', lbClose);
    $('.lightbox__prev', lb).addEventListener('click', function () { lbShow(lbI - 1); });
    $('.lightbox__next', lb).addEventListener('click', function () { lbShow(lbI + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) lbClose(); });
  }
  d.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeMega(); modal && modal.classList.contains('is-open') && closeModal(); lb && lb.classList.contains('is-open') && lbClose(); drawer && drawer.classList.contains('is-open') && closeDrawer(); }
    if (lb && lb.classList.contains('is-open')) { if (e.key === 'ArrowRight') lbShow(lbI + 1); if (e.key === 'ArrowLeft') lbShow(lbI - 1); }
  });

  /* ── Reveal on scroll + animated counters ── */
  function countUp(el) {
    var raw = el.getAttribute('data-count') || el.textContent.trim();
    var m = String(raw).match(/^([^\d]*)([\d,]*\.?\d+)(.*)$/);
    if (m && /^(19|20)\d\d$/.test(m[2]) && !m[1] && !m[3]) return; // years stay static
    if (!m || reduce) { if (el.hasAttribute('data-count') && m) el.textContent = m[1] + (+m[2].replace(/,/g, '')).toLocaleString('en-US') + m[3]; return; }
    var target = parseFloat(m[2].replace(/,/g, '')), dec = (m[2].split('.')[1] || '').length, t0 = null, dur = 1400;
    function step(t) { t0 = t0 || t; var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3), v = target * e; el.textContent = m[1] + (dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US')) + m[3]; if (p < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  var cEls = $$('.hero__stats b,.stat b,.impact__c b,[data-count]');
  cEls.forEach(function (e) { if (!e.hasAttribute('data-count')) e.setAttribute('data-orig', e.textContent); });
  if ('IntersectionObserver' in w) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { threshold: .12, rootMargin: '0px 0px -40px' });
    $$('.reveal').forEach(function (e) { io.observe(e); });
    var co = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { countUp(x.target); co.unobserve(x.target); } }); }, { threshold: .6 });
    cEls.forEach(function (e) { co.observe(e); });
  } else { $$('.reveal').forEach(function (e) { e.classList.add('in'); }); }

  /* ── Portfolio: filter + search + deep-link ── */
  var grid = $('#tiles');
  if (grid) {
    var tiles = $$('.tile', grid), fbtns = $$('.filter'), q = $('#pfSearch'), empty = $('#pfEmpty'), cur = 'all';
    function apply() {
      var term = q ? q.value.trim().toLowerCase() : '', n = 0;
      tiles.forEach(function (t) {
        var ok = (cur === 'all' || t.getAttribute('data-industry') === cur) && (!term || t.getAttribute('data-name').indexOf(term) > -1);
        t.hidden = !ok; if (ok) { n++; t.classList.add('in'); }
      });
      if (empty) empty.hidden = n > 0;
      fbtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-f') === cur)); });
    }
    fbtns.forEach(function (b) { b.addEventListener('click', function () { cur = b.getAttribute('data-f'); apply(); try { history.replaceState(null, '', cur === 'all' ? location.pathname : '?industry=' + cur); } catch (e) {} }); });
    q && q.addEventListener('input', apply);
    var p = new URLSearchParams(location.search).get('industry'); if (p && fbtns.some(function (b) { return b.getAttribute('data-f') === p; })) cur = p;
    apply();
    // touch devices: first tap reveals the overlay
    var touch = w.matchMedia('(hover:none)');
    tiles.forEach(function (t) {
      t.addEventListener('click', function (e) {
        if (!touch.matches || e.target.closest('a')) return;
        var was = t.classList.contains('is-open'); tiles.forEach(function (o) { o.classList.remove('is-open'); }); if (!was) t.classList.add('is-open');
      });
    });
  }

  /* ── Hero showcase carousel ── */
  var show = $('#showcase');
  if (show) {
    var slides = $$('.slide', show), dots = $$('.showcase__dots button', show), si = 0, st;
    function go(i) { si = (i + slides.length) % slides.length; slides.forEach(function (s, k) { s.classList.toggle('is-on', k === si); }); dots.forEach(function (b, k) { b.setAttribute('aria-selected', String(k === si)); }); }
    function play() { if (reduce) return; clearInterval(st); st = setInterval(function () { go(si + 1); }, 4200); }
    dots.forEach(function (b, k) { b.addEventListener('click', function () { go(k); play(); }); });
    show.addEventListener('mouseenter', function () { clearInterval(st); }); show.addEventListener('mouseleave', play); go(0); play();
  }

  /* ── Hero network canvas ── */
  var cv = $('#netCanvas');
  if (cv && !reduce) {
    var cx = cv.getContext('2d'), W, H, pts = [], raf, vis = true, mouse = { x: -999, y: -999 };
    function size() { var r = cv.getBoundingClientRect(), dpr = Math.min(w.devicePixelRatio || 1, 1.5); W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); var n = Math.round(Math.min(70, W * H / 15000)); pts = []; for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: 1 + Math.random() * 1.8, g: Math.random() < .2 }); }
    function draw() {
      cx.clearRect(0, 0, W, H); var L = 140;
      for (var i = 0; i < pts.length; i++) {
        var a = pts[i]; a.x += a.vx; a.y += a.vy; if (a.x < 0 || a.x > W) a.vx *= -1; if (a.y < 0 || a.y > H) a.vy *= -1;
        for (var j = i + 1; j < pts.length; j++) { var b = pts[j], dx = a.x - b.x, dy = a.y - b.y, dd = dx * dx + dy * dy; if (dd < L * L) { cx.strokeStyle = 'rgba(111,149,255,' + (1 - Math.sqrt(dd) / L) * .45 + ')'; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke(); } }
        var mx = a.x - mouse.x, my = a.y - mouse.y, md = mx * mx + my * my; if (md < 160 * 160) { cx.strokeStyle = 'rgba(38,212,140,' + (1 - Math.sqrt(md) / 160) * .6 + ')'; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(mouse.x, mouse.y); cx.stroke(); }
        cx.fillStyle = a.g ? '#26d48c' : '#6f95ff'; cx.beginPath(); cx.arc(a.x, a.y, a.r, 0, 6.283); cx.fill();
      }
      raf = vis ? requestAnimationFrame(draw) : 0;
    }
    size(); draw();
    w.addEventListener('resize', function () { size(); });
    cv.parentNode.addEventListener('mousemove', function (e) { var r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    cv.parentNode.addEventListener('mouseleave', function () { mouse.x = mouse.y = -999; });
    if ('IntersectionObserver' in w) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; if (vis && !raf) draw(); }).observe(cv);
  }

  /* ── Live preview (lazy iframe with graceful fallback) ── */
  $$('[data-load-preview]').forEach(function (b) {
    b.addEventListener('click', function () {
      var box = b.closest('.preview'), body = $('.preview__body', box), f = d.createElement('iframe');
      f.src = b.getAttribute('data-src'); f.title = 'Live site preview'; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer'; f.sandbox = 'allow-scripts allow-same-origin allow-forms allow-popups';
      box.classList.add('is-live'); body.appendChild(f);
      var note = $('.preview__note', box); if (note) note.hidden = false;
    });
  });

  /* ── Pricing toggle ── */
  var tg = $$('.toggle button');
  tg.forEach(function (b) { b.addEventListener('click', function () { tg.forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); }); var yr = b.getAttribute('data-bill') === 'year'; $$('[data-m]').forEach(function (e) { e.textContent = yr ? e.getAttribute('data-y') : e.getAttribute('data-m'); }); $$('[data-bill-note]').forEach(function (e) { e.textContent = yr ? 'billed annually' : 'billed monthly'; }); }); });

  /* ── FAQ search ── */
  var fs = $('#faqSearch');
  if (fs) fs.addEventListener('input', function () { var t = fs.value.toLowerCase(), n = 0; $$('.acc details').forEach(function (e) { var ok = !t || e.textContent.toLowerCase().indexOf(t) > -1; e.hidden = !ok; if (ok) n++; }); $$('.faq-group').forEach(function (g) { g.hidden = !$$('details:not([hidden])', g).length; }); var em = $('#faqEmpty'); if (em) em.hidden = n > 0; });

  /* ── Lead forms: validation + delivery (endpoint → fallback WhatsApp) ── */
  var ep = ($('meta[name="eon-form-endpoint"]') || {}).content || '';
  var WA = '254768653509';
  $$('[data-lead-form]').forEach(function (f) {
    var status = $('.form__status', f), btn = $('button[type=submit]', f);
    f.addEventListener('submit', function (e) {
      e.preventDefault(); status.className = 'form__status'; status.textContent = '';
      if ($('[name=_gotcha]', f).value) return; // bot
      var bad = false;
      $$('[required]', f).forEach(function (i) { var v = i.value.trim(), ok = !!v; if (i.type === 'email') ok = /^\S+@\S+\.\S+$/.test(v); if (i.type === 'tel') ok = v.replace(/\D/g, '').length >= 9; i.closest('.field').classList.toggle('is-bad', !ok); if (!ok) bad = true; });
      if (bad) { status.textContent = 'Please complete the highlighted fields.'; status.className = 'form__status bad'; var first = $('.is-bad input,.is-bad select', f); first && first.focus(); return; }
      var data = {}; $$('input,select,textarea', f).forEach(function (i) { if (i.name && i.name !== '_gotcha') data[i.name] = i.value.trim(); });
      data.source = f.getAttribute('data-source') || 'website'; data.page = location.pathname;
      var msg = 'New enquiry from eontechsystems.com\n\nName: ' + data.name + '\nPhone: ' + data.phone + '\nEmail: ' + data.email + '\nService: ' + data.service + (data.message ? '\nMessage: ' + data.message : '') + '\nSource: ' + data.source + ' (' + data.page + ')';
      function done() { status.textContent = '✓ Thank you, ' + data.name.split(' ')[0] + '! We’ll be in touch within 24 hours.'; status.className = 'form__status ok'; f.reset(); store.set('eon_lead', '1'); btn.disabled = false; if (modal && modal.classList.contains('is-open')) setTimeout(closeModal, 2600); }
      btn.disabled = true;
      if (ep) {
        fetch(ep, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) }).then(function (r) { if (!r.ok) throw 0; done(); }).catch(function () { status.textContent = 'Could not send — please WhatsApp us on +254 768 653509.'; status.className = 'form__status bad'; btn.disabled = false; });
      } else {
        // No form endpoint configured: hand the enquiry to WhatsApp so no lead is lost.
        w.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(msg), '_blank', 'noopener'); done();
      }
    });
    $$('input,select', f).forEach(function (i) { i.addEventListener('input', function () { i.closest('.field').classList.remove('is-bad'); }); });
  });
})();
