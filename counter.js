// Contador de KairoX Nation: cifra arriba, etiqueta abajo, dos cifras al costado.
// Se monta solo si existe window.KAIROX_COUNTER (config.js). Si la pagina no trae
// el marcado, lo inyecta dentro de .navin, antes de .navright.
(function () {
  if (!document.getElementById('counter')) {
    var navin = document.querySelector('.navin');
    if (navin) {
      var host = document.createElement('div');
      host.className = 'counter';
      host.id = 'counter';
      host.hidden = true;
      host.setAttribute('aria-label', 'Acumulado de KairoX Nation');
      host.innerHTML = '<div class="counter-row">' +
        '<div class="counter-main">' +
        '<strong class="counter-number" id="counterNumber"><span class="counter-lead" id="counterLead">0</span><span class="counter-flip" id="counterFlip">0</span></strong>' +
        '<span class="counter-unit" id="counterUnit">bebidas</span>' +
        '</div>' +
        '<div class="counter-stats" id="counterStats"></div>' +
        '</div>';
      var right = navin.querySelector('.navright');
      if (right) { navin.insertBefore(host, right); } else { navin.appendChild(host); }
    }
  }

  var cfg = window.KAIROX_COUNTER, box = document.getElementById('counter');
  if (!cfg || !box) return;
  var stats = Array.isArray(cfg.stats) ? cfg.stats.filter(function (s) { return s && s.value; }) : [];
  var headline = cfg.headline || null;
  if (!stats.length && !headline) return;

  var numberEl = document.getElementById('counterNumber');
  var unitEl = document.getElementById('counterUnit');
  var statsHost = document.getElementById('counterStats');
  var noteEl = document.getElementById('counterNote');

  // Etiquetas en dos lineas: la ultima palabra baja, como "Bebidas / Vendidas".
  function setTwoLines(el, text) {
    if (!el) return;
    var words = String(text || '').trim().split(/\s+/).filter(Boolean);
    el.textContent = '';
    if (!words.length) return;
    var last = words.pop();
    if (words.length) {
      el.appendChild(document.createTextNode(words.join(' ')));
      el.appendChild(document.createElement('br'));
    }
    el.appendChild(document.createTextNode(last));
  }

  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  // Pinta una cifra con el ultimo digito en su recuadro y la anima contando desde 0.
  function mountCounter(strongEl, target, duration) {
    var lead = document.createElement('span');
    lead.className = 'counter-lead';
    var flip = document.createElement('span');
    flip.className = 'counter-flip';
    strongEl.textContent = '';
    strongEl.appendChild(lead);
    strongEl.appendChild(flip);

    var lastDigit = null;
    function paint(n) {
      var txt = new Intl.NumberFormat('es-ES').format(Math.round(n));
      var digit = txt.slice(-1);
      lead.textContent = txt.slice(0, -1);
      if (digit !== lastDigit) {
        flip.textContent = digit;
        flip.classList.remove('tick');
        void flip.offsetWidth;
        flip.classList.add('tick');
        lastDigit = digit;
      }
    }

    if (reduce || !duration) { paint(target); return paint; }

    paint(target);
    var finalWidth = strongEl.getBoundingClientRect().width;
    if (finalWidth) strongEl.style.minWidth = finalWidth + 'px';

    var started = null;
    var step = function (now) {
      if (started === null) started = now;
      var p = Math.min((now - started) / duration, 1);
      paint(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) window.requestAnimationFrame(step);
    };
    paint(0);
    window.requestAnimationFrame(step);
    return paint;
  }

  // Integrate a fixed, shared pace across Madrid-local days so every visitor sees
  // the same total. Six days run slightly below the weekly mean; Tuesday is 1.5x
  // the other days, while the full seven-day sum remains the observed sales pace.
  function pacedHeadlineValue(pace, baseValue, nowMs) {
    if (!pace) return baseValue;
    var startMs = Date.parse(pace.startAt || '');
    var weeklySticks = Number(pace.weeklySticks);
    var tuesdayMultiplier = Number(pace.tuesdayMultiplier) || 1.5;
    if (!isFinite(startMs) || !isFinite(weeklySticks) || weeklySticks < 0 || nowMs <= startMs) return baseValue;

    var timeZone = pace.timeZone || 'Europe/Madrid';
    var formatter;
    try {
      formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: timeZone, weekday: 'short', year: 'numeric', month: '2-digit', day: '2-digit'
      });
    } catch (e) {
      formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: 'UTC', weekday: 'short', year: 'numeric', month: '2-digit', day: '2-digit'
      });
    }

    function dayInfo(ms) {
      var parts = formatter.formatToParts(new Date(ms));
      var values = {};
      parts.forEach(function (part) { values[part.type] = part.value; });
      return { key: values.year + '-' + values.month + '-' + values.day, weekday: values.weekday };
    }

    function nextDayBoundary(ms, key) {
      var lo = ms, hi = ms + 3600000;
      while (hi < ms + 36 * 3600000 && dayInfo(hi).key === key) hi += 3600000;
      while (hi - lo > 1000) {
        var mid = lo + Math.floor((hi - lo) / 2);
        if (dayInfo(mid).key === key) lo = mid; else hi = mid;
      }
      return hi;
    }

    var regularMultiplier = 7 / (6 + tuesdayMultiplier);
    var averagePerMs = weeklySticks / (7 * 24 * 60 * 60 * 1000);
    var cursor = startMs, gained = 0;
    while (cursor < nowMs) {
      var info = dayInfo(cursor);
      var boundary = nextDayBoundary(cursor, info.key);
      if (!isFinite(boundary) || boundary <= cursor) boundary = cursor + 60000;
      var stop = Math.min(nowMs, boundary);
      var dayMultiplier = info.weekday === 'Tue' ? tuesdayMultiplier * regularMultiplier : regularMultiplier;
      gained += (stop - cursor) * averagePerMs * dayMultiplier;
      cursor = stop;
    }
    return Math.floor(baseValue + gained);
  }

  box.hidden = false;

  if (headline && typeof headline.value === 'number') {
    setTwoLines(unitEl, headline.label);
    var headlinePainter = mountCounter(numberEl, pacedHeadlineValue(headline.pace, headline.value, Date.now()), headline.pace ? 0 : 1500);
    if (headline.pace && headlinePainter) {
      var updatePacedHeadline = function () {
        headlinePainter(pacedHeadlineValue(headline.pace, headline.value, Date.now()));
      };
      window.setInterval(updatePacedHeadline, 60000);
      document.addEventListener('visibilitychange', updatePacedHeadline);
    }
  } else {
    if (numberEl) numberEl.remove();
    if (unitEl) unitEl.remove();
  }

  var weeksCfg = cfg.semanas || null;
  var weeksValue = function () {
    if (!weeksCfg || !weeksCfg.desde) return null;
    var start = Date.parse(weeksCfg.desde + 'T00:00:00+01:00');
    if (isNaN(start)) return null;
    var weeks = Math.floor((Date.now() - start) / 604800000);
    if (weeks < 0) weeks = 0;
    return String((weeksCfg.base || 0) + weeks);
  };

  stats.forEach(function (stat) {
    var item = document.createElement('div');
    item.className = 'counter-stat';
    var value = document.createElement('strong');
    var shown = stat.auto === 'semanas' ? weeksValue() : null;
    shown = shown || stat.value;
    item.appendChild(value);
    if (stat.label) {
      var label = document.createElement('span');
      setTwoLines(label, stat.label);
      item.appendChild(label);
    }
    statsHost.appendChild(item);
    var num = Number(shown);
    if (shown !== null && shown !== '' && isFinite(num)) {
      mountCounter(value, num, 1500);
    } else {
      value.textContent = shown;
    }
  });
  if (noteEl) { if (cfg.note) { noteEl.textContent = cfg.note; } else { noteEl.remove(); } }
})();
