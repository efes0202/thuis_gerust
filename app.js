/* Thuis Gerust – klikbare demo (geen backend, geen API-sleutels).
   Alle namen, adressen en gegevens zijn fictieve voorbeelden. */
(function () {
  "use strict";

  var KEY = "thuisgerust-demo-v1";
  var SENIOR = { name: "Maria", full: "Maria (fictief voorbeeld)", hood: "Borgerhout" };

  // ---------- demo team (fictief) ----------
  var TEAM = [
    { id: "t1", name: "Yassin", role: "IT-student (vrijwilliger)", cats: ["IT", "anders"], hoods: ["Borgerhout", "Deurne"] },
    { id: "t2", name: "Lotte", role: "IT-studente (vrijwilliger)", cats: ["IT", "anders"], hoods: ["Zurenborg", "Berchem", "Antwerpen-Centrum"] },
    { id: "t3", name: "Fatima", role: "Poetshulp via dienstencheques", cats: ["poetsen"], hoods: ["Borgerhout", "Deurne", "Antwerpen-Centrum"] },
    { id: "t4", name: "Ingrid", role: "Poetshulp via dienstencheques", cats: ["poetsen"], hoods: ["Berchem", "Zurenborg"] },
    { id: "t5", name: "Willy", role: "Chauffeur Minder Mobielen Centrale", cats: ["vervoer"], hoods: ["Borgerhout", "Zurenborg", "Deurne"] },
    { id: "t6", name: "Marc", role: "Chauffeur Minder Mobielen Centrale", cats: ["vervoer"], hoods: ["Berchem", "Antwerpen-Centrum"] },
    { id: "t7", name: "Nadia", role: "Kapper aan huis", cats: ["kapper"], hoods: ["Borgerhout", "Deurne", "Zurenborg"] },
    { id: "t8", name: "Sofie", role: "Kapper aan huis", cats: ["kapper"], hoods: ["Berchem", "Antwerpen-Centrum"] },
    { id: "t9", name: "Dienst warme maaltijden", role: "Maaltijdpartner (voorbeeld)", cats: ["maaltijd"], hoods: ["Borgerhout", "Berchem", "Deurne", "Zurenborg", "Antwerpen-Centrum"] }
  ];

  var CAT_LABEL = { IT: "IT-hulp", poetsen: "Poetsen", vervoer: "Vervoer", kapper: "Kapper", maaltijd: "Maaltijd", anders: "Andere vraag" };
  var STATUS_LABEL = { nieuw: "Nieuw", ingepland: "Ingepland", klaar: "Klaar" };
  var DAYS = ["zondag", "maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag"];

  function nextWeekday(dayIdx, weeksAhead) {
    var d = new Date(); d.setHours(12, 0, 0, 0);
    var diff = (dayIdx - d.getDay() + 7) % 7;
    if (diff === 0) diff = 7;
    d.setDate(d.getDate() + diff + 7 * (weeksAhead || 0));
    return d;
  }
  function fmtDate(d) {
    return DAYS[d.getDay()] + " " + d.getDate() + "/" + (d.getMonth() + 1);
  }
  function fmtTime(ts) {
    var d = new Date(ts);
    return d.getDate() + "/" + (d.getMonth() + 1) + " om " + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  }
  function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }

  // ---------- seed ----------
  function seed() {
    var now = Date.now();
    var thu = nextWeekday(4), fri = nextWeekday(5), sat = nextWeekday(6), tue = nextWeekday(2);
    return {
      view: "senior",
      screen: "home",
      seq: 100,
      requests: [
        { id: 1, senior: "Jozef", hood: "Deurne", text: "Mijn televisie heeft geen beeld meer.", cat: "IT", when: "", status: "nieuw", helper: null, created: now - 3600e3 * 3, source: "spraak" },
        { id: 2, senior: "Rita", hood: "Berchem", text: "Kan er iemand volgende week komen poetsen?", cat: "poetsen", when: "volgende week", status: "nieuw", helper: null, created: now - 3600e3 * 5, source: "getypt" },
        { id: 3, senior: "Maria", hood: "Borgerhout", text: "Ik moet naar de kapper.", cat: "kapper", when: fmtDate(fri), status: "ingepland", helper: "t7", created: now - 86400e3 * 2, source: "spraak", visitLabel: fmtDate(fri) + ", 14:00" },
        { id: 4, senior: "Maria", hood: "Borgerhout", text: "Kan er iemand komen poetsen?", cat: "poetsen", when: fmtDate(thu), status: "ingepland", helper: "t3", created: now - 86400e3 * 3, source: "getypt", visitLabel: fmtDate(thu) + ", 09:30" },
        { id: 5, senior: "Maria", hood: "Borgerhout", text: "Mijn gsm doet raar, ik kan niemand meer bellen.", cat: "IT", when: "", status: "klaar", helper: "t1", created: now - 86400e3 * 9, source: "spraak" },
        { id: 6, senior: "Albert", hood: "Zurenborg", text: "Ik heb hulp nodig om naar het ziekenhuis te gaan.", cat: "vervoer", when: fmtDate(tue), status: "ingepland", helper: "t5", created: now - 86400e3, source: "telefoon" },
        { id: 7, senior: "Maria", hood: "Borgerhout", text: "Warme maaltijden voor deze week.", cat: "maaltijd", when: "", status: "klaar", helper: "t9", created: now - 86400e3 * 12, source: "familie" },
        { id: 8, senior: "Godelieve", hood: "Antwerpen-Centrum", text: "Mijn wifi werkt niet.", cat: "IT", when: "", status: "klaar", helper: "t2", created: now - 86400e3 * 6, source: "spraak" }
      ],
      visits: [
        { senior: "Maria", label: fmtDate(thu) + ", 09:30", title: "Poetshulp", who: "Fatima (dienstencheques)" },
        { senior: "Maria", label: fmtDate(fri) + ", 14:00", title: "Kapper aan huis", who: "Nadia" }
      ],
      meetups: [
        { id: "m1", title: "Koffienamiddag", place: "Dienstencentrum (voorbeeld), Borgerhout", label: fmtDate(thu) + ", 14:00", joined: false },
        { id: "m2", title: "Wandeling in Park Spoor Noord", place: "Ingang bij het station, rustig tempo", label: fmtDate(sat) + ", 10:30", joined: false },
        { id: "m3", title: "Smartphonecursus voor beginners", place: "Bibliotheek (voorbeeld), Deurne", label: fmtDate(tue) + ", 10:00", joined: true, transport: true }
      ],
      chat: [
        { from: "bot", text: "Dag Maria! Druk op de microfoon en zeg wat je nodig hebt. Wij regelen het.", ts: now - 86400e3 }
      ],
      alerts: [],
      messages: [
        { from: "Jan", text: "Dag mama, zondag komen we langs. Tot dan! Kus, Jan", ts: now - 86400e3 * 1 }
      ],
      report: { visitsDone: 6, activities: 2, requestsHandled: 8 }
    };
  }

  var state = load();
  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.requests) return s; } catch (e) {}
    return seed();
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function helper(id) { for (var i = 0; i < TEAM.length; i++) if (TEAM[i].id === id) return TEAM[i]; return null; }
  function nextId() { return ++state.seq; }

  var toastTimer;
  function hideToast() { clearTimeout(toastTimer); document.getElementById("toast").classList.remove("show"); }
  function toast(msg) {
    var t = document.getElementById("toast");
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove("show"); }, 3000);
  }

  // ---------- gesimuleerde AI: eenvoudige trefwoordregels ----------
  function classify(text) {
    var t = " " + text.toLowerCase() + " ";
    var cat = "anders";
    if (/(printer|computer|laptop|wifi|internet|gsm|smartphone|telefoon|tablet|televisie|\btv\b|scherm|wachtwoord|e-mail|mail|app\b)/.test(t)) cat = "IT";
    else if (/(poets|kuis|schoonmaak|ramen|stofzuig)/.test(t)) cat = "poetsen";
    else if (/(kapper|haar|knippen|permanent|kapsel)/.test(t)) cat = "kapper";
    else if (/(maaltijd|eten|warme maaltijd|soep|lunch|middagmaal|boodschappen)/.test(t)) cat = "maaltijd";
    else if (/(dokter|vervoer|taxi|rijden|brengen|ophalen|ziekenhuis|apotheek|naar de|vervoer)/.test(t)) cat = "vervoer";

    var when = "", date = null, now = new Date();
    var m;
    if (/\bovermorgen\b/.test(t)) { date = new Date(now); date.setDate(now.getDate() + 2); when = "overmorgen"; }
    else if (/\bmorgen\b/.test(t)) { date = new Date(now); date.setDate(now.getDate() + 1); when = "morgen"; }
    else if (/\bvandaag\b|\bvanavond\b|\bstraks\b/.test(t)) { date = new Date(now); when = "vandaag"; }
    else if ((m = t.match(/\b(maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|zondag)\b/))) {
      var idx = DAYS.indexOf(m[1]);
      date = nextWeekday(idx); when = m[1];
      if (/\bvolgende\b/.test(t) && date.getDay() === idx) { /* nextWeekday already gives the coming one */ }
    } else if (/\bvolgende week\b/.test(t)) { when = "volgende week"; }
    else if ((m = t.match(/\b(\d{1,2})\/(\d{1,2})\b/))) { when = m[1] + "/" + m[2]; }
    return { cat: cat, when: when, date: date ? iso(date) : null };
  }

  function subject(text, cat) {
    var t = text.toLowerCase();
    var words = [["printer", "je printer"], ["wifi", "je wifi"], ["internet", "je internet"], ["computer", "je computer"], ["laptop", "je laptop"],
      ["gsm", "je gsm"], ["smartphone", "je smartphone"], ["televisie", "je televisie"], [" tv", "je tv"], ["tablet", "je tablet"], ["dokter", "je bezoek aan de dokter"]];
    for (var i = 0; i < words.length; i++) if (t.indexOf(words[i][0]) >= 0) return words[i][1];
    return { IT: "je IT-probleem", poetsen: "poetshulp", vervoer: "je vervoer", kapper: "de kapper aan huis", maaltijd: "je maaltijden", anders: "je vraag" }[cat];
  }

  function confirmReply(text, c) {
    var s = subject(text, c.cat);
    var whenTxt = c.when ? " voor " + c.when : "";
    var verb = (c.cat === "poetsen" || c.cat === "kapper" || c.cat === "vervoer" || c.cat === "maaltijd") ? "We regelen " : "We zoeken iemand voor ";
    return "Begrepen Maria! " + verb + s + whenTxt + ". Je krijgt vandaag nog een berichtje.";
  }

  function addRequest(text, source) {
    var c = classify(text);
    var r = { id: nextId(), senior: "Maria", hood: SENIOR.hood, text: text, cat: c.cat, when: c.when, date: c.date, status: "nieuw", helper: null, created: Date.now(), source: source };
    state.requests.push(r);
    state.chat.push({ from: "me", text: text, ts: Date.now() });
    state.chat.push({ from: "bot", text: confirmReply(text, c), ts: Date.now(), meta: "Soort hulp: " + CAT_LABEL[c.cat] + (c.when ? " · Wanneer: " + c.when : "") });
    save();
    return r;
  }

  // ---------- rendering ----------
  var app = document.getElementById("app");

  function render() {
    document.querySelectorAll(".viewbtn").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.view === state.view)); });
    closeOverlay(); hideToast();
    if (state.view === "senior") renderSenior();
    else if (state.view === "family") renderFamily();
    else renderTeam();
    window.scrollTo(0, 0);
  }

  function brand() { return '<div class="brand"><span class="logo" aria-hidden="true">⌂</span> Thuis Gerust</div>'; }

  function mariaRequests() { return state.requests.filter(function (r) { return r.senior === "Maria"; }).sort(function (a, b) { return b.created - a.created; }); }

  function renderSenior() {
    var s = state.screen || "home";
    if (s === "chat") return renderChat();
    if (s === "meetups") return renderMeetups();
    var visits = state.visits.filter(function (v) { return v.senior === "Maria"; });
    var planned = mariaRequests().filter(function (r) { return r.status !== "klaar"; });
    var joined = state.meetups.filter(function (m) { return m.joined; });
    var msgs = state.messages;
    app.innerHTML = '<div class="senior" id="seniorHome">' +
      '<div class="toprow">' + brand() + '</div>' +
      '<h1>Goeiedag, Maria!</h1>' +
      '<p class="sub">Wat kunnen we vandaag voor je doen?</p>' +
      '<div class="mic-wrap"><button class="micbtn" id="micBtn" aria-label="Zeg wat je nodig hebt"><span class="mic-ico" aria-hidden="true">🎤</span><span>Zeg wat je nodig hebt</span><small>Wij regelen het voor jou</small></button></div>' +
      '<button class="btn btn-outline btn-block" id="typeBtn">⌨️ Typ een bericht</button>' +
      '<section class="card" aria-labelledby="wk"><h2 id="wk">📅 Deze week</h2><ul class="list">' +
        visits.map(function (v) { return '<li><span class="when">' + esc(v.label) + '</span><span><span class="item-title">' + esc(v.title) + '</span><br><span class="item-sub">' + esc(v.who) + '</span></span></li>'; }).join("") +
      '</ul>' +
      (planned.length ? '<button class="btn btn-outline btn-block" id="myReqBtn" style="margin-top:10px;font-size:22px">Mijn vragen bekijken (' + planned.length + ')</button>' : '') +
      (msgs.length ? '<div class="msg-from-family"><strong>💌 Bericht van ' + esc(msgs[msgs.length - 1].from) + ':</strong><br>' + esc(msgs[msgs.length - 1].text) + '</div>' : '') +
      '</section>' +
      '<section class="card" aria-labelledby="sk"><h2 id="sk">☕ Samenkomsten</h2>' +
        (joined.length ? '<p style="margin:0 0 8px">Je komt naar: <strong>' + joined.map(function (m) { return esc(m.title); }).join(", ") + '</strong></p>' : '<p style="margin:0 0 8px">Kom eens koffie drinken of wandelen met anderen.</p>') +
        '<button class="btn btn-terra btn-block" id="meetupsBtn">Bekijk de samenkomsten</button>' +
      '</section>' +
      '<button class="emergency" id="sosBtn" aria-label="HULP, noodknop. Houd 2 seconden ingedrukt of tik en bevestig."><span>🆘 HULP / Noodknop</span><span class="hold-hint">Houd 2 seconden ingedrukt</span><span class="progress" aria-hidden="true"></span></button>' +
      '<p class="disclaimer">⚠️ <strong>Demo:</strong> deze app is <strong>geen erkend personenalarm</strong>. De noodknop verwittigt in deze demo niemand echt.</p>' +
      '</div>';

    document.getElementById("micBtn").onclick = function () { state.screen = "chat"; state.chatMode = "voice"; save(); render(); };
    document.getElementById("typeBtn").onclick = function () { state.screen = "chat"; state.chatMode = "type"; save(); render(); };
    var mr = document.getElementById("myReqBtn"); if (mr) mr.onclick = function () { state.screen = "chat"; state.chatMode = "none"; save(); render(); };
    document.getElementById("meetupsBtn").onclick = function () { state.screen = "meetups"; save(); render(); };
    bindEmergency(document.getElementById("sosBtn"));
  }

  function chatHtml() {
    return '<div class="chat" id="chatLog">' + state.chat.map(function (m) {
      return '<div class="bubble ' + (m.from === "me" ? "me" : "bot") + '">' + (m.from === "bot" ? '<strong>Thuis Gerust:</strong> ' : '') + esc(m.text) +
        (m.meta ? '<span class="meta">' + esc(m.meta) + '</span>' : '') + '</div>';
    }).join("") + '</div>';
  }

  var EXAMPLES = ["Mijn printer doet het niet", "Ik moet dinsdag naar de dokter", "Kan er iemand poetsen?", "Ik wil naar de kapper"];

  function renderChat() {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    var mode = state.chatMode || "none";
    var reqs = mariaRequests();
    app.innerHTML = '<div class="senior" id="seniorChat">' +
      '<div class="toprow"><button class="btn-back" id="backBtn">← Terug</button>' + brand() + '</div>' +
      '<h1>Jouw berichten</h1>' +
      chatHtml() +
      (mode === "voice" ? '<div id="voiceBox"></div>' : '') +
      '<h2 style="margin-top:16px">Of kies een voorbeeld:</h2>' +
      '<div class="examples">' + EXAMPLES.map(function (e, i) { return '<button class="example" data-ex="' + i + '">💬 ' + esc(e) + '</button>'; }).join("") + '</div>' +
      '<form class="typerow" id="typeForm"><label for="typeInput"><strong>Typ hier je bericht:</strong></label>' +
        '<input id="typeInput" type="text" autocomplete="off" placeholder="Bijvoorbeeld: mijn printer doet het niet">' +
        '<button class="btn btn-primary btn-block" type="submit">Verstuur</button></form>' +
      (reqs.length ? '<section class="card"><h2>📋 Mijn vragen</h2><ul class="list">' + reqs.map(function (r) {
          var h = helper(r.helper);
          return '<li><span><span class="item-title">' + esc(r.text) + '</span><br><span class="item-sub">' + esc(CAT_LABEL[r.cat]) + (r.when ? " · " + esc(r.when) : "") + (h ? " · " + esc(h.name) : "") + '</span><br><span class="pill ' + r.status + '">' + STATUS_LABEL[r.status] + '</span></span></li>';
        }).join("") + '</ul></section>' : '') +
      '</div>';
    document.getElementById("backBtn").onclick = goHome;
    document.querySelectorAll(".example").forEach(function (b) { b.onclick = function () { addRequest(EXAMPLES[+b.dataset.ex], "voorbeeld"); state.chatMode = "none"; render(); scrollChat(); }; });
    document.getElementById("typeForm").onsubmit = function (e) {
      e.preventDefault();
      var v = document.getElementById("typeInput").value.trim();
      if (!v) return;
      addRequest(v, "getypt"); state.chatMode = "none"; render(); scrollChat();
    };
    if (mode === "type") setTimeout(function () { var i = document.getElementById("typeInput"); if (i) i.focus(); }, 50);

    if (mode === "voice") {
      var box = document.getElementById("voiceBox");
      if (!SR) {
        box.innerHTML = '<div class="listen" id="noSpeech"><p style="margin:0"><strong>Inspreken werkt niet in deze browser.</strong></p><p class="hint" style="margin:0">Typ je bericht hieronder of kies een voorbeeld.</p></div>';
        var inp = document.getElementById("typeInput"); if (inp) inp.focus();
        return;
      }
      box.innerHTML = '<div class="listen"><div class="pulse" aria-hidden="true"></div><p style="margin:0" id="listenText"><strong>Ik luister… Zeg maar wat je nodig hebt.</strong></p>' +
        '<button class="btn btn-outline" id="stopListen">Stop met luisteren</button></div>';
      var rec;
      try {
        rec = new SR(); rec.lang = "nl-BE"; rec.interimResults = true; rec.continuous = false;
        rec.onresult = function (ev) {
          var txt = "", final = false;
          for (var i = 0; i < ev.results.length; i++) { txt += ev.results[i][0].transcript; if (ev.results[i].isFinal) final = true; }
          var lt = document.getElementById("listenText"); if (lt) lt.textContent = "Ik hoor: " + txt;
          if (final && txt.trim()) { addRequest(txt.trim(), "spraak"); state.chatMode = "none"; render(); scrollChat(); }
        };
        rec.onerror = function (ev) {
          var lt = document.getElementById("listenText");
          var why = { "not-allowed": "Ik mag de microfoon niet gebruiken.", "service-not-allowed": "Inspreken is niet beschikbaar.", "no-speech": "Ik heb niets gehoord.", "audio-capture": "Ik vind geen microfoon.", "network": "Inspreken lukt niet zonder internet." }[ev.error] || "Ik kon je niet verstaan.";
          if (lt) lt.innerHTML = "<strong>" + esc(why) + "</strong> Typ je bericht hieronder of kies een voorbeeld.";
          var pulse = box.querySelector(".pulse"); if (pulse) pulse.style.animation = "none";
        };
        rec.onend = function () {};
        rec.start();
      } catch (err) {
        box.innerHTML = '<div class="listen"><p style="margin:0"><strong>Inspreken lukt nu niet.</strong> Typ je bericht of kies een voorbeeld.</p></div>';
      }
      var st = document.getElementById("stopListen"); if (st) st.onclick = function () { try { rec && rec.stop(); } catch (e) {} state.chatMode = "none"; render(); };
    } else {
      scrollChat();
    }
  }
  function scrollChat() { var log = document.getElementById("chatLog"); if (log) log.scrollIntoView({ block: "end" }); }
  function goHome() { state.screen = "home"; state.chatMode = "none"; save(); render(); }

  function renderMeetups() {
    app.innerHTML = '<div class="senior" id="seniorMeetups">' +
      '<div class="toprow"><button class="btn-back" id="backBtn">← Terug</button>' + brand() + '</div>' +
      '<h1>Samenkomsten</h1><p class="sub">Kom erbij! Als je komt, regelen wij het vervoer.</p>' +
      '<section class="card">' + state.meetups.map(function (m) {
        return '<div class="meetup"><h3>' + esc(m.title) + '</h3><div><strong>' + esc(m.label) + '</strong></div><div class="item-sub">' + esc(m.place) + '</div>' +
          (m.joined ? '<div class="joined">✅ Je komt! 🚗 Vervoer geregeld.</div><button class="btn btn-outline btn-block" data-leave="' + m.id + '" style="margin-top:8px;font-size:22px">Toch niet, ik kom niet</button>'
                    : '<button class="btn btn-primary btn-block" data-join="' + m.id + '" style="margin-top:10px;min-height:76px;font-size:28px">👍 Ja, ik kom</button>') +
          '</div>';
      }).join("") + '</section></div>';
    document.getElementById("backBtn").onclick = goHome;
    document.querySelectorAll("[data-join]").forEach(function (b) {
      b.onclick = function () {
        var m = state.meetups.filter(function (x) { return x.id === b.dataset.join; })[0];
        m.joined = true; m.transport = true;
        var h = suggestHelper("vervoer", SENIOR.hood);
        state.requests.push({ id: nextId(), senior: "Maria", hood: SENIOR.hood, text: "Vervoer naar: " + m.title + " (" + m.label + ")", cat: "vervoer", when: m.label, status: h ? "ingepland" : "nieuw", helper: h, created: Date.now(), source: "samenkomst", meetupId: m.id });
        state.chat.push({ from: "bot", text: "Fijn dat je komt, Maria! Je bent ingeschreven voor " + m.title + " en je vervoer is geregeld.", ts: Date.now() });
        save(); render(); toast("Ingeschreven. Vervoer geregeld!");
      };
    });
    document.querySelectorAll("[data-leave]").forEach(function (b) {
      b.onclick = function () {
        var m = state.meetups.filter(function (x) { return x.id === b.dataset.leave; })[0];
        m.joined = false; m.transport = false;
        state.requests = state.requests.filter(function (r) { return r.meetupId !== m.id; });
        save(); render();
      };
    });
  }

  function suggestHelper(cat, hood) {
    var fits = TEAM.filter(function (t) { return t.cats.indexOf(cat) >= 0; });
    var same = fits.filter(function (t) { return t.hoods.indexOf(hood) >= 0; });
    var pick = same[0] || fits[0];
    return pick ? pick.id : null;
  }

  // ---------- NOODKNOP ----------
  var overlay = null, cdTimer = null;
  function closeOverlay() { if (cdTimer) { clearInterval(cdTimer); cdTimer = null; } if (overlay) { overlay.remove(); overlay = null; } document.body.classList.remove("overlay-open"); }
  function openOverlay(html, cls) {
    closeOverlay();
    overlay = document.createElement("div");
    overlay.className = "overlay-screen";
    overlay.id = cls;
    overlay.setAttribute("role", "dialog"); overlay.setAttribute("aria-modal", "true");
    overlay.innerHTML = '<div class="overlay-inner">' + html + '</div>';
    document.body.appendChild(overlay);
    document.body.classList.add("overlay-open");
    return overlay;
  }
  var DISCLAIMER = '<p class="disclaimer">⚠️ <strong>Demo:</strong> deze app is <strong>geen erkend personenalarm</strong>. Er wordt niemand echt verwittigd of gebeld.</p>';

  function bindEmergency(btn) {
    var timer = null, held = false, startY = 0;
    function start(e) {
      held = false;
      btn.classList.add("holding");
      timer = setTimeout(function () { held = true; timer = null; btn.classList.remove("holding"); startCountdown(); }, 2000);
    }
    function cancel() { if (timer) { clearTimeout(timer); timer = null; } btn.classList.remove("holding"); }
    btn.addEventListener("pointerdown", start);
    btn.addEventListener("pointerup", function () { var wasHolding = !!timer; cancel(); if (wasHolding && !held) showConfirm(); });
    btn.addEventListener("pointerleave", cancel);
    btn.addEventListener("pointercancel", cancel);
    btn.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    btn.addEventListener("keydown", function (e) {
      if ((e.key === "Enter" || e.key === " ") && !e.repeat) { e.preventDefault(); showConfirm(); }
    });
  }

  function showConfirm() {
    var o = openOverlay('<h1>Heb je hulp nodig?</h1>' +
      '<p>Wil je de noodknop gebruiken? Na 10 seconden kan je <strong>112</strong> bellen of je laten verbinden met een alarmcentrale.</p>' +
      '<button class="confirm-big" id="sosYes">Ja, ik heb hulp nodig</button>' +
      '<button class="big-cancel" id="sosNo" style="font-size:32px">Nee, annuleren</button>' + DISCLAIMER, "sosConfirm");
    o.querySelector("#sosYes").onclick = startCountdown;
    o.querySelector("#sosNo").onclick = closeOverlay;
  }

  function startCountdown() {
    var n = 10;
    var o = openOverlay('<h1>Noodoproep over…</h1><div class="count" id="cdNum" aria-live="assertive">10</div>' +
      '<p class="countlabel">seconden. Druk op annuleren als het niet nodig is.</p>' +
      '<button class="big-cancel" id="cdCancel">✋ Annuleren</button>' + DISCLAIMER, "sosCountdown");
    o.querySelector("#cdCancel").onclick = function () { closeOverlay(); toast("Noodoproep geannuleerd."); };
    cdTimer = setInterval(function () {
      n--;
      var el = document.getElementById("cdNum"); if (el) el.textContent = String(n);
      if (n <= 0) { clearInterval(cdTimer); cdTimer = null; triggerAlert(); }
    }, 1000);
  }

  function triggerAlert() {
    state.alerts.push({ id: nextId(), ts: Date.now(), who: "Maria", hood: SENIOR.hood, notified: ["Jan (zoon, familie)", "vaste contactpersoon: buurvrouw Lea"], status: "open" });
    save();
    showAlert();
  }

  function showAlert() {
    var a = state.alerts[state.alerts.length - 1];
    var o = openOverlay('<h1 style="color:#b3121b">🆘 Noodoproep</h1>' +
      '<p>Kies wat je nodig hebt:</p>' +
      '<a class="big-112" id="call112" href="tel:112">📞 Bel 112<small>voor dringende medische hulp, brandweer of politie</small></a>' +
      '<button class="alarmbtn" id="alarmBtn">🏥 Verbind met alarmcentrale<small>voorbeeld van een erkende alarmcentrale-partner (gesimuleerd)</small></button>' +
      '<div id="alarmResult"></div>' +
      '<div class="notified"><strong>📨 Gesimuleerde melding verstuurd naar:</strong><ul><li>Je familie: <strong>Jan</strong> (zoon)</li><li>Je vaste contactpersoon: <strong>buurvrouw Lea</strong></li></ul>' +
      '<span class="simnote">Gesimuleerd – er is niets echt verstuurd</span></div>' +
      DISCLAIMER +
      '<button class="btn btn-outline btn-block" id="alertClose" style="min-height:56px;font-size:22px">Terug naar start</button>', "sosAlert");
    o.querySelector("#alarmBtn").onclick = function () {
      if (a) { a.alarmCentre = true; save(); }
      o.querySelector("#alarmResult").innerHTML = '<div class="ok" style="text-align:left">✅ <strong>Gesimuleerd:</strong> je wordt verbonden met de alarmcentrale (voorbeeld). In de demo belt er niemand echt.</div>';
    };
    o.querySelector("#alertClose").onclick = function () { closeOverlay(); state.screen = "home"; render(); };
  }

  // ---------- FAMILIE ----------
  function renderFamily() {
    var reqs = mariaRequests();
    var visits = state.visits.filter(function (v) { return v.senior === "Maria"; });
    var joined = state.meetups.filter(function (m) { return m.joined; });
    var rep = state.report;
    var doneCount = reqs.filter(function (r) { return r.status === "klaar"; }).length;
    app.innerHTML = '<div class="desk" id="familyView">' +
      '<h1>Familie – overzicht van mama (Maria)</h1>' +
      '<p class="lead">Ingelogd als <strong>Jan</strong> (zoon). Borgerhout. <span class="simnote">Fictieve voorbeeldgegevens</span></p>' +
      '<div class="grid">' +
      '<section class="panel wide" aria-labelledby="fa"><h2 id="fa">🚨 Noodmeldingen</h2>' +
        (state.alerts.length ? state.alerts.slice().reverse().map(function (a) {
          return '<div class="alert" data-alert="' + a.id + '"><strong>Noodknop ingedrukt door ' + esc(a.who) + '</strong> · ' + esc(fmtTime(a.ts)) + '<br>' +
            'Gesimuleerde melding naar: ' + a.notified.map(esc).join(" en ") + '.' + (a.alarmCentre ? '<br>Maria koos: verbinden met de alarmcentrale (gesimuleerd).' : '') +
            '<br>Status: ' + (a.status === "ok" ? "✅ Afgehandeld – alles in orde" : "⏳ Open – bel mama even na") +
            (a.status !== "ok" ? '<div style="margin-top:8px"><button class="dbtn small" data-resolve="' + a.id + '">Markeer als afgehandeld</button></div>' : '') + '</div>';
        }).join("") : '<div class="ok">Geen noodmeldingen. Alles rustig.</div>') +
        '<p class="small muted" style="margin-bottom:0">De noodknop is een demo en geen erkend personenalarm. Noodmeldingen gaan naar de familie en een vaste contactpersoon, niet naar het team.</p>' +
      '</section>' +
      '<section class="panel"><h2>📅 Wie komt er wanneer?</h2><table><thead><tr><th>Wanneer</th><th>Wat</th><th>Wie</th></tr></thead><tbody>' +
        visits.map(function (v) { return '<tr><td>' + esc(v.label) + '</td><td>' + esc(v.title) + '</td><td>' + esc(v.who) + '</td></tr>'; }).join("") +
        reqs.filter(function (r) { return r.status === "ingepland" && r.source !== "samenkomst" && r.id > 8; }).map(function (r) { var h = helper(r.helper); return '<tr><td>' + esc(r.visitLabel || r.when || "Nog af te spreken") + '</td><td>' + esc(CAT_LABEL[r.cat]) + ': ' + esc(r.text) + '</td><td>' + esc(h ? h.name + " (" + h.role + ")" : "wordt toegewezen") + '</td></tr>'; }).join("") +
        joined.map(function (m) { return '<tr><td>' + esc(m.label) + '</td><td>Samenkomst: ' + esc(m.title) + '</td><td>🚗 Vervoer geregeld</td></tr>'; }).join("") +
      '</tbody></table></section>' +
      '<section class="panel"><h2>📋 Vragen van mama</h2><table><thead><tr><th>Vraag</th><th>Soort</th><th>Status</th></tr></thead><tbody>' +
        reqs.map(function (r) { var h = helper(r.helper); return '<tr><td>' + esc(r.text) + (r.when ? '<br><span class="small muted">' + esc(r.when) + '</span>' : '') + '</td><td><span class="tag cat">' + esc(CAT_LABEL[r.cat]) + '</span></td><td><span class="tag ' + r.status + '">' + STATUS_LABEL[r.status] + '</span>' + (h ? '<br><span class="small muted">' + esc(h.name) + '</span>' : '') + '</td></tr>'; }).join("") +
      '</tbody></table></section>' +
      '<section class="panel"><h2>📊 Maandverslag – november (voorbeeld)</h2>' +
        '<div class="stats"><div class="stat"><b>' + (rep.visitsDone + doneCount) + '</b>bezoeken en vragen afgerond</div><div class="stat"><b>' + (rep.activities + 0) + '</b>samenkomsten bijgewoond</div><div class="stat"><b>' + joined.length + '</b>samenkomsten gepland</div></div>' +
        '<p>Mama heeft deze maand hulp gekregen bij haar gsm, de kapper en warme maaltijden. Ze ging naar de smartphonecursus en een koffienamiddag. Er waren ' + (state.alerts.length ? state.alerts.length + ' noodmelding(en)' : 'geen noodmeldingen') + '.</p>' +
        '<p class="small muted">Voorbeeldverslag met deels vaste democijfers.</p></section>' +
      '<section class="panel"><h2>💌 Stuur mama een bericht</h2>' +
        '<form class="composer" id="famForm"><label for="famMsg">Je bericht verschijnt groot op het startscherm van mama.</label>' +
        '<textarea id="famMsg" placeholder="Bijvoorbeeld: Dag mama, zondag komen we langs!"></textarea>' +
        '<div><button class="dbtn" type="submit">Verstuur naar mama</button></div></form>' +
        '<ul class="msglist">' + state.messages.slice().reverse().map(function (m) { return '<li><strong>' + esc(m.from) + '</strong> · <span class="small muted">' + esc(fmtTime(m.ts)) + '</span><br>' + esc(m.text) + '</li>'; }).join("") + '</ul>' +
      '</section>' +
      '</div></div>';
    document.querySelectorAll("[data-resolve]").forEach(function (b) {
      b.onclick = function () { var a = state.alerts.filter(function (x) { return String(x.id) === b.dataset.resolve; })[0]; if (a) a.status = "ok"; save(); render(); };
    });
    document.getElementById("famForm").onsubmit = function (e) {
      e.preventDefault();
      var v = document.getElementById("famMsg").value.trim(); if (!v) return;
      state.messages.push({ from: "Jan", text: v, ts: Date.now() });
      state.chat.push({ from: "bot", text: "Bericht van Jan: " + v, ts: Date.now() });
      save(); render(); toast("Bericht verstuurd naar mama (demo).");
    };
  }

  // ---------- TEAM ----------
  function renderTeam() {
    var cols = ["nieuw", "ingepland", "klaar"];
    app.innerHTML = '<div class="desk" id="teamView">' +
      '<h1>Team – planningsbord</h1>' +
      '<p class="lead">Wijs elke vraag toe aan een helper. Voorgestelde helpers passen bij de soort vraag en de wijk. <span class="simnote">Fictieve voorbeeldgegevens</span></p>' +
      '<div class="kanban">' + cols.map(function (c) {
        var cards = state.requests.filter(function (r) { return r.status === c; }).sort(function (a, b) { return b.created - a.created; });
        return '<section class="col" data-col="' + c + '" aria-labelledby="col-' + c + '"><h2 id="col-' + c + '">' + STATUS_LABEL[c] + ' <span class="count-badge">' + cards.length + '</span></h2>' +
          (cards.length ? cards.map(teamCard).join("") : '<p class="muted small">Geen vragen.</p>') + '</section>';
      }).join("") + '</div>' +
      '<section class="panel" style="margin-top:16px"><h2>👥 Ons team (voorbeeld)</h2><ul class="list teamlist">' + TEAM.map(function (t) {
        return '<li><span><strong>' + esc(t.name) + '</strong> – ' + esc(t.role) + '<br><span class="small muted">Wijken: ' + esc(t.hoods.join(", ")) + '</span></span></li>';
      }).join("") + '</ul></section></div>';

    document.querySelectorAll("[data-assign]").forEach(function (sel) {
      sel.onchange = function () {
        var r = state.requests.filter(function (x) { return String(x.id) === sel.dataset.assign; })[0];
        if (!r) return;
        r.helper = sel.value || null;
        if (r.helper && r.status === "nieuw") r.status = "ingepland";
        if (r.helper && r.senior === "Maria" && r.status === "ingepland") {
          var h = helper(r.helper);
          state.chat.push({ from: "bot", text: "Goed nieuws Maria! " + h.name + " (" + h.role + ") helpt je met: " + r.text, ts: Date.now() });
        }
        save(); render();
      };
    });
    document.querySelectorAll("[data-move]").forEach(function (b) {
      b.onclick = function () {
        var r = state.requests.filter(function (x) { return String(x.id) === b.dataset.move; })[0];
        if (!r) return;
        r.status = b.dataset.to;
        if (r.status === "klaar" && r.senior === "Maria") state.chat.push({ from: "bot", text: "Je vraag “" + r.text + "” is afgehandeld. Hopelijk is alles in orde!", ts: Date.now() });
        save(); render();
      };
    });
  }

  function teamCard(r) {
    var h = helper(r.helper);
    var sug = suggestHelper(r.cat, r.hood);
    var opts = TEAM.slice().sort(function (a, b) {
      var fa = (a.cats.indexOf(r.cat) >= 0 ? 2 : 0) + (a.hoods.indexOf(r.hood) >= 0 ? 1 : 0);
      var fb = (b.cats.indexOf(r.cat) >= 0 ? 2 : 0) + (b.hoods.indexOf(r.hood) >= 0 ? 1 : 0);
      return fb - fa;
    }).map(function (t) {
      var fit = t.cats.indexOf(r.cat) >= 0, hood = t.hoods.indexOf(r.hood) >= 0;
      return '<option value="' + t.id + '"' + (r.helper === t.id ? " selected" : "") + '>' + esc(t.name + " – " + t.role + (fit ? (hood ? " ✓ soort + wijk" : " ✓ soort") : "")) + '</option>';
    }).join("");
    var sugH = helper(sug);
    return '<article class="kcard cat-' + esc(r.cat) + '" data-id="' + r.id + '">' +
      '<div class="who">' + esc(r.senior) + ' <span class="small muted">· ' + esc(r.hood) + '</span></div>' +
      '<div class="txt">“' + esc(r.text) + '”</div>' +
      '<div class="row"><span class="tag cat">' + esc(CAT_LABEL[r.cat]) + '</span>' + (r.when ? '<span class="tag">🗓 ' + esc(r.when) + '</span>' : '') + '<span class="tag">' + esc(r.source || "") + '</span></div>' +
      '<div class="small muted">' + esc(fmtTime(r.created)) + '</div>' +
      (h ? '<div style="margin-top:4px">👤 <strong>' + esc(h.name) + '</strong> <span class="small muted">(' + esc(h.role) + ')</span></div>'
         : (sugH ? '<div class="small" style="margin-top:4px">💡 Voorstel: <strong>' + esc(sugH.name) + '</strong> (' + esc(sugH.role) + ')</div>' : '')) +
      '<label class="small" for="as-' + r.id + '">Helper toewijzen</label>' +
      '<select id="as-' + r.id + '" data-assign="' + r.id + '"><option value="">— kies helper —</option>' + opts + '</select>' +
      '<div class="actions">' +
        (r.status !== "nieuw" ? '<button class="dbtn secondary small" data-move="' + r.id + '" data-to="' + (r.status === "klaar" ? "ingepland" : "nieuw") + '">← ' + (r.status === "klaar" ? "Ingepland" : "Nieuw") + '</button>' : '') +
        (r.status === "nieuw" ? '<button class="dbtn small" data-move="' + r.id + '" data-to="ingepland">Inplannen →</button>' : '') +
        (r.status === "ingepland" ? '<button class="dbtn small" data-move="' + r.id + '" data-to="klaar">Klaar ✓</button>' : '') +
      '</div></article>';
  }

  // ---------- demo bar ----------
  document.querySelectorAll(".viewbtn").forEach(function (b) {
    b.onclick = function () { state.view = b.dataset.view; if (state.view === "senior" && !state.screen) state.screen = "home"; save(); render(); };
  });
  document.getElementById("resetBtn").onclick = function () {
    state = seed(); save(); render(); toast("Demo teruggezet naar het begin.");
  };

  // expose for testing
  window.ThuisGerust = { classify: classify, getState: function () { return state; } };

  render();
})();
