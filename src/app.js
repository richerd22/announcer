(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var all = function (sel, root) { return [].slice.call((root || document).querySelectorAll(sel)); };
  var norm = function (s) { return (s || "").normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase(); };
  function readJSON(id) { try { return JSON.parse($(id).textContent); } catch (e) { return null; } }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  /* theme: system by default, remembered per viewer */
  var tb = $("theme-btn"), root = document.documentElement;
  function isDark() { var t = root.dataset.theme; return t ? t === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches; }
  function label() { if (tb) tb.textContent = isDark() ? "Day" : "Night"; }
  if (tb) { label(); tb.addEventListener("click", function () { var n = isDark() ? "light" : "dark"; root.dataset.theme = n; store("announcer-theme", n); label(); }); }

  /* reading progress */
  var pr = $("progress");
  if (pr) window.addEventListener("scroll", function () {
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    pr.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  }, { passive: true });

  /* footnotes: hover or focus shows the source title */
  all("sup.fn a").forEach(function (a) {
    var li = $("src-" + a.dataset.n); if (li) a.title = li.textContent.trim();
  });

  /* chip groups + search filter helper */
  function filter(input, chipsSel, items, attrS, attrK) {
    var q = $(input), k = "", chips = all(chipsSel);
    function go() {
      var t = norm(q ? q.value.trim() : ""), n = 0;
      items.forEach(function (el) {
        var m = (!t || norm(el.dataset[attrS] || el.textContent).indexOf(t) > -1) && (!k || el.dataset[attrK] === k);
        el.classList.toggle("hide", !m); if (m) n++;
      });
      return n;
    }
    chips.forEach(function (b) { b.addEventListener("click", function () { k = b.dataset[attrK]; chips.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); after(go()); }); });
    var cnt = null, after = function (n) { if (cnt) cnt.textContent = n + " of " + items.length; };
    if (q) q.addEventListener("input", function () { after(go()); });
    return function (c) { cnt = c; after(go()); };
  }
  [["vo", "#voices"], ["ph", "#phrases"], ["cl", "#clocks"]].forEach(function (t) {
    var rows = all("#" + t[0] + "-list tr");
    if (rows.length) filter(t[0] + "-q", t[1] + " .chips button", rows, "s", "k")($(t[0] + "-cnt"));
  });
  var gl = all("#gl-list li");
  if (gl.length) filter("gl-q", "#glossary .chips button", gl, "s", "x")(null);
  var tl = all("#tl-list li");
  if (tl.length) filter(null, "#timeline .chips button", tl, "s", "era")(null);

  /* the announcer: the board builds one sentence from six scraps and the visitor's own device reads them */
  var synth = window.speechSynthesis || null, run = 0, ac = null, busy = false, stopBoard = null;
  function voice(lang) { if (!synth) return null; var v = synth.getVoices().filter(function (x) { return x.lang.replace("_", "-").toLowerCase().indexOf(lang) === 0; }); return v.filter(function (x) { return x.localService; })[0] || v[0] || null; }
  function chime() {
    var K = window.AudioContext || window.webkitAudioContext; if (!K) return 0; ac = ac || new K(); ac.resume();
    [659.26, 523.25, 392].forEach(function (f, i) { [1, 2.01].forEach(function (h, k) { var o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + .04 + i * .34; o.frequency.value = f * h; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(k ? .05 : .2, t + .01); g.gain.exponentialRampToValueAtTime(.0008, t + 1.3); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + 1.35); }); });
    return 1350;
  }
  /* speaks one piece, then calls back; with no voice on the device, the wait is timed instead */
  function say(text, opt, id, done) {
    var fin = false, v = voice(opt.lang || "en"), t = 0, end = function () { if (fin) return; fin = true; clearTimeout(t); if (id === run) done(); };
    t = setTimeout(end, v ? 1500 + text.length * 170 : 260 + text.length * 62);
    if (!v) return;
    var u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; u.rate = opt.rate || 1; u.pitch = opt.pitch || 1; u.onend = u.onerror = end; say.keep = u; synth.speak(u);
  }
  function hush() { run++; if (synth) synth.cancel(); }
  if (synth) synth.getVoices();

  var led = $("led");
  if (led) {
    var sel = all(".desk select"), go = $("go"), how = $("how"), pieces = true;
    var words = function () { return sel.map(function (s) { return s.value; }); };
    var show = function () { var w = words(); all("b", led).forEach(function (b, i) { b.textContent = w[i]; b.className = ""; }); };
    stopBoard = function () { hush(); busy = false; go.textContent = "Announce"; go.classList.remove("on"); led.classList.remove("busy"); show(); };
    var start = function () {
      hush(); show(); busy = true; go.textContent = "Stop"; go.classList.add("on"); led.classList.add("busy");
      var id = run, b = all("b", led), w = words(), PITCH = [1, 1.22, .86, 1.12, .8, 1.05], RATE = [.98, .86, .82, 1.06, .84, 1];
      setTimeout(function () {
        if (id !== run) return;
        if (!pieces) { b.forEach(function (x) { x.className = "said"; }); say(w.join(" ") + ".", {}, id, stopBoard); return; }
        (function next(i) { if (i === w.length) { stopBoard(); return; } b.forEach(function (x, k) { x.className = k < i ? "said" : k === i ? "now" : ""; }); say(w[i] + (i % 2 ? "." : ","), { pitch: PITCH[i], rate: RATE[i] }, id, function () { setTimeout(function () { if (id === run) next(i + 1); }, 130); }); })(0);
      }, chime());
    };
    sel.forEach(function (s) { s.addEventListener("change", function () { if (busy) stopBoard(); else show(); }); });
    go.addEventListener("click", function () { if (busy) stopBoard(); else start(); });
    how.addEventListener("click", function () { pieces = !pieces; how.textContent = pieces ? "In pieces" : "In one breath"; if (busy) stopBoard(); });
    show();
  }

  /* hear a phrase: only where the device has a voice for that language */
  var L = { "Au quatrième top": "fr", "Yatrigan kripya dhyan de": "hi", "Próxima estación": "es" }, cur = null;
  function wire() {
    all("#ph-list tr").forEach(function (tr) {
      var n = tr.cells[0].firstChild.textContent, lang = L[n] || "en"; if (tr.querySelector(".say") || !voice(lang)) return;
      var b = document.createElement("button"); b.type = "button"; b.className = "say"; b.textContent = "Say it"; b.setAttribute("aria-label", "Say it: " + n);
      b.addEventListener("click", function () { var same = cur === b; hush(); if (cur) cur.textContent = "Say it"; cur = null; if (same) return; cur = b; b.textContent = "Stop"; say(n, { lang: lang, rate: .95 }, run, function () { b.textContent = "Say it"; if (cur === b) cur = null; }); });
      tr.cells[0].appendChild(b);
    });
  }
  if ($("ph-list") && synth) { wire(); if (synth.addEventListener) synth.addEventListener("voiceschanged", wire); }
  document.addEventListener("visibilitychange", function () { if (!document.hidden) return; if (busy) stopBoard(); else hush(); if (cur) { cur.textContent = "Say it"; cur = null; } });

  /* quiz */
  var qd = readJSON("quiz-data"), qz = $("quiz");
  if (qd && qz) {
    var score = 0, done = 0;
    qd.forEach(function (q, i) {
      var d = document.createElement("div"); d.className = "q";
      d.innerHTML = "<p><b>" + (i + 1) + ".</b> " + q.q.replace(/</g, "&lt;") + "</p>";
      q.options.forEach(function (o, j) {
        var b = document.createElement("button"); b.type = "button"; b.textContent = o;
        b.addEventListener("click", function () {
          if (d.dataset.done) return; d.dataset.done = 1; done++;
          if (j === q.answer) { score++; b.classList.add("right"); } else { b.classList.add("wrong"); d.querySelectorAll("button")[q.answer].classList.add("right"); }
          var w = document.createElement("p"); w.className = "why";
          w.innerHTML = q.why.replace(/</g, "&lt;") + (q.section ? ' <a href="/' + q.section + '/">Read more</a>' : "") + (done === qd.length ? " <b>Score: " + score + " of " + qd.length + ".</b>" : "");
          d.appendChild(w);
        });
        d.appendChild(b);
      });
      qz.appendChild(d);
    });
  }
})();
