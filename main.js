/* ------------------------------------------------------------------
   Quote form: automatic email.
   Paste your Web3Forms access key between the quotes (see the README).
   While it is empty, the form falls back to preparing an email that
   the visitor sends themselves.
------------------------------------------------------------------- */
var FORM_ACCESS_KEY = '25e845ed-73e0-4648-95ea-b3ee57d57a57';

(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Mobile menu */
  var nav = document.getElementById('nav');
  var menuBtn = document.getElementById('menuBtn');
  menuBtn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) {
      nav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  /* Scroll progress along the header edge */
  var bar = document.getElementById('progress');
  function progress() {
    var el = document.documentElement;
    var max = el.scrollHeight - el.clientHeight;
    var p = max > 0 ? (window.scrollY || el.scrollTop || 0) / max : 0;
    bar.style.transform = 'scaleX(' + Math.max(0, Math.min(1, p)) + ')';
  }
  window.addEventListener('scroll', progress, { passive: true });
  window.addEventListener('resize', progress);
  progress();

  /* Hero water */
  var hero = document.getElementById('hero');
  var cv = document.getElementById('sea');
  var ctx = cv.getContext('2d');
  var W = 0, H = 0, dpr = 1, raf = 0, running = false;
  var t0 = performance.now();
  var layers = [
    { y: 0.58, amp: 16, k: 0.011, s: 0.7,  c: '39,211,200', a: 0.10 },
    { y: 0.68, amp: 22, k: 0.0075, s: -0.5, c: '90,170,235', a: 0.12 },
    { y: 0.77, amp: 14, k: 0.019, s: 1.1,  c: '39,211,200', a: 0.16 },
    { y: 0.86, amp: 18, k: 0.0095, s: -0.8, c: '20,120,160', a: 0.28 }
  ];
  function size() {
    var r = hero.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    cv.width = Math.max(1, Math.round(W * dpr));
    cv.height = Math.max(1, Math.round(H * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function draw(now) {
    var t = (now - t0) / 1000;
    ctx.clearRect(0, 0, W, H);
    var i, x, L, y;
    for (i = 0; i < layers.length; i++) {
      L = layers[i];
      ctx.beginPath();
      ctx.moveTo(0, H);
      for (x = 0; x <= W + 8; x += 8) {
        y = L.y * H + Math.sin(x * L.k + t * L.s) * L.amp + Math.sin(x * L.k * 2.3 - t * L.s * 1.6) * L.amp * 0.35;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W + 8, H);
      ctx.closePath();
      ctx.fillStyle = 'rgba(' + L.c + ',' + L.a + ')';
      ctx.fill();
    }
  }
  function loop(now) {
    if (!running) return;
    draw(now);
    raf = requestAnimationFrame(loop);
  }
  function start() { if (running || reduce) return; running = true; raf = requestAnimationFrame(loop); }
  function stop() { running = false; cancelAnimationFrame(raf); }
  size();
  draw(performance.now());
  window.addEventListener('resize', function () { size(); draw(performance.now()); });
  if (!reduce) {
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) start(); else stop();
      }).observe(hero);
    } else { start(); }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else start();
    });
  }

  /* Before and after slider */
  var stage = document.getElementById('stage');
  var range = document.getElementById('compare');
  var imgBefore = document.getElementById('imgBefore');
  var imgAfter = document.getElementById('imgAfter');
  var compareNote = document.getElementById('compareNote');
  function setPos() { stage.style.setProperty('--pos', range.value + '%'); }
  range.addEventListener('input', setPos);
  setPos();
  var tabs = document.querySelectorAll('.tab');
  function showPair(tab) {
    var split = tab.getAttribute('data-mode') === 'split';
    stage.setAttribute('data-mode', split ? 'split' : 'slider');
    stage.setAttribute('data-tags', tab.getAttribute('data-tags') === 'off' ? 'off' : 'on');
    imgAfter.src = tab.getAttribute('data-after');
    imgAfter.alt = tab.getAttribute('data-alt-after') || '';
    if (!split) {
      imgBefore.src = tab.getAttribute('data-before');
      imgBefore.alt = tab.getAttribute('data-alt-before') || '';
      range.value = tab.getAttribute('data-start') || 50;
      setPos();
    }
    if (compareNote && tab.getAttribute('data-note')) compareNote.textContent = tab.getAttribute('data-note');
  }
  Array.prototype.forEach.call(tabs, function (tab) {
    tab.addEventListener('click', function () {
      Array.prototype.forEach.call(tabs, function (t) { t.setAttribute('aria-pressed', t === tab ? 'true' : 'false'); });
      showPair(tab);
    });
  });

  /* Quote form helpers */
  var form = document.getElementById('quoteForm');
  var out = document.getElementById('quoteOut');
  var ta = document.getElementById('enquiryText');
  var mail = document.getElementById('mailLink');
  var toast = document.getElementById('toast');
  var sentPanel = document.getElementById('quoteSent');
  var outNote = document.getElementById('outNote');
  var submitBtn = form.querySelector('button[type=submit]');
  var hint = form.querySelector('.form-actions .hint');
  var FORM_ENDPOINT = 'https://api.web3forms.com/submit';
  var autoSend = !!FORM_ACCESS_KEY;
  if (autoSend) {
    submitBtn.textContent = 'Send request';
    hint.textContent = 'We reply by phone or email. Your details are only used to answer your enquiry.';
  }
  function field(id) { return document.getElementById(id); }
  function tick(value) {
    var boxes = form.querySelectorAll('input[name="surface"]');
    Array.prototype.forEach.call(boxes, function (b) { if (b.value === value) b.checked = true; });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (!a) return;
    if ((!out.hidden || !sentPanel.hidden) && (a.getAttribute('data-surface') || a.getAttribute('data-suburb') || a.getAttribute('data-prefill'))) {
      out.hidden = true; sentPanel.hidden = true; form.hidden = false;
    }
    var s = a.getAttribute('data-surface');
    if (s) tick(s);
    var sub = a.getAttribute('data-suburb');
    if (sub) field('f-suburb').value = sub;
    var pre = a.getAttribute('data-prefill');
    if (pre === 'trial') {
      field('f-who').value = 'Real estate agent or property manager';
      if (!field('f-details').value) field('f-details').value = 'Trial clean on one managed property. Property address: ';
    } else if (pre === 'strata') {
      field('f-who').value = 'Strata manager';
      tick('Common property');
      if (!field('f-details').value) field('f-details').value = 'Scheduled cleaning enquiry for common-property surfaces. Building or complex address: ';
    }
  });

  function collect() {
    var v = function (id) { return (field(id).value || '').trim(); };
    return {
      name: v('f-name'), phone: v('f-phone'), email: v('f-email'),
      role: field('f-who').value, suburb: v('f-suburb'),
      surfaces: Array.prototype.map.call(form.querySelectorAll('input[name="surface"]:checked'), function (b) { return b.value; }),
      timing: field('f-timing').value, details: v('f-details')
    };
  }
  function summary(d) {
    var lines = ['Quote request for TridentCare', '', 'Name: ' + d.name, 'Phone: ' + d.phone];
    if (d.email) lines.push('Email: ' + d.email);
    lines.push('I am a: ' + d.role);
    lines.push('Suburb: ' + (d.suburb || 'Not given'));
    lines.push('Surfaces: ' + (d.surfaces.length ? d.surfaces.join(', ') : 'Not specified'));
    lines.push('Timing: ' + d.timing);
    lines.push('', 'Details:', d.details || '(none)');
    return lines.join('\n');
  }
  function reveal(panel) {
    form.hidden = true; out.hidden = true; sentPanel.hidden = true;
    panel.hidden = false;
    panel.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }
  function showManual(d, failed, why) {
    var text = summary(d);
    ta.value = text;
    mail.href = 'mailto:tridentcarenb@gmail.com?subject=' + encodeURIComponent('Quote request: ' + d.name) + '&body=' + encodeURIComponent(text);
    toast.textContent = '';
    outNote.hidden = !failed;
    if (failed) outNote.textContent = 'We could not send your request automatically. Please send it by email below, or call 0421 132 301.' + (why ? ' (Reason: ' + String(why).slice(0, 140) + ')' : '');
    reveal(out);
  }
  function showSent() { form.reset(); reveal(sentPanel); }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = collect();
    if (!autoSend) { showManual(d, false); return; }
    if (field('f-botcheck').checked) { showSent(); return; }
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    function done() { submitBtn.disabled = false; submitBtn.textContent = 'Send request'; }
    var payload = {
      access_key: FORM_ACCESS_KEY,
      subject: 'TridentCare quote request from ' + d.name,
      from_name: 'TridentCare website',
      name: d.name,
      phone: d.phone,
      role: d.role,
      suburb: d.suburb || 'Not given',
      surfaces: d.surfaces.length ? d.surfaces.join(', ') : 'Not specified',
      timing: d.timing,
      message: d.details || '(none)'
    };
    if (d.email) payload.email = d.email;
    fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(function (r) {
        return r.json().then(function (j) { return { ok: r.ok, j: j }; }, function () { return { ok: false, j: {} }; });
      })
      .then(function (res) {
        done();
        if (res.ok && res.j && res.j.success) showSent(); else { try { console.error('Web3Forms:', res.j); } catch (x) {} showManual(d, true, res.j && res.j.message); }
      })
      .catch(function () { done(); showManual(d, true); });
  });
  document.getElementById('againBtn').addEventListener('click', function () {
    sentPanel.hidden = true; form.hidden = false;
    field('f-name').focus();
  });
  document.getElementById('editBtn').addEventListener('click', function () {
    out.hidden = true; form.hidden = false;
    field('f-name').focus();
  });
  document.getElementById('copyBtn').addEventListener('click', function () {
    function fallback() {
      ta.focus(); ta.select();
      toast.textContent = 'Request selected. Copy it with your keyboard or long press.';
    }
    try {
      navigator.clipboard.writeText(ta.value).then(function () {
        toast.textContent = 'Copied. Paste it into an email to tridentcarenb@gmail.com.';
      }, fallback);
    } catch (err) { fallback(); }
  });
})();

/* Agents: clicking a job slides to its photo */
(function () {
  var btns = document.querySelectorAll('.jobs .job'), track = document.querySelector('.job-track');
  if (!btns.length || !track) return;
  var slides = track.querySelectorAll('.job-slide');
  function show(i) {
    track.style.transform = 'translateX(' + (-100 * i) + '%)';
    for (var k = 0; k < btns.length; k++) {
      var on = k === i;
      btns[k].setAttribute('aria-pressed', on ? 'true' : 'false');
      btns[k].parentNode.classList.toggle('on', on);
      slides[k].setAttribute('aria-hidden', on ? 'false' : 'true');
      var im = slides[k].querySelector('img'); if (im) im.loading = 'eager';
    }
  }
  for (var j = 0; j < btns.length; j++) (function (n) { btns[n].addEventListener('click', function () { show(n); }); })(j);
})();
