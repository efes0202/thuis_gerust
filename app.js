/* Thuis Gerust v2 – klikbare demo (geen backend, geen API-sleutels).
   Alle namen, adressen en gegevens zijn fictieve voorbeelden. */
(function () {
  "use strict";

  var KEY = "thuisgerust-demo-v2";
  var SENIOR = { name: "Maria", hood: "Borgerhout" };

  var TEAM = [
    { id: "t1", name: "Yassin", role: "IT-student (vrijwilliger)", cats: ["IT", "anders"], hoods: ["Borgerhout", "Deurne"] },
    { id: "t2", name: "Lotte", role: "IT-studente (vrijwilliger)", cats: ["IT", "anders"], hoods: ["Zurenborg", "Berchem", "Antwerpen-Centrum"] },
    { id: "t3", name: "Fatima", role: "Poetshulp via dienstencheques", cats: ["poetsen"], hoods: ["Borgerhout", "Deurne", "Antwerpen-Centrum"] },
    { id: "t4", name: "Ingrid", role: "Poetshulp via dienstencheques", cats: ["poetsen"], hoods: ["Berchem", "Zurenborg"] },
    { id: "t5", name: "Willy", role: "Chauffeur Minder Mobielen Centrale", cats: ["vervoer"], hoods: ["Borgerhout", "Zurenborg", "Deurne"] },
    { id: "t6", name: "Marc", role: "Chauffeur Minder Mobielen Centrale", cats: ["vervoer"], hoods: ["Berchem", "Antwerpen-Centrum"] },
    { id: "t7", name: "Nadia", role: "Kapper aan huis", cats: ["kapper"], hoods: ["Borgerhout", "Deurne", "Zurenborg"] },
    { id: "t8", name: "Sofie", role: "Kapper aan huis", cats: ["kapper"], hoods: ["Borgerhout", "Deurne"] },
    { id: "t9", name: "Warme maaltijden", role: "Maaltijdpartner (voorbeeld)", cats: ["maaltijd"], hoods: ["Borgerhout", "Berchem", "Deurne", "Zurenborg", "Antwerpen-Centrum"] }
  ];

  var CAT_LABEL = { IT: "IT-hulp", poetsen: "Poetsen", vervoer: "Vervoer", kapper: "Kapper", maaltijd: "Maaltijd", anders: "Andere vraag" };
  var SVG = {
    mic: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0"/><path d="M12 17.5V21M8.5 21h7"/></svg>',
    calendar: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M8 14h2M14 14h2M8 17.5h2"/></svg>',
    coffee: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h12v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9z"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M8 3.5c0 1-1 1.2-1 2.2M12 3.5c0 1-1 1.2-1 2.2"/></svg>',
    mail: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3.5 7.5L12 13l8.5-5.5"/></svg>',
    bell: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15L6 16z"/><path d="M10 20.5a2 2 0 0 0 4 0"/></svg>',
    phone: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
    home: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/></svg>',
    hospital: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M12 7v6M9 10h6M10 21v-4h4v4"/></svg>',
    laptop: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="11" rx="2"/><path d="M2 19h20"/></svg>',
    sparkle: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z"/></svg>',
    scissors: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="7" r="2.5"/><circle cx="6" cy="17" r="2.5"/><path d="M8 8.5L20 17M8 15.5L20 7"/></svg>',
    car: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 16v-4l2-5h12l2 5v4"/><path d="M3 16h18v3H3z"/><circle cx="7" cy="19" r="1.2"/><circle cx="17" cy="19" r="1.2"/></svg>',
    bowl: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M8 21h8"/><path d="M9 7c0-1 1-1.5 1-2.5M14 7c0-1 1-1.5 1-2.5"/></svg>',
    chat: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4V5z"/></svg>',
    tree: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l6 8h-3.5l4 6h-13l4-6H6l6-8z"/><path d="M12 17v4"/></svg>',
    check: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    checkc: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.8 2.8L16.5 9"/></svg>',
    alert: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5L21 19.5H3L12 3.5z"/><path d="M12 9.5v4.5M12 17h.01"/></svg>',
    clock: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',
    spark: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/></svg>',
    plus: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    hand: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 12V6a1.5 1.5 0 0 1 3 0v5"/><path d="M11 10.5V4.5a1.5 1.5 0 0 1 3 0V11"/><path d="M14 11V6a1.5 1.5 0 0 1 3 0v7"/><path d="M17 10a1.5 1.5 0 0 1 3 0v3a8 8 0 0 1-8 8h-.5a6 6 0 0 1-4.6-2.2L4.5 15.5a1.6 1.6 0 0 1 2.4-2.1L8 14.5"/></svg>',
    chart: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    mobile: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg>'
  };
  var CAT_ICON = { IT: SVG.laptop, poetsen: SVG.sparkle, vervoer: SVG.car, kapper: SVG.scissors, maaltijd: SVG.bowl, anders: SVG.chat, samenkomst: SVG.coffee };
  var STATUS_LABEL = { nieuw: "Nieuw", ingepland: "Ingepland", klaar: "Klaar" };
  var DAYS = ["zondag", "maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag"];
  var HOODS = ["Borgerhout", "Deurne", "Berchem", "Zurenborg", "Antwerpen-Centrum"];

  function nextWeekday(dayIdx) {
    var d = new Date(); d.setHours(12, 0, 0, 0);
    var diff = (dayIdx - d.getDay() + 7) % 7;
    if (diff === 0) diff = 7;
    d.setDate(d.getDate() + diff);
    return d;
  }
  function fmtDate(d) { return DAYS[d.getDay()] + " " + d.getDate() + "/" + (d.getMonth() + 1); }
  function fmtTime(ts) {
    var d = new Date(ts);
    return d.getDate() + "/" + (d.getMonth() + 1) + " om " + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  }
  function clock(ts) { var d = new Date(ts); return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); }
  function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function todayLabel() { var d = new Date(); return DAYS[d.getDay()] + " " + d.getDate() + "/" + (d.getMonth() + 1); }
  function greetingWord() { var h = new Date().getHours(); return h < 12 ? "Goeiemorgen" : h < 18 ? "Goeiemiddag" : "Goeienavond"; }
  function initials(name) { return name.split(/\s+/).map(function (w) { return w[0]; }).join("").slice(0, 2).toUpperCase(); }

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
        { id: 8, senior: "Godelieve", hood: "Antwerpen-Centrum", text: "Mijn wifi werkt niet.", cat: "IT", when: "", status: "klaar", helper: "t2", created: now - 86400e3 * 6, source: "spraak" },
        { id: 9, senior: "Jozef", hood: "Deurne", text: "Graag een warme maaltijd op woensdag.", cat: "maaltijd", when: "woensdag", status: "ingepland", helper: "t9", created: now - 86400e3 * 1, source: "telefoon" }
      ],
      visits: [
        { senior: "Maria", label: fmtDate(thu) + ", 09:30", title: "Poetshulp", who: "Fatima (dienstencheques)", cat: "poetsen" },
        { senior: "Maria", label: fmtDate(fri) + ", 14:00", title: "Kapper aan huis", who: "Nadia", cat: "kapper" }
      ],
      meetups: [
        { id: "m1", title: "Koffienamiddag", place: "Dienstencentrum (voorbeeld), Borgerhout", label: fmtDate(thu) + ", 14:00", joined: false, icon: "coffee", bg: "#fdf1d6" },
        { id: "m2", title: "Wandeling in Park Spoor Noord", place: "Ingang bij het station, rustig tempo", label: fmtDate(sat) + ", 10:30", joined: false, icon: "tree", bg: "#e4f4e8" },
        { id: "m3", title: "Smartphonecursus voor beginners", place: "Bibliotheek (voorbeeld), Deurne", label: fmtDate(tue) + ", 10:00", joined: true, transport: true, icon: "mobile", bg: "#ecebfd" }
      ],
      chat: [
        { from: "bot", text: "Dag Maria! Druk op de microfoon en zeg wat je nodig hebt. Wij regelen het.", ts: now - 3600e3 * 2 }
      ],
      alerts: [],
      messages: [
        { from: "Jan", text: "Dag mama, zondag komen we langs. Tot dan! Kus, Jan", ts: now - 86400e3 }
      ],
      seenMessages: 0,
      report: { visitsDone: 6, activities: 2 }
    };
  }

  var state = load();
  state.screen = "home"; // v2: de oudere start altijd op het beginscherm
  state.chatMode = "none";
  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.requests) return s; } catch (e) {}
    return seed();
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function helper(id) { for (var i = 0; i < TEAM.length; i++) if (TEAM[i].id === id) return TEAM[i]; return null; }
  function nextId() { return ++state.seq; }
  function avatar(h) { return h ? '<span class="av av-' + h.id + '" title="' + esc(h.name + " – " + h.role) + '">' + esc(initials(h.name)) + '</span>' : '<span class="av empty" title="Nog geen helper">' + SVG.plus + '</span>'; }



  var ICONS = {
    back: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
    search: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    send: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5"/><path d="M5 12l7-7 7 7"/></svg>',
    cal: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>'
  };

  var toastTimer;
  function toast(msg) {
    var t = document.getElementById("toast");
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2800);
  }
  function hideToast() { clearTimeout(toastTimer); document.getElementById("toast").classList.remove("show"); }

  // ---------- gesimuleerde AI: eenvoudige trefwoordregels ----------
  function classify(text) {
    var t = " " + text.toLowerCase() + " ";
    var cat = "anders";
    if (/(printer|computer|laptop|wifi|internet|gsm|smartphone|telefoon|tablet|televisie|\btv\b|scherm|wachtwoord|e-mail|mail|app\b)/.test(t)) cat = "IT";
    else if (/(poets|kuis|schoonmaak|ramen|stofzuig)/.test(t)) cat = "poetsen";
    else if (/(kapper|haar|knippen|permanent|kapsel)/.test(t)) cat = "kapper";
    else if (/(maaltijd|eten|warme maaltijd|soep|lunch|middagmaal|boodschappen)/.test(t)) cat = "maaltijd";
    else if (/(dokter|vervoer|taxi|rijden|brengen|ophalen|ziekenhuis|apotheek|naar de)/.test(t)) cat = "vervoer";

    var when = "", date = null, now = new Date(), m;
    if (/\bovermorgen\b/.test(t)) { date = new Date(now); date.setDate(now.getDate() + 2); when = "overmorgen"; }
    else if (/\bmorgen\b/.test(t)) { date = new Date(now); date.setDate(now.getDate() + 1); when = "morgen"; }
    else if (/\bvandaag\b|\bvanavond\b|\bstraks\b/.test(t)) { date = new Date(now); when = "vandaag"; }
    else if ((m = t.match(/\b(maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|zondag)\b/))) { date = nextWeekday(DAYS.indexOf(m[1])); when = m[1]; }
    else if (/\bvolgende week\b/.test(t)) { when = "volgende week"; }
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
    state.chat.push({ from: "bot", text: confirmReply(text, c), ts: Date.now(), cat: c.cat, when: c.when });
    save();
    return r;
  }

  function suggestHelper(cat, hood) {
    var fits = TEAM.filter(function (t) { return t.cats.indexOf(cat) >= 0; });
    var same = fits.filter(function (t) { return t.hoods.indexOf(hood) >= 0; });
    var pick = same[0] || fits[0];
    return pick ? pick.id : null;
  }

  function mariaRequests() { return state.requests.filter(function (r) { return r.senior === "Maria"; }).sort(function (a, b) { return b.created - a.created; }); }

  // ---------- rendering ----------
  var app = document.getElementById("app");

  var lastAnimKey = null;
  function animGate() {
    var key = state.view + ":" + (state.view === "senior" ? (state.screen || "home") : "");
    document.body.classList.toggle("no-anim", key === lastAnimKey);
    lastAnimKey = key;
  }
  function render() {
    animGate();
    document.querySelectorAll(".viewbtn").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.view === state.view)); });
    document.body.classList.toggle("team-mode", state.view === "team");
    closeOverlay(); hideToast(); stopRecognition();
    if (state.view === "senior") renderSenior();
    else if (state.view === "family") renderFamily();
    else renderTeam();
    window.scrollTo(0, 0);
  }

  function sosBar() {
    return '<div class="sos-bar"><button class="sos-btn" id="sosBtn" aria-label="HULP, noodknop. Houd 2 seconden ingedrukt of tik en bevestig.">' +
      '<span class="sos-ico" aria-hidden="true">' + SVG.bell + '</span><span class="sos-txt"><b>HULP / Noodknop</b><span>Houd 2 seconden ingedrukt</span></span><span class="progress" aria-hidden="true"></span></button>' +
      '<p class="sos-note">Demo · geen erkend personenalarm · verwittigt niemand echt</p></div>';
  }

  function phoneWrap(inner, chatMode) {
    return '<div class="senior-stage"><div class="phone' + (chatMode ? " chat-mode" : "") + '"><div class="phone-screen senior" id="phoneScreen">' + inner + '</div>' + sosBar() + '</div></div>';
  }

  function renderSenior() {
    var s = state.screen || "home";
    var html;
    if (s === "chat") html = chatScreen();
    else if (s === "week") html = weekScreen();
    else if (s === "meetups") html = meetupsScreen();
    else if (s === "messages") html = messagesScreen();
    else html = homeScreen();
    app.innerHTML = phoneWrap(html, s === "chat");
    bindEmergency(document.getElementById("sosBtn"));
    if (s === "chat") bindChat();
    else if (s === "week") bindBack();
    else if (s === "meetups") bindMeetups();
    else if (s === "messages") bindBack();
    else bindHome();
  }

  function go(screen, mode) { state.screen = screen; state.chatMode = mode || "none"; save(); render(); }
  function bindBack() { var b = document.getElementById("backBtn"); if (b) b.onclick = function () { go("home"); }; }
  function subHead(title) {
    return '<div class="s-head"><button class="back" id="backBtn">' + ICONS.back + ' Terug</button></div><h1 class="s-title">' + title + '</h1>';
  }

  function homeScreen() {
    var unread = Math.max(0, state.messages.length - (state.seenMessages || 0));
    var visits = state.visits.filter(function (v) { return v.senior === "Maria"; });
    var joined = state.meetups.filter(function (m) { return m.joined; }).length;
    var open = mariaRequests().filter(function (r) { return r.status !== "klaar"; }).length;
    return '<div class="anim" id="seniorHome">' +
      '<div class="s-top"><div class="s-brand"><span class="logo-dot" aria-hidden="true"></span>Thuis Gerust</div><span class="avatar" aria-label="Maria">M</span></div>' +
      '<div class="greet"><h1 class="hello">' + greetingWord() + ',<br>Maria</h1><p class="ask">Waarmee kunnen we je helpen?</p></div>' +
      '<div class="tiles">' +
        '<button class="tile primary" id="micBtn"><span class="ico" aria-hidden="true">' + SVG.mic + '</span><span><span class="t-title">Vraag hulp</span><span class="t-sub">Zeg wat je nodig hebt</span></span></button>' +
        '<button class="tile" id="weekBtn"><span class="ico" aria-hidden="true">' + SVG.calendar + '</span><span><span class="t-title">Mijn week</span><span class="t-sub">' + visits.length + ' bezoeken · ' + open + ' vragen</span></span></button>' +
        '<button class="tile" id="meetupsBtn"><span class="ico" aria-hidden="true">' + SVG.coffee + '</span><span><span class="t-title">Samenkomsten</span><span class="t-sub">' + (joined ? joined + ' ingeschreven' : "Kom erbij") + '</span></span></button>' +
        '<button class="tile" id="msgsBtn">' + (unread ? '<span class="badge warm">' + unread + '</span>' : '') + '<span class="ico" aria-hidden="true">' + SVG.mail + '</span><span><span class="t-title">Berichten van familie</span><span class="t-sub">' + (unread ? unread + " nieuw" : "Alles gelezen") + '</span></span></button>' +
      '</div></div>';
  }
  function bindHome() {
    document.getElementById("micBtn").onclick = function () { go("chat", "voice"); };
    document.getElementById("weekBtn").onclick = function () { go("week"); };
    document.getElementById("meetupsBtn").onclick = function () { go("meetups"); };
    document.getElementById("msgsBtn").onclick = function () { state.seenMessages = state.messages.length; go("messages"); };
  }

  function weekScreen() {
    var visits = state.visits.filter(function (v) { return v.senior === "Maria"; });
    var joined = state.meetups.filter(function (m) { return m.joined; });
    var reqs = mariaRequests();
    return '<div class="anim" id="seniorWeek">' + subHead("Mijn week") +
      '<div class="s-card">' +
        visits.map(function (v) {
          return '<div class="day-item"><span class="day-ico c-' + esc(v.cat || "anders") + '" aria-hidden="true">' + (CAT_ICON[v.cat] || SVG.chat) + '</span><span><span class="day-when">' + esc(v.label) + '</span><br><span class="day-title">' + esc(v.title) + '</span><br><span class="day-who">' + esc(v.who) + '</span></span></div>';
        }).join("") +
        joined.map(function (m) {
          return '<div class="day-item"><span class="day-ico c-samenkomst" aria-hidden="true">' + (SVG[m.icon] || SVG.coffee) + '</span><span><span class="day-when">' + esc(m.label) + '</span><br><span class="day-title">' + esc(m.title) + '</span><br><span class="day-who">' + SVG.car + ' Vervoer geregeld</span></span></div>';
        }).join("") +
      '</div>' +
      '<h2 class="s-title" style="font-size:24px;margin-top:22px">Mijn vragen</h2>' +
      '<div class="s-card">' + (reqs.length ? reqs.map(function (r) {
        var h = helper(r.helper);
        return '<div class="req-item"><div class="req-text">' + esc(r.text) + '</div><div class="req-meta">' + esc(CAT_LABEL[r.cat]) + (r.when ? " · " + esc(r.when) : "") + (h ? " · " + esc(h.name) : "") + '</div><span class="status ' + r.status + '">' + STATUS_LABEL[r.status] + '</span></div>';
      }).join("") : '<p class="s-lead" style="margin:0">Je hebt nog geen vragen gesteld.</p>') + '</div></div>';
  }

  function messagesScreen() {
    var msgs = state.messages.slice().reverse();
    return '<div class="anim" id="seniorMessages">' + subHead("Berichten van familie") +
      (msgs.length ? msgs.map(function (m) {
        return '<div class="fam-msg"><span class="avatar" aria-hidden="true">' + esc(initials(m.from)) + '</span><div><span class="from">' + esc(m.from) + '</span><span class="time">' + esc(fmtTime(m.ts)) + '</span><div class="body">' + esc(m.text) + '</div></div></div>';
      }).join("") : '<p class="s-lead">Nog geen berichten.</p>') + '</div>';
  }

  function meetupsScreen() {
    return '<div class="anim" id="seniorMeetups">' + subHead("Samenkomsten") + '<p class="s-lead">Kom erbij, wij regelen je vervoer.</p>' +
      state.meetups.map(function (m) {
        return '<article class="meet"><div class="meet-banner" style="background:' + (m.bg || "#eee") + '" aria-hidden="true">' + (SVG[m.icon] || SVG.coffee) + '</div><div class="meet-body">' +
          '<h3>' + esc(m.title) + '</h3><div class="m-when">' + esc(m.label) + '</div><div class="m-place">' + esc(m.place) + '</div>' +
          (m.joined ? '<div class="joined-box">' + SVG.checkc + ' Je komt · ' + SVG.car + ' Vervoer geregeld</div><button class="big-btn ghost" data-leave="' + m.id + '" style="min-height:56px;font-size:20px">Toch niet, ik kom niet</button>'
                    : '<button class="big-btn primary" data-join="' + m.id + '">' + SVG.check + ' Ja, ik kom</button>') +
          '</div></article>';
      }).join("") + '</div>';
  }
  function bindMeetups() {
    bindBack();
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

  // ---------- chat ----------
  var EXAMPLES = ["Mijn printer doet het niet", "Ik moet dinsdag naar de dokter", "Kan er iemand poetsen?", "Ik wil naar de kapper"];
  var recognition = null;
  function stopRecognition() { if (recognition) { try { recognition.onend = null; recognition.abort(); } catch (e) {} recognition = null; } }

  function chatScreen() {
    return '<div class="chat-screen anim" id="seniorChat">' +
      '<div class="chat-head"><button class="back" id="backBtn" aria-label="Terug naar start">' + ICONS.back + ' Terug</button><span class="bot-av" aria-hidden="true">' + SVG.home + '</span><span class="who"><b>Thuis Gerust</b><span>● We zijn er voor jou</span></span></div>' +
      '<div class="chat-log" id="chatLog"><div class="day-sep">Vandaag</div>' + state.chat.map(function (m) {
        var meta = "";
        if (m.cat) meta = '<span class="meta"><span class="chip">' + esc(CAT_LABEL[m.cat]) + '</span>' + (m.when ? '<span class="chip">' + SVG.calendar + ' ' + esc(m.when) + '</span>' : '') + '</span>';
        return '<div class="msg ' + (m.from === "me" ? "me" : "bot") + '">' + esc(m.text) + meta + '<span class="time">' + clock(m.ts) + '</span></div>';
      }).join("") + '</div>' +
      '<div class="chat-bottom"><div id="voiceBox"></div>' +
        '<div class="chips-row" aria-label="Voorbeelden">' + EXAMPLES.map(function (e, i) { return '<button class="ex-chip" data-ex="' + i + '">' + esc(e) + '</button>'; }).join("") + '</div>' +
        '<form class="composer" id="typeForm"><button type="button" class="round mic" id="chatMic" aria-label="Spreek je vraag in">' + SVG.mic + '</button>' +
          '<input id="typeInput" type="text" autocomplete="off" aria-label="Typ een bericht" placeholder="Typ een bericht…">' +
          '<button class="round send" type="submit" aria-label="Verstuur">' + ICONS.send + '</button></form></div>' +
      '</div>';
  }

  function bindChat() {
    bindBack();
    document.querySelectorAll(".ex-chip").forEach(function (b) { b.onclick = function () { addRequest(EXAMPLES[+b.dataset.ex], "voorbeeld"); state.chatMode = "none"; render(); }; });
    document.getElementById("typeForm").onsubmit = function (e) {
      e.preventDefault();
      var v = document.getElementById("typeInput").value.trim();
      if (!v) return;
      addRequest(v, "getypt"); state.chatMode = "none"; render();
    };
    document.getElementById("chatMic").onclick = function () { state.chatMode = "voice"; render(); };
    var log = document.getElementById("chatLog"); if (log) log.scrollTop = log.scrollHeight;

    var mode = state.chatMode || "none";
    var box = document.getElementById("voiceBox");
    if (mode === "type") { var inp = document.getElementById("typeInput"); if (inp) inp.focus(); return; }
    if (mode !== "voice") return;
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      box.innerHTML = '<div class="listen-card stopped" id="noSpeech"><span class="mic-pulse" aria-hidden="true">' + SVG.mic + '</span><span class="lt">Inspreken werkt niet in deze browser. Typ je bericht of kies een voorbeeld.</span></div>';
      var i2 = document.getElementById("typeInput"); if (i2) i2.focus();
      return;
    }
    box.innerHTML = '<div class="listen-card"><span class="mic-pulse" aria-hidden="true">' + SVG.mic + '</span><span class="lt" id="listenText">Ik luister… Zeg maar wat je nodig hebt.</span><button id="stopListen">Stop</button></div>';
    try {
      var rec = new SR(); recognition = rec;
      rec.lang = "nl-BE"; rec.interimResults = true; rec.continuous = false;
      rec.onresult = function (ev) {
        var txt = "", final = false;
        for (var i = 0; i < ev.results.length; i++) { txt += ev.results[i][0].transcript; if (ev.results[i].isFinal) final = true; }
        var lt = document.getElementById("listenText"); if (lt) lt.textContent = "Ik hoor: " + txt;
        if (final && txt.trim()) { recognition = null; addRequest(txt.trim(), "spraak"); state.chatMode = "none"; render(); }
      };
      rec.onerror = function (ev) {
        var lt = document.getElementById("listenText");
        var why = { "not-allowed": "Ik mag de microfoon niet gebruiken.", "service-not-allowed": "Inspreken is niet beschikbaar.", "no-speech": "Ik heb niets gehoord.", "audio-capture": "Ik vind geen microfoon.", "network": "Inspreken lukt niet zonder internet." }[ev.error] || "Ik kon je niet verstaan.";
        if (lt) lt.textContent = why + " Typ je bericht of kies een voorbeeld.";
        var card = box.querySelector(".listen-card"); if (card) card.classList.add("stopped");
      };
      rec.start();
    } catch (err) {
      box.innerHTML = '<div class="listen-card stopped"><span class="mic-pulse" aria-hidden="true">' + SVG.mic + '</span><span class="lt">Inspreken lukt nu niet. Typ je bericht of kies een voorbeeld.</span></div>';
    }
    var st = document.getElementById("stopListen"); if (st) st.onclick = function () { stopRecognition(); state.chatMode = "none"; render(); };
  }

  // ---------- NOODKNOP ----------
  var overlay = null, cdTimer = null;
  function closeOverlay() { if (cdTimer) { clearInterval(cdTimer); cdTimer = null; } if (overlay) { overlay.remove(); overlay = null; } document.body.classList.remove("overlay-open"); }
  function openOverlay(html, id) {
    closeOverlay();
    overlay = document.createElement("div");
    overlay.className = "overlay-screen"; overlay.id = id;
    overlay.setAttribute("role", "dialog"); overlay.setAttribute("aria-modal", "true");
    overlay.innerHTML = '<div class="overlay-inner">' + html + '</div>';
    document.body.appendChild(overlay);
    document.body.classList.add("overlay-open");
    return overlay;
  }
  var DISCLAIMER = '<p class="disclaimer"><span class="d-ico">' + SVG.alert + '</span> <strong>Demo:</strong> deze app is <strong>geen erkend personenalarm</strong>. Er wordt niemand echt verwittigd of gebeld.</p>';

  function bindEmergency(btn) {
    var timer = null, held = false;
    function start() {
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
    btn.addEventListener("keydown", function (e) { if ((e.key === "Enter" || e.key === " ") && !e.repeat) { e.preventDefault(); showConfirm(); } });
  }

  function showConfirm() {
    var o = openOverlay('<div class="sos-ring" aria-hidden="true">' + SVG.bell + '</div><h1>Heb je hulp nodig?</h1>' +
      '<p>Na 10 seconden kan je <strong>112</strong> bellen of je laten verbinden met een alarmcentrale.</p>' +
      '<button class="confirm-big" id="sosYes">Ja, ik heb hulp nodig</button>' +
      '<button class="big-cancel" id="sosNo">Nee, annuleren</button>' + DISCLAIMER, "sosConfirm");
    o.querySelector("#sosYes").onclick = startCountdown;
    o.querySelector("#sosNo").onclick = closeOverlay;
  }

  function startCountdown() {
    var n = 10, C = 2 * Math.PI * 94;
    var o = openOverlay('<h1>Noodoproep over…</h1>' +
      '<div class="countwrap"><svg viewBox="0 0 210 210" aria-hidden="true"><circle class="track" cx="105" cy="105" r="94"/><circle class="bar" id="cdBar" cx="105" cy="105" r="94" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="0"/></svg>' +
      '<div class="num" id="cdNum" aria-live="assertive">10</div></div>' +
      '<p class="countlabel">seconden. Druk op annuleren als het niet nodig is.</p>' +
      '<button class="big-cancel" id="cdCancel">' + SVG.hand + ' Annuleren</button>' + DISCLAIMER, "sosCountdown");
    o.querySelector("#cdCancel").onclick = function () { closeOverlay(); toast("Noodoproep geannuleerd."); };
    cdTimer = setInterval(function () {
      n--;
      var el = document.getElementById("cdNum"); if (el) el.textContent = String(n);
      var bar = document.getElementById("cdBar"); if (bar) bar.style.strokeDashoffset = (C * (1 - n / 10)).toFixed(1);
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
    var o = openOverlay('<div class="sos-ring" aria-hidden="true">' + SVG.bell + '</div><h1 style="color:#c4161c">Noodoproep</h1><p>Kies wat je nodig hebt:</p>' +
      '<a class="big-112" id="call112" href="tel:112"><span class="row">' + SVG.phone + ' Bel 112</span><small>voor dringende medische hulp, brandweer of politie</small></a>' +
      '<button class="alarmbtn" id="alarmBtn"><span style="display:inline-flex;align-items:center;gap:8px">' + SVG.hospital + ' Verbind met alarmcentrale</span><small>voorbeeld van een erkende alarmcentrale-partner (gesimuleerd)</small></button>' +
      '<div id="alarmResult"></div>' +
      '<div class="notified"><strong>' + SVG.mail + ' Gesimuleerde melding verstuurd naar:</strong><ul>' +
        '<li><span class="avatar" style="background:#fbe1d3;color:#9a3f20" aria-hidden="true">J</span><span>Je familie: <strong>Jan</strong> (zoon)</span></li>' +
        '<li><span class="avatar" style="background:#e4f4e8;color:#1f7a3a" aria-hidden="true">L</span><span>Je vaste contactpersoon: <strong>buurvrouw Lea</strong></span></li></ul>' +
        '<span class="simnote">Gesimuleerd – er is niets echt verstuurd</span></div>' +
      DISCLAIMER +
      '<button class="big-btn ghost" id="alertClose" style="min-height:60px">Terug naar start</button>', "sosAlert");
    o.querySelector("#alarmBtn").onclick = function () {
      if (a) { a.alarmCentre = true; save(); }
      o.querySelector("#alarmResult").innerHTML = '<div class="ok">' + SVG.checkc + ' <strong>Gesimuleerd:</strong> je wordt verbonden met de alarmcentrale (voorbeeld). In de demo belt er niemand echt.</div>';
    };
    o.querySelector("#alertClose").onclick = function () { closeOverlay(); state.screen = "home"; render(); };
  }

  // ---------- FAMILIE ----------
  function renderFamily() {
    var reqs = mariaRequests();
    var visits = state.visits.filter(function (v) { return v.senior === "Maria"; });
    var joined = state.meetups.filter(function (m) { return m.joined; });
    var openAlerts = state.alerts.filter(function (a) { return a.status !== "ok"; });
    var openReqs = reqs.filter(function (r) { return r.status !== "klaar"; });
    var doneCount = reqs.filter(function (r) { return r.status === "klaar"; }).length;

    // tijdlijn: bezoeken + samenkomsten + nieuw ingeplande vragen
    var tl = visits.map(function (v) { return { label: v.label, title: v.title, sub: v.who, cat: v.cat }; })
      .concat(joined.map(function (m) { return { label: m.label, title: "Samenkomst: " + m.title, sub: "Vervoer geregeld", icon: "car", cat: "samenkomst" }; }))
      .concat(reqs.filter(function (r) { return r.status === "ingepland" && r.source !== "samenkomst" && r.id > 9; }).map(function (r) { var h = helper(r.helper); return { label: r.visitLabel || r.when || "Nog af te spreken", title: CAT_LABEL[r.cat], sub: h ? h.name + " (" + h.role + ")" : "", cat: r.cat }; }));
    var dayOrder = ["maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag", "zondag"];
    var todayIdx = (new Date().getDay() + 6) % 7;
    function tlKey(x) { var d = dayOrder.indexOf(String(x.label).split(" ")[0]); if (d < 0) return 99; var k = (d - todayIdx + 7) % 7; var t = (String(x.label).match(/(\d{2}):(\d{2})/) || [0, 0, 0]); return k * 10000 + (+t[1]) * 60 + (+t[2]); }
    tl.sort(function (a, b) { return tlKey(a) - tlKey(b); });
    var next = tl[0];

    var bars = [
      { lbl: "Poetshulp", n: 4, max: 6 }, { lbl: "IT-hulp", n: 2, max: 6 }, { lbl: "Kapper aan huis", n: 1, max: 6 }, { lbl: "Vervoer", n: 1 + joined.filter(function (m) { return m.id !== "m3"; }).length, max: 6 }
    ];

    app.innerHTML = '<div class="fam' + (state.famTab === "uitgaven" ? " uitgaven" : "") + '" id="familyView">' +
      '<div class="page-head"><div><h1>Familie</h1><p>Ingelogd als <strong>Jan</strong> (zoon) · <span class="simnote">Fictieve voorbeeldgegevens</span></p></div></div>' +
      '<section class="status-card" aria-label="Status van mama">' +
        '<span class="avatar" aria-hidden="true">M</span>' +
        '<div><div class="sc-name">Mama (Maria) ' + (openAlerts.length ? '<span class="sc-ok alert">Noodmelding open</span>' : '<span class="sc-ok">Alles rustig</span>') + '</div>' +
        '<div class="sc-sub">Borgerhout · ' + openReqs.length + ' openstaande vraag' + (openReqs.length === 1 ? "" : "en") + ' · ' + joined.length + ' samenkomst' + (joined.length === 1 ? "" : "en") + ' gepland</div></div>' +
        (next ? '<div class="sc-next"><div class="lbl">Volgende afspraak</div><div class="val">' + esc(next.label) + '</div><div class="who">' + esc(next.title) + ' · ' + esc(next.sub) + '</div></div>' : '') +
      '</section>' +
      '<div class="f-grid"><div class="f-col">' +
        '<section class="f-card" aria-labelledby="fa"><h2 id="fa"><span class="h-ico red">' + SVG.alert + '</span> Noodmeldingen' + (state.alerts.length ? '<span class="cnt">' + state.alerts.length + '</span>' : '') + '</h2>' +
          (state.alerts.length ? state.alerts.slice().reverse().map(function (a) {
            return '<div class="alert" data-alert="' + a.id + '"><strong>Noodknop ingedrukt door ' + esc(a.who) + '</strong> · ' + esc(fmtTime(a.ts)) + '<br>' +
              'Gesimuleerde melding naar: ' + a.notified.map(esc).join(" en ") + '.' + (a.alarmCentre ? '<br>Maria koos: verbinden met de alarmcentrale (gesimuleerd).' : '') +
              '<br>Status: ' + (a.status === "ok" ? SVG.checkc + " Afgehandeld – alles in orde" : SVG.clock + " Open – bel mama even na") +
              (a.status !== "ok" ? '<div style="margin-top:8px"><button class="dbtn small" data-resolve="' + a.id + '">Markeer als afgehandeld</button></div>' : '') + '</div>';
          }).join("") : '<div class="ok" style="font-size:15px">Geen noodmeldingen. Alles rustig.</div>') +
          '<p style="font-size:13px;color:var(--muted);margin:10px 0 0">De noodknop is een demo en geen erkend personenalarm. Noodmeldingen gaan naar de familie en een vaste contactpersoon, niet naar het team.</p>' +
        '</section>' +
        '<section class="f-card"><h2><span class="h-ico">' + SVG.calendar + '</span> Deze week<span class="cnt">' + tl.length + '</span></h2><ol class="timeline">' +
          tl.map(function (x) { return '<li><span class="tl-when">' + esc(x.label) + '</span><span class="tl-dot k-' + esc(x.cat) + '"><span></span></span><span><span class="tl-title">' + esc(x.title) + '</span><br><span class="tl-sub">' + esc(x.sub) + '</span></span></li>'; }).join("") +
        '</ol></section>' +
        '<section class="f-card"><h2><span class="h-ico">' + SVG.chat + '</span> Vragen van mama<span class="cnt">' + reqs.length + '</span></h2>' +
          reqs.map(function (r) { var h = helper(r.helper); return '<div class="req-row"><span class="ri c-' + esc(r.cat) + '" aria-hidden="true">' + CAT_ICON[r.cat] + '</span><span class="rt"><b>' + esc(r.text) + '</b><span>' + esc(CAT_LABEL[r.cat]) + (r.when ? " · " + esc(r.when) : "") + (h ? " · " + esc(h.name) : "") + '</span></span><span class="pill ' + r.status + '">' + STATUS_LABEL[r.status] + '</span></div>'; }).join("") +
        '</section>' +
      '</div><div class="f-col">' +
        '<section class="f-card"><h2><span class="h-ico">' + SVG.mail + '</span> Stuur mama een bericht</h2>' +
          '<form class="composer-d" id="famForm"><label for="famMsg" style="font-size:14px;color:var(--ink-2)">Verschijnt groot bij “Berichten van familie” op haar gsm.</label>' +
          '<textarea id="famMsg" placeholder="Bijvoorbeeld: Dag mama, zondag komen we langs!"></textarea>' +
          '<div><button class="dbtn" type="submit">Verstuur naar mama</button></div></form>' +
          '<ul class="sent-list">' + state.messages.slice().reverse().map(function (m) { return '<li><span class="m">' + esc(m.from) + ' · ' + esc(fmtTime(m.ts)) + '</span><br>' + esc(m.text) + '</li>'; }).join("") + '</ul>' +
        '</section>' +
        '<section class="f-card"><h2><span class="h-ico">' + SVG.chart + '</span> Maandverslag <span style="font-weight:600;color:var(--muted);font-size:13px">november (voorbeeld)</span></h2>' +
          '<div class="mini-stats"><div><b>' + (state.report.visitsDone + doneCount) + '</b>afgerond</div><div><b>' + state.report.activities + '</b>samenkomsten</div><div><b>' + state.alerts.length + '</b>noodmeldingen</div></div>' +
          '<div class="bars">' + bars.map(function (b) { return '<div class="bar-row"><span>' + b.lbl + '</span><b>' + b.n + '×</b><span class="track"><span class="fill" style="width:' + Math.min(100, Math.round(b.n / b.max * 100)) + '%"></span></span></div>'; }).join("") + '</div>' +
          '<p style="font-size:14px;color:var(--ink-2);margin:14px 0 0">Mama kreeg hulp bij haar gsm, de kapper en warme maaltijden, en ging naar de smartphonecursus en een koffienamiddag.</p>' +
          '<p style="font-size:12px;color:var(--muted);margin:6px 0 0">Voorbeeldverslag met deels vaste democijfers.</p>' +
        '</section>' +
      '</div></div></div>';

    document.querySelectorAll("[data-resolve]").forEach(function (b) {
      b.onclick = function () { var a = state.alerts.filter(function (x) { return String(x.id) === b.dataset.resolve; })[0]; if (a) a.status = "ok"; save(); render(); };
    });
    document.getElementById("famForm").onsubmit = function (e) {
      e.preventDefault();
      var v = document.getElementById("famMsg").value.trim(); if (!v) return;
      state.messages.push({ from: "Jan", text: v, ts: Date.now() });
      save(); render(); toast("Bericht verstuurd naar mama (demo).");
    };
  }

  // ---------- TEAM ----------
  var filters = { q: "", cat: "", hood: "", helper: "", status: "" };

  function dueLabel(r) { return r.visitLabel || r.when || ""; }

  function filteredRequests() {
    var q = filters.q.toLowerCase();
    return state.requests.filter(function (r) {
      if (filters.cat && r.cat !== filters.cat) return false;
      if (filters.hood && r.hood !== filters.hood) return false;
      if (filters.helper === "none" && r.helper) return false;
      if (filters.helper && filters.helper !== "none" && r.helper !== filters.helper) return false;
      if (filters.status && r.status !== filters.status) return false;
      if (q && (r.text + " " + r.senior + " " + r.hood + " " + CAT_LABEL[r.cat]).toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
  }

  function renderTeam() {
    var all = state.requests;
    var cnt = function (s) { return all.filter(function (r) { return r.status === s; }).length; };
    var list = filteredRequests();
    var today = todayLabel();
    var anyFilter = filters.q || filters.cat || filters.hood || filters.helper || filters.status;

    var agendaHelpers = ["t3", "t7", "t5", "t1"].map(helper);
    var agenda = {
      t3: [{ t: "09:30", s: "Maria · Borgerhout", d: "Poetshulp" }, { t: "13:30", s: "Rita · Berchem", d: "Poetshulp (voorbeeld)" }],
      t7: [{ t: "14:00", s: "Maria · Borgerhout", d: "Kapper aan huis" }],
      t5: [{ t: "10:00", s: "Albert · Zurenborg", d: "Vervoer naar ziekenhuis" }],
      t1: [{ t: "16:00", s: "Jozef · Deurne", d: "Televisie nakijken" }]
    };
    var plannedToday = Object.keys(agenda).reduce(function (n, k) { return n + agenda[k].length; }, 0);

    app.innerHTML = '<div class="team" id="teamView">' +
      '<aside class="side" aria-label="Navigatie team">' +
        '<div class="s-logo"><span class="logo-dot" aria-hidden="true"></span><span>Thuis Gerust<small>Team planning</small></span></div>' +
        '<div class="nav-lbl">Bord</div>' +
        '<button class="nav-item' + (!filters.status ? " active" : "") + '" data-status="">▦ Alle vragen <span class="n">' + all.length + '</span></button>' +
        ["nieuw", "ingepland", "klaar"].map(function (s) { return '<button class="nav-item' + (filters.status === s ? " active" : "") + '" data-status="' + s + '"><span class="cdot" style="background:' + ({ nieuw: "#f0b429", ingepland: "#6366f1", klaar: "#2e9d52" }[s]) + '"></span>' + STATUS_LABEL[s] + ' <span class="n">' + cnt(s) + '</span></button>'; }).join("") +
        '<div class="nav-lbl">Categorie</div>' +
        Object.keys(CAT_LABEL).map(function (c) { var n = all.filter(function (r) { return r.cat === c; }).length; return '<button class="nav-item' + (filters.cat === c ? " active" : "") + '" data-catnav="' + c + '"><span aria-hidden="true">' + CAT_ICON[c] + '</span>' + CAT_LABEL[c] + ' <span class="n">' + n + '</span></button>'; }).join("") +
        '<div class="nav-lbl">Helpers</div>' +
        TEAM.map(function (h) { return '<div class="side-helper">' + avatar(h) + '<span>' + esc(h.name) + '<small>' + esc(h.role) + '</small></span></div>'; }).join("") +
        '<div class="spacer"></div><div class="side-foot">Fictieve voorbeeldgegevens · demo</div>' +
      '</aside>' +
      '<div class="tmain">' +
        '<div class="topbar"><h1>Planningsbord</h1>' +
          '<label class="search">' + ICONS.search + '<input id="searchInput" type="search" placeholder="Zoek op naam, vraag of wijk…" value="' + esc(filters.q) + '" aria-label="Zoeken"></label>' +
          '<select class="flt' + (filters.cat ? " active" : "") + '" id="fCat" aria-label="Filter op categorie"><option value="">Alle categorieën</option>' + Object.keys(CAT_LABEL).map(function (c) { return '<option value="' + c + '"' + (filters.cat === c ? " selected" : "") + '>' + CAT_LABEL[c] + '</option>'; }).join("") + '</select>' +
          '<select class="flt' + (filters.hood ? " active" : "") + '" id="fHood" aria-label="Filter op wijk"><option value="">Alle wijken</option>' + HOODS.map(function (h) { return '<option' + (filters.hood === h ? " selected" : "") + '>' + h + '</option>'; }).join("") + '</select>' +
          '<select class="flt' + (filters.helper ? " active" : "") + '" id="fHelper" aria-label="Filter op helper"><option value="">Alle helpers</option><option value="none"' + (filters.helper === "none" ? " selected" : "") + '>Nog geen helper</option>' + TEAM.map(function (h) { return '<option value="' + h.id + '"' + (filters.helper === h.id ? " selected" : "") + '>' + esc(h.name) + '</option>'; }).join("") + '</select>' +
          (anyFilter ? '<button class="clearf" id="clearFilters">Filters wissen</button>' : '') +
        '</div>' +
        '<div class="tcontent">' +
          '<div class="stats">' +
            '<div class="stat"><span class="lbl"><span class="dot" style="background:#f0b429"></span>Open vragen</span><span class="val" id="statOpen">' + cnt("nieuw") + '</span><span class="hint">nog toe te wijzen · ' + cnt("ingepland") + ' ingepland</span></div>' +
            '<div class="stat"><span class="lbl"><span class="dot" style="background:#6366f1"></span>Gepland vandaag</span><span class="val">' + plannedToday + '</span><span class="hint">bezoeken op de route · voorbeeld</span></div>' +
            '<div class="stat"><span class="lbl"><span class="dot" style="background:#2e9d52"></span>Klaar deze week</span><span class="val">' + cnt("klaar") + '</span><span class="hint">afgehandelde vragen</span></div>' +
            '<div class="stat"><span class="lbl"><span class="dot" style="background:#8b909a"></span>Gem. reactietijd</span><span class="val">42 min</span><span class="hint">democijfer</span></div>' +
          '</div>' +
          '<div class="board-wrap"><div class="board">' +
            ["nieuw", "ingepland", "klaar"].filter(function (c) { return !filters.status || filters.status === c; }).map(function (c) {
              var cards = list.filter(function (r) { return r.status === c; }).sort(function (a, b) { return b.created - a.created; });
              return '<section class="kcol" data-col="' + c + '" aria-label="' + STATUS_LABEL[c] + '"><div class="kcol-head"><span class="kd" style="background:' + ({ nieuw: "#f0b429", ingepland: "#6366f1", klaar: "#2e9d52" }[c]) + '"></span>' + STATUS_LABEL[c] + ' <span class="n">' + cards.length + '</span></div>' +
                (cards.length ? cards.map(teamCard).join("") : '<div class="kempty">Sleep een kaart hierheen</div>') + '</section>';
            }).join("") +
          '</div>' +
          '<aside class="agenda"><h2>Vandaag</h2><p class="sub">Route per helper · voorbeeldplanning</p>' +
            agendaHelpers.map(function (h) {
              return '<div class="ag-helper"><div class="ag-h">' + avatar(h) + '<span>' + esc(h.name) + ' <small>· ' + esc(h.role) + '</small></span></div>' +
                agenda[h.id].map(function (s) { return '<div class="ag-stop"><time>' + s.t + '</time><span><b>' + esc(s.s) + '</b><br><span style="color:#6b7280">' + esc(s.d) + '</span></span></div>'; }).join("") + '</div>';
            }).join("") +
          '</aside></div>' +
        '</div>' +
      '</div></div>';

    bindTeam();
  }

  function teamCard(r) {
    var h = helper(r.helper);
    var sug = helper(suggestHelper(r.cat, r.hood));
    var opts = TEAM.slice().sort(function (a, b) {
      var fa = (a.cats.indexOf(r.cat) >= 0 ? 2 : 0) + (a.hoods.indexOf(r.hood) >= 0 ? 1 : 0);
      var fb = (b.cats.indexOf(r.cat) >= 0 ? 2 : 0) + (b.hoods.indexOf(r.hood) >= 0 ? 1 : 0);
      return fb - fa;
    }).map(function (t) {
      var fit = t.cats.indexOf(r.cat) >= 0, hood = t.hoods.indexOf(r.hood) >= 0;
      return '<option value="' + t.id + '"' + (r.helper === t.id ? " selected" : "") + '>' + esc(t.name) + '</option>';
    }).join("");
    var due = dueLabel(r);
    return '<article class="kcard" draggable="true" data-id="' + r.id + '">' +
      '<div class="kc-top"><span class="chip c-' + esc(r.cat) + '">' + CAT_ICON[r.cat] + ' ' + esc(CAT_LABEL[r.cat]) + '</span>' + (r.source === "samenkomst" ? '<span class="chip-src">samenkomst</span>' : '') +
        (due ? '<span class="kc-due">' + ICONS.cal + ' ' + esc(due) + '</span>' : '') + '</div>' +
      '<div class="kc-text">' + esc(r.text) + '</div>' +
      '<div class="kc-foot"><span class="kc-who"><b>' + esc(r.senior) + '</b><span>· ' + esc(r.hood) + '</span></span>' + avatar(h) + '</div>' +
      (!h && sug && r.status === "nieuw" ? '<div class="chip-src" style="margin-top:6px">' + SVG.spark + ' Voorstel: ' + esc(sug.name) + ' (' + esc(sug.role) + ')</div>' : '') +
      '<div class="kc-actions"><select data-assign="' + r.id + '" aria-label="Helper toewijzen"><option value="">— helper —</option>' + opts + '</select>' +
        (r.status !== "nieuw" ? '<button class="mv" data-move="' + r.id + '" data-to="' + (r.status === "klaar" ? "ingepland" : "nieuw") + '" aria-label="Terug naar ' + (r.status === "klaar" ? "Ingepland" : "Nieuw") + '">←</button>' : '') +
        (r.status === "nieuw" ? '<button class="mv next" data-move="' + r.id + '" data-to="ingepland">Inplannen →</button>' : '') +
        (r.status === "ingepland" ? '<button class="mv next" data-move="' + r.id + '" data-to="klaar">' + SVG.check + ' Klaar</button>' : '') +
      '</div></article>';
  }

  function findReq(id) { return state.requests.filter(function (x) { return String(x.id) === String(id); })[0]; }

  function setStatus(r, to, silent) {
    if (!r || r.status === to) return;
    r.status = to;
    if (to === "ingepland" && !r.helper) { r.helper = suggestHelper(r.cat, r.hood); }
    if (to === "ingepland" && r.helper && r.senior === "Maria") {
      var h = helper(r.helper);
      state.chat.push({ from: "bot", text: "Goed nieuws Maria! " + h.name + " (" + h.role + ") helpt je met: " + r.text, ts: Date.now() });
    }
    if (to === "klaar" && r.senior === "Maria") state.chat.push({ from: "bot", text: "Je vraag “" + r.text + "” is afgehandeld. Hopelijk is alles in orde!", ts: Date.now() });
    save();
    if (!silent) render();
  }

  function bindTeam() {
    var si = document.getElementById("searchInput");
    si.oninput = function () { filters.q = si.value; var pos = si.selectionStart; renderTeamKeepFocus(pos); };
    document.getElementById("fCat").onchange = function () { filters.cat = this.value; render(); };
    document.getElementById("fHood").onchange = function () { filters.hood = this.value; render(); };
    document.getElementById("fHelper").onchange = function () { filters.helper = this.value; render(); };
    var cf = document.getElementById("clearFilters"); if (cf) cf.onclick = function () { filters = { q: "", cat: "", hood: "", helper: "", status: "" }; render(); };
    document.querySelectorAll("[data-status]").forEach(function (b) { b.onclick = function () { filters.status = b.dataset.status; render(); }; });
    document.querySelectorAll("[data-catnav]").forEach(function (b) { b.onclick = function () { filters.cat = filters.cat === b.dataset.catnav ? "" : b.dataset.catnav; render(); }; });

    document.querySelectorAll("[data-assign]").forEach(function (sel) {
      sel.onchange = function () {
        var r = findReq(sel.dataset.assign); if (!r) return;
        r.helper = sel.value || null;
        if (r.helper && r.status === "nieuw") { r.status = "ingepland"; if (r.senior === "Maria") { var h = helper(r.helper); state.chat.push({ from: "bot", text: "Goed nieuws Maria! " + h.name + " (" + h.role + ") helpt je met: " + r.text, ts: Date.now() }); } }
        save(); render();
      };
      sel.onmousedown = function (e) { e.stopPropagation(); };
    });
    document.querySelectorAll("[data-move]").forEach(function (b) {
      b.onclick = function () { setStatus(findReq(b.dataset.move), b.dataset.to); };
    });

    // drag and drop
    var dragId = null;
    document.querySelectorAll(".kcard").forEach(function (card) {
      card.addEventListener("dragstart", function (e) {
        dragId = card.dataset.id; card.classList.add("dragging");
        try { e.dataTransfer.setData("text/plain", dragId); e.dataTransfer.effectAllowed = "move"; } catch (err) {}
      });
      card.addEventListener("dragend", function () { card.classList.remove("dragging"); document.querySelectorAll(".kcol.dragover").forEach(function (c) { c.classList.remove("dragover"); }); });
    });
    document.querySelectorAll(".kcol").forEach(function (col) {
      col.addEventListener("dragover", function (e) { e.preventDefault(); col.classList.add("dragover"); try { e.dataTransfer.dropEffect = "move"; } catch (err) {} });
      col.addEventListener("dragleave", function (e) { if (!col.contains(e.relatedTarget)) col.classList.remove("dragover"); });
      col.addEventListener("drop", function (e) {
        e.preventDefault(); col.classList.remove("dragover");
        var id = dragId; try { id = e.dataTransfer.getData("text/plain") || dragId; } catch (err) {}
        var r = findReq(id); dragId = null;
        if (r && r.status !== col.dataset.col && !col.dataset.v3) { setStatus(r, col.dataset.col); toast("Verplaatst naar " + STATUS_LABEL[col.dataset.col] + "."); }
      });
    });
  }
  function renderTeamKeepFocus(pos) {
    animGate();
    renderTeam();
    var si = document.getElementById("searchInput"); if (si) { si.focus(); try { si.setSelectionRange(pos, pos); } catch (e) {} }
  }

  // ---------- demo bar ----------
  document.querySelectorAll(".viewbtn").forEach(function (b) {
    b.onclick = function () {
      state.view = b.dataset.view;
      if (state.view === "senior") { state.screen = "home"; state.chatMode = "none"; }
      save(); render();
    };
  });
  document.getElementById("resetBtn").onclick = function () {
    var v = state.view;
    state = seed(); state.view = v; state.screen = "home";
    filters = { q: "", cat: "", hood: "", helper: "", status: "" };
    save(); render(); toast("Demo teruggezet naar het begin.");
  };


  // ================= v3: uitgaven, offertes, goedkeuringen, doorverwijzingen, uitbetalingen =================
  var DAY = 86400e3;
  var COOL_DAYS = 14;
  function eur(n) { return "€ " + Number(n || 0).toFixed(2).replace(".", ","); }
  function r2(n) { return Math.round(n * 100) / 100; }
  function dm(ts) { var d = new Date(ts); return d.getDate() + "/" + (d.getMonth() + 1); }
  var PRICE = { IT: 24, kapper: 32, vervoer: 12, maaltijd: 15, anders: 28, poetsen: null };
  var PARTNER = { IT: "IT-student (via Thuis Gerust)", kapper: "Kapper aan huis (zelfstandig)", vervoer: "Minder Mobielen Centrale", maaltijd: "Maaltijdpartner (voorbeeld)", anders: "Thuis Gerust" };
  CAT_LABEL.offerte = "Offerte"; CAT_LABEL.doorverwijzing = "Doorverwijzing";
  CAT_ICON.offerte = SVG.chart; CAT_ICON.doorverwijzing = SVG.home;
  STATUS_LABEL.offerte = "Offerte gevraagd"; STATUS_LABEL.wacht = "Wacht op goedkeuring familie"; STATUS_LABEL.doorverwezen = "Doorverwezen";
  var COLS = ["nieuw", "offerte", "wacht", "ingepland", "klaar"];
  var COL_COLOR = { nieuw: "#f0b429", offerte: "#0ea5e9", wacht: "#d97706", ingepland: "#6366f1", klaar: "#2e9d52" };

  function quotesFor(text, urgent) {
    if (urgent) return [
      { id: "a", partner: "Loodgieterij Janssens (voorbeeld)", work: 95, material: 28, vat: 6, valid: 30, note: "Lek dichten, koppeling vervangen. Binnen 24 u ter plaatse." },
      { id: "b", partner: "Sanitair Peeters (voorbeeld)", work: 120, material: 22, vat: 6, valid: 30, note: "Herstelling + controle van de andere leidingen." },
      { id: "c", partner: "Hersteldienst Van Loon (voorbeeld)", work: 85, material: 35, vat: 6, valid: 14, note: "Lek dichten, nieuwe kraan inbegrepen." }
    ];
    if (/traplift/.test(text.toLowerCase())) return [
      { id: "a", partner: "Traplift Comfort (voorbeeld)", work: 650, material: 3850, vat: 6, valid: 60, note: "Rechte traplift, plaatsing inbegrepen." },
      { id: "b", partner: "Mobiliteit Thuis (voorbeeld)", work: 720, material: 4100, vat: 6, valid: 45, note: "Traplift met draaistoel." }
    ];
    if (/tuin/.test(text.toLowerCase())) return [
      { id: "a", partner: "Tuinonderhoud Groen (voorbeeld)", work: 180, material: 20, vat: 21, valid: 30, note: "Snoeien, bladeren ruimen, haag." },
      { id: "b", partner: "Tuin & Co (voorbeeld)", work: 210, material: 15, vat: 21, valid: 30, note: "Volledig tuinonderhoud, afvoer inbegrepen." },
      { id: "c", partner: "Buurtklusjes (voorbeeld)", work: 150, material: 25, vat: 21, valid: 21, note: "Snoeien en opruimen." }
    ];
    return [
      { id: "a", partner: "Klusdienst Van Loon (voorbeeld)", work: 110, material: 48, vat: 6, valid: 30, note: "Twee stevige handgrepen, geplaatst en getest." },
      { id: "b", partner: "Badkamercomfort De Smet (voorbeeld)", work: 95, material: 62, vat: 6, valid: 30, note: "Twee handgrepen in inox, inclusief boren in tegels." },
      { id: "c", partner: "Sanitair Peeters (voorbeeld)", work: 130, material: 40, vat: 6, valid: 21, note: "Twee handgrepen, met controle van de vloer." }
    ];
  }
  function quoteTotals(q) { var sub = q.work + q.material; var vat = r2(sub * q.vat / 100); return { sub: sub, vat: vat, total: r2(sub + vat) }; }
  function approvedQuote(r) { return r.quotes && r.approvedQuote ? r.quotes.filter(function (q) { return q.id === r.approvedQuote; })[0] : null; }

  function seedBilling() {
    var now = Date.now();
    return {
      budget: 150, threshold: 40, monthPaid: false, paidAt: null,
      lines: [
        { id: "sub", day: 1, title: "Abonnement december", partner: "Thuis Gerust", amount: 79, invoicer: "Thuis Gerust", note: "abonnement" },
        { id: "l1", day: 3, title: "Poetshulp (2 beurten)", partner: "Fatima · poetshulp via dienstencheques", dc: true, invoicer: "Dienstencheques" },
        { id: "l2", day: 4, title: "Kapper aan huis", partner: "Nadia · zelfstandige kapper", amount: 32, invoicer: "Nadia", note: "tussenpersoon" },
        { id: "l3", day: 7, title: "IT-hulp aan huis (½ uur)", partner: "Yassin · IT-student", amount: 24, invoicer: "Thuis Gerust" },
        { id: "l4", day: 9, title: "Vervoer naar de dokter", partner: "Willy · Minder Mobielen Centrale", amount: 12, invoicer: "Thuis Gerust" },
        { id: "l5", day: 10, title: "Commissie op partnerdiensten", partner: "Thuis Gerust", amount: 3.2, invoicer: "Thuis Gerust", note: "commissie" },
        { id: "l6", day: 11, title: "Warme maaltijden (3×)", partner: "Maaltijdpartner (voorbeeld)", amount: 18, invoicer: "Thuis Gerust" }
      ]
    };
  }
  function seedV3Requests() {
    var now = Date.now();
    return [
      { id: 10, senior: "Maria", hood: "Borgerhout", text: "Ik wil een handgreep in de badkamer.", cat: "offerte", kind: "offerte", when: "", status: "offerte", helper: null, created: now - 3600e3 * 20, source: "spraak", quoteStage: "ontvangen", quotes: quotesFor("handgreep"), approvedQuote: null },
      { id: 11, senior: "Albert", hood: "Zurenborg", text: "De leiding onder de gootsteen lekt.", cat: "offerte", kind: "offerte", urgent: true, when: "", status: "offerte", helper: null, created: now - 3600e3 * 6, source: "telefoon", quoteStage: "ontvangen", quotes: quotesFor("lek", true), approvedQuote: null },
      { id: 12, senior: "Rita", hood: "Berchem", text: "Ik heb thuiszorg nodig voor het wassen.", cat: "doorverwijzing", kind: "doorverwijzing", when: "", status: "doorverwezen", helper: null, created: now - 3600e3 * 9, source: "telefoon", referral: "Dienst voor gezinszorg (voorbeeld)" },
      { id: 13, senior: "Jozef", hood: "Deurne", text: "Kan iemand nieuwe lampen in de gang plaatsen?", cat: "anders", kind: "vast", price: 55, when: "", status: "wacht", helper: null, created: now - 3600e3 * 2, source: "getypt", approved: false }
    ];
  }
  function ensureV3(s) {
    if (!s.billing) {
      s.billing = seedBilling();
      seedV3Requests().forEach(function (r) { if (!s.requests.some(function (x) { return x.id === r.id; })) s.requests.push(r); });
    }
    if (!s.famTab) s.famTab = "overzicht";
    if (!s.teamPage) s.teamPage = "bord";
    return s;
  }
  var seedBase = seed;
  seed = function () { return ensureV3(seedBase()); };
  state = ensureV3(state);
  state.famTab = state.famTab || "overzicht";
  save();

  var classifyBase = classify;
  classify = function (text) {
    var c = classifyBase(text);
    var t = " " + String(text).toLowerCase() + " ";
    c.kind = "vast"; c.urgent = false;
    if (/(thuiszorg|gezinszorg|zorg aan huis|thuisverpleging|verpleeg|verzorging|grote verbouwing|verbouwing)/.test(t)) { c.kind = "doorverwijzing"; c.cat = "doorverwijzing"; }
    else if (/(handgreep|traplift|tuinwerk|tuin |haag|lekkende|\blek\b|lekt|leiding|herstelling|reparatie|dakgoot|klussen)/.test(t)) {
      c.kind = "offerte"; c.cat = "offerte";
      c.urgent = /(lek|lekt|lekkende|dringend|spoed|geen water|overstrom)/.test(t);
    }
    return c;
  };

  var addRequestBase = addRequest;
  addRequest = function (text, source) {
    var r = addRequestBase(text, source);
    var c = classify(text);
    r.kind = c.kind;
    var last = state.chat[state.chat.length - 1];
    if (c.kind === "doorverwijzing") {
      r.cat = "doorverwijzing"; r.status = "doorverwezen";
      r.referral = /(verbouwing)/.test(text.toLowerCase()) ? "Verbouwadviseur (externe organisatie, voorbeeld)" : "Dienst voor gezinszorg (externe organisatie, voorbeeld)";
      if (last && last.from === "bot") { last.text = "Begrepen Maria! Hiervoor verwijzen we je door naar " + r.referral + ". Zij nemen contact met je op. Je familie ziet dit ook."; last.cat = null; }
    } else if (c.kind === "offerte") {
      r.cat = "offerte"; r.status = "offerte"; r.urgent = c.urgent; r.quoteStage = "ontvangen"; r.quotes = quotesFor(text, c.urgent); r.approvedQuote = null;
      if (last && last.from === "bot") { last.text = "Begrepen Maria! Voor dit werk vragen we eerst een offerte aan bij enkele partners. Je familie bekijkt de offertes en kiest. Jij hoeft niets te doen."; last.cat = null; }
    } else {
      r.price = PRICE[r.cat];
      if (r.price != null && r.price > state.billing.threshold) {
        r.status = "wacht"; r.approved = false;
        if (last && last.from === "bot") last.text += " Je familie keurt dit eerst even goed.";
      }
    }
    save();
    return r;
  };

  function coolingEnd(r) { return r.approvedAt ? r.approvedAt + COOL_DAYS * DAY : null; }
  function coolingDone(r) { return !!(r.coolingSkipped || r.startNow || (r.approvedAt && Date.now() >= coolingEnd(r))); }
  function planBlock(r, to) {
    if (to !== "ingepland" && to !== "klaar") return null;
    if (r.status === "doorverwezen") return "Deze vraag is doorverwezen naar een externe organisatie. Wij plannen die niet in.";
    if (r.kind === "offerte") {
      if (!r.approvedQuote) return "Nog niet in te plannen: de familie moet eerst een offerte goedkeuren.";
      if (!coolingDone(r)) return "Nog niet in te plannen: de bedenktijd van 14 dagen loopt nog tot " + dm(coolingEnd(r)) + ". (Bij een dringende herstelling kan de familie “Nu starten” kiezen.)";
    }
    if ((r.status === "wacht" && !r.approved) || r.onHold) return "Nog niet in te plannen: deze dienst kost meer dan " + eur(state.billing.threshold) + " en wacht op goedkeuring van de familie.";
    return null;
  }
  var setStatusBase = setStatus;
  setStatus = function (r, to, silent) {
    if (!r) return;
    var block = planBlock(r, to);
    if (block) { toast(block); return; }
    if (to === "wacht" && r.kind === "offerte") { toast("Offertes blijven in “Offerte gevraagd” tot de familie kiest."); return; }
    setStatusBase(r, to, silent);
    if (to === "klaar") onDone(r);
  };
  function onDone(r) {
    var b = state.billing;
    if (r.kind === "offerte") {
      var q = approvedQuote(r);
      if (q && r.invoiceAmount == null) { r.invoiceAmount = quoteTotals(q).total; }
      if (q && !b.lines.some(function (l) { return l.reqId === r.id; })) {
        b.lines.push({ id: "r" + r.id, reqId: r.id, day: new Date().getDate(), title: r.text, partner: q.partner, amount: r.invoiceAmount, invoicer: q.partner, note: "tussenpersoon" });
      }
    } else if (r.cat !== "poetsen" && r.price != null && !b.lines.some(function (l) { return l.reqId === r.id; })) {
      var h = helper(r.helper);
      var self = r.cat === "kapper";
      b.lines.push({ id: "r" + r.id, reqId: r.id, day: new Date().getDate(), title: CAT_LABEL[r.cat] + ": " + r.text, partner: h ? h.name + " · " + h.role : PARTNER[r.cat], amount: r.price, invoicer: self && h ? h.name : "Thuis Gerust", note: self ? "tussenpersoon" : "" });
    }
    save();
  }

  function spent() { return r2(state.billing.lines.reduce(function (s, l) { return s + (l.dc ? 0 : l.amount || 0); }, 0)); }

  // ---------- Familie ----------
  function pendingApprovals() { return state.requests.filter(function (r) { return r.status === "wacht" && !r.approved && !r.onHold; }); }
  function quoteReqs() { return state.requests.filter(function (r) { return r.kind === "offerte"; }); }
  function referrals() { return state.requests.filter(function (r) { return r.status === "doorverwezen"; }); }

  function approvalsHtml() {
    var p = pendingApprovals();
    var qa = quoteReqs().filter(function (r) { return !r.approvedQuote; });
    if (!p.length && !qa.length) return "";
    return '<section class="f-card pending" id="pendingApprovals"><h2><span class="h-ico red">' + SVG.alert + '</span> Wacht op jouw goedkeuring<span class="cnt">' + (p.length + qa.length) + '</span></h2>' +
      p.map(function (r) {
        return '<div class="appr" data-appr="' + r.id + '"><div><b>' + esc(r.senior) + '</b> · ' + esc(r.text) + '<br><span class="muted">' + esc(CAT_LABEL[r.cat]) + ' · ' + eur(r.price) + ' · boven de grens van ' + eur(state.billing.threshold) + '</span></div>' +
          '<div class="appr-btns"><button class="dbtn small" data-approve="' + r.id + '">Goedkeuren</button><button class="dbtn small ghost" data-decline="' + r.id + '">Niet nu</button></div></div>';
      }).join("") +
      qa.map(function (r) { return '<div class="appr"><div><b>' + esc(r.senior) + '</b> · ' + esc(r.text) + '<br><span class="muted">Offerte nodig · ' + r.quotes.length + ' offertes ontvangen' + (r.urgent ? ' · dringende herstelling' : '') + '</span></div><div class="appr-btns"><button class="dbtn small" data-gotoquotes="1">Bekijk offertes</button></div></div>'; }).join("") +
      '<p class="fine">Alleen de familie keurt goed. Mama kan zelf niets goedkeuren of bestellen.</p></section>';
  }

  function quoteCardHtml(r) {
    var q = approvedQuote(r);
    var head = '<div class="q-head"><div><b>' + esc(r.senior) + '</b> · ' + esc(r.text) + (r.urgent ? ' <span class="tag urgent">dringende herstelling</span>' : '') + '</div><span class="pill ' + (r.status === "offerte" ? "offerte" : r.status) + '">' + esc(quoteStatusText(r)) + '</span></div>';
    var body = "";
    if (!r.approvedQuote) {
      body = '<div class="q-grid">' + r.quotes.map(function (x) {
        var t = quoteTotals(x);
        return '<div class="q-offer" data-quote="' + r.id + '-' + x.id + '"><div class="q-partner">' + esc(x.partner) + '</div><div class="q-note">' + esc(x.note) + '</div>' +
          '<dl><div><dt>Werk</dt><dd>' + eur(x.work) + '</dd></div><div><dt>Materiaal</dt><dd>' + eur(x.material) + '</dd></div><div><dt>Btw ' + x.vat + '%</dt><dd>' + eur(t.vat) + '</dd></div><div class="tot"><dt>Totaal</dt><dd>' + eur(t.total) + '</dd></div></dl>' +
          '<div class="q-valid">Geldig ' + x.valid + ' dagen</div>' +
          '<button class="dbtn small" data-pick="' + r.id + '" data-q="' + x.id + '">Kies deze offerte</button></div>';
      }).join("") + '</div><p class="fine">Offertes van fictieve partners. Alleen de familie kan een offerte goedkeuren.</p>';
    } else {
      var t2 = quoteTotals(q);
      body = '<div class="q-chosen">' + SVG.checkc + ' Gekozen: <b>' + esc(q.partner) + '</b> · ' + eur(t2.total) + ' (incl. btw)<br><span class="muted">Goedgekeurd door Jan (familie) op ' + esc(fmtTime(r.approvedAt)) + '</span></div>';
      if (r.startNow) body += '<div class="q-note-box">' + SVG.clock + ' <b>Nu starten</b> gekozen door de familie op ' + esc(fmtTime(r.startNowAt)) + ': het werk start binnen de bedenktijd. <span class="simnote">demo, juridisch na te kijken</span></div>';
      if (r.status === "offerte") {
        if (!coolingDone(r)) {
          body += '<div class="cool"><b>Bedenktijd van 14 dagen</b> · loopt tot ' + dm(coolingEnd(r)) + '<div class="cool-bar"><span style="width:' + Math.min(100, Math.round((Date.now() - r.approvedAt) / (COOL_DAYS * DAY) * 100)) + '%"></span></div>' +
            '<div class="appr-btns"><button class="dbtn small ghost" data-skipcool="' + r.id + '">Sla bedenktijd over (demo)</button>' +
            (r.urgent ? '<button class="dbtn small" data-startnow="' + r.id + '">Nu starten</button>' : '') + '</div>' +
            (r.urgent && r.confirmStart ? '<div class="confirm-start"><p>Bevestig je dat het werk al binnen de bedenktijd van 14 dagen mag starten? <span class="simnote">demo, juridisch na te kijken</span></p><div class="appr-btns"><button class="dbtn small" data-startnowyes="' + r.id + '">Ja, nu starten</button><button class="dbtn small ghost" data-startnowno="' + r.id + '">Annuleren</button></div></div>' : '') +
            '</div>';
        } else {
          body += '<div class="q-note-box ok">' + SVG.checkc + ' ' + (r.coolingSkipped ? 'Bedenktijd overgeslagen (demo).' : r.startNow ? 'Start binnen de bedenktijd bevestigd.' : 'Bedenktijd voorbij.') + ' Het team kan het werk nu inplannen.</div>';
        }
      }
      if (r.status === "ingepland" || r.status === "klaar") {
        body += '<div class="q-note-box ok">' + SVG.checkc + ' ' + (r.status === "klaar" ? "Werk uitgevoerd." : "Ingepland door het team.") + (r.startNow ? ' <b>Nu starten</b> gekozen op ' + esc(fmtTime(r.startNowAt)) + ' <span class="simnote">demo, juridisch na te kijken</span>' : '') + '</div>';
        body += r.depositPaid ? '<div class="muted">Voorschot van ' + eur(r2(t2.total * 0.3)) + ' betaald via Mollie (demo) op ' + esc(fmtTime(r.depositAt)) + '. Er is niets echt betaald.</div>' : '<button class="dbtn small ghost" data-deposit="' + r.id + '">Voorschot (30%) betalen via Mollie (demo)</button>';
      }
      if (r.status === "klaar") {
        var higher = r.invoiceAmount > t2.total + 0.001;
        body += '<div class="inv-check ' + (higher ? "warn" : "") + '">Factuur: ' + eur(r.invoiceAmount) + ' · offerte: ' + eur(t2.total) + (higher ? ' — <b>Let op: de factuur is hoger dan de offerte.</b>' : ' — factuur komt overeen met de offerte.') + '</div>' +
          (!higher ? '<button class="dbtn small ghost" data-higher="' + r.id + '">Simuleer hogere factuur (demo)</button>' : '');
      }
    }
    return '<div class="q-card" data-qreq="' + r.id + '">' + head + body + '</div>';
  }
  function quoteStatusText(r) {
    if (r.status !== "offerte") return STATUS_LABEL[r.status];
    if (!r.approvedQuote) return "Offerte gevraagd · " + r.quotes.length + " ontvangen";
    return coolingDone(r) ? "Goedgekeurd · klaar om in te plannen" : "Goedgekeurd · bedenktijd";
  }

  function uitgavenHtml() {
    var b = state.billing;
    var s = spent();
    var pct = Math.min(100, Math.round(s / b.budget * 100));
    var level = s > b.budget ? "over" : pct >= 80 ? "near" : "";
    var total = s;
    return '<section class="f-card budget ' + level + '" id="uitgaven"><div class="b-top"><div><div class="lbl">Uitgaven deze maand · december (voorbeeld)</div><div class="b-amt"><b id="spentAmt">' + eur(s) + '</b> <span>van ' + eur(b.budget) + ' budget</span></div></div>' +
      '<form class="b-edit" id="budgetForm"><label for="budgetInput">Maandbudget</label><span class="eur-in">€ <input id="budgetInput" type="number" min="1" step="1" value="' + b.budget + '"></span><button class="dbtn small" type="submit">Opslaan</button></form></div>' +
      '<div class="b-bar" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100"><span style="width:' + pct + '%"></span></div>' +
      '<div class="b-msg">' + (s > b.budget ? SVG.alert + ' Budget overschreden met ' + eur(s - b.budget) + '.' : pct >= 80 ? SVG.alert + ' Let op: ' + pct + '% van het maandbudget is gebruikt. Nog ' + eur(b.budget - s) + ' over.' : pct + '% van het maandbudget gebruikt.') + '</div></section>' +

      '<div class="f-grid"><div class="f-col"><section class="f-card"><h2><span class="h-ico">' + SVG.chart + '</span> Per dienst</h2><table class="tbl"><thead><tr><th>Datum</th><th>Dienst · partner</th><th class="r">Prijs</th></tr></thead><tbody>' +
      b.lines.map(function (l) { return '<tr><td>' + l.day + '/12</td><td><b>' + esc(l.title) + '</b><br><span class="muted">' + esc(l.partner) + '</span></td><td class="r">' + (l.dc ? '<span class="dc">betaald via dienstencheques</span>' : eur(l.amount)) + '</td></tr>'; }).join("") +
      '</tbody><tfoot><tr><td></td><td><b>Totaal via Thuis Gerust</b></td><td class="r"><b>' + eur(total) + '</b></td></tr></tfoot></table><p class="fine">Poetshulp met dienstencheques betaalt de familie rechtstreeks met dienstencheques. Dat loopt niet via ons.</p></section></div>' +

      '<div class="f-col"><section class="f-card"><h2><span class="h-ico">' + SVG.mail + '</span> Facturen</h2><ul class="inv-list">' +
      b.lines.filter(function (l) { return !l.dc; }).map(function (l, i) {
        var who = l.invoicer === "Thuis Gerust" ? '<span class="inv-by tg">Thuis Gerust</span>' : '<span class="inv-by pt">' + esc(l.invoicer) + '</span> <span class="muted">via Thuis Gerust als tussenpersoon</span>';
        return '<li><div><b>F-2026-12' + String(i + 1).padStart(2, "0") + '</b> · ' + esc(l.title) + '<br><span class="muted">Gefactureerd door:</span> ' + who + '</div><div class="inv-r"><b>' + eur(l.amount) + '</b><button class="dbtn small ghost" data-dl="' + esc(l.id) + '">Download</button></div></li>';
      }).join("") + '</ul><p class="fine">Simulatie: er wordt geen echte factuur gedownload.</p></section>' +

      '<section class="f-card"><h2>Maandelijkse betaling</h2><p class="muted" style="margin:0 0 10px">Eén betaling per maand van <b>' + eur(total) + '</b> via <b>Mollie (demo)</b>. De betaling wordt automatisch verdeeld over de partners.</p>' +
      (b.monthPaid ? '<div class="ok" style="font-size:15px">' + SVG.checkc + ' Gesimuleerd: betaling ontvangen op ' + esc(fmtTime(b.paidAt)) + ' en verdeeld over de partners. Er is niets echt betaald.</div>' : '<button class="dbtn" id="payMonth">Betaal ' + eur(total) + ' via Mollie (demo)</button>') +
      '<p class="fine">Demo: er wordt nooit echt iets aangerekend.</p></section>' +

      '<section class="f-card"><h2>Goedkeuringsgrens</h2><p class="muted" style="margin:0 0 10px">Diensten boven deze grens worden pas ingepland nadat de familie ze met één tik goedkeurt.</p>' +
      '<form class="b-edit" id="thrForm"><label for="thrInput">Grens</label><span class="eur-in">€ <input id="thrInput" type="number" min="0" step="1" value="' + b.threshold + '"></span><button class="dbtn small" type="submit">Opslaan</button></form></section>' +
      '</div></div>';
  }

  var renderFamilyBase = renderFamily;
  renderFamily = function () {
    renderFamilyBase();
    var fv = document.getElementById("familyView");
    if (!fv) return;
    var tabs = document.createElement("div");
    tabs.className = "fam-tabs";
    tabs.setAttribute("role", "tablist");
    tabs.innerHTML = '<button role="tab" data-famtab="overzicht" aria-selected="' + (state.famTab !== "uitgaven") + '">Overzicht</button><button role="tab" data-famtab="uitgaven" aria-selected="' + (state.famTab === "uitgaven") + '">Uitgaven</button>';
    var head = fv.querySelector(".page-head");
    head.parentNode.insertBefore(tabs, head.nextSibling);
    var extra = document.createElement("div");
    if (state.famTab === "uitgaven") {
      var grid = fv.querySelector(".f-grid"); if (grid) grid.remove();
      extra.innerHTML = approvalsHtml() + uitgavenHtml();
      fv.appendChild(extra);
    } else {
      var sc = fv.querySelector(".status-card");
      extra.innerHTML = approvalsHtml() + '<div id="quotes">' + (quoteReqs().length ? '<section class="f-card"><h2><span class="h-ico">' + SVG.chart + '</span> Offertes<span class="cnt">' + quoteReqs().length + '</span></h2>' + quoteReqs().map(quoteCardHtml).join("") + '</section>' : '') +
        (referrals().length ? '<section class="f-card"><h2><span class="h-ico">' + SVG.home + '</span> Doorverwijzingen<span class="cnt">' + referrals().length + '</span></h2>' + referrals().map(function (r) { return '<div class="req-row"><span class="ri c-doorverwijzing">' + SVG.home + '</span><span class="rt"><b>' + esc(r.senior) + ' · ' + esc(r.text) + '</b><span>Doorverwezen naar ' + esc(r.referral) + ' · zonder commissie, wij plannen niets in</span></span><span class="pill doorverwezen">doorverwezen</span></div>'; }).join("") + '</section>' : '') + '</div>';
      sc.parentNode.insertBefore(extra, sc);
    }
    bindFamilyV3();
  };

  function bindFamilyV3() {
    document.querySelectorAll("[data-famtab]").forEach(function (b) { b.onclick = function () { state.famTab = b.dataset.famtab; save(); render(); }; });
    document.querySelectorAll("[data-approve]").forEach(function (b) {
      b.onclick = function () { var r = findReq(b.dataset.approve); if (!r) return; r.approved = true; r.approvedAt = Date.now(); r.status = "nieuw"; save(); render(); toast("Goedgekeurd. Het team kan dit nu inplannen."); };
    });
    document.querySelectorAll("[data-decline]").forEach(function (b) {
      b.onclick = function () { var r = findReq(b.dataset.decline); if (!r) return; r.declined = true; r.onHold = true; save(); render(); toast("Op hold gezet (demo). Niet ingepland."); };
    });
    document.querySelectorAll("[data-gotoquotes]").forEach(function (b) { b.onclick = function () { state.famTab = "overzicht"; save(); render(); var q = document.getElementById("quotes"); if (q) q.scrollIntoView({ behavior: "smooth", block: "start" }); }; });
    document.querySelectorAll("[data-pick]").forEach(function (b) {
      b.onclick = function () {
        var r = findReq(b.dataset.pick); if (!r || r.approvedQuote) return;
        r.approvedQuote = b.dataset.q; r.approvedAt = Date.now(); r.approvedBy = "Jan (familie)"; r.quoteStage = "goedgekeurd";
        if (r.senior === "Maria") { var q = approvedQuote(r); state.chat.push({ from: "bot", text: "Je familie heeft een offerte gekozen van " + q.partner + " voor: " + r.text + ". We laten je weten wanneer het ingepland is.", ts: Date.now() }); }
        save(); render(); toast("Offerte goedgekeurd op " + fmtTime(r.approvedAt) + ".");
      };
    });
    document.querySelectorAll("[data-skipcool]").forEach(function (b) { b.onclick = function () { var r = findReq(b.dataset.skipcool); r.coolingSkipped = true; r.coolingSkippedAt = Date.now(); save(); render(); toast("Bedenktijd overgeslagen (demo)."); }; });
    document.querySelectorAll("[data-startnow]").forEach(function (b) { b.onclick = function () { var r = findReq(b.dataset.startnow); r.confirmStart = true; save(); render(); }; });
    document.querySelectorAll("[data-startnowno]").forEach(function (b) { b.onclick = function () { var r = findReq(b.dataset.startnowno); r.confirmStart = false; save(); render(); }; });
    document.querySelectorAll("[data-startnowyes]").forEach(function (b) {
      b.onclick = function () { var r = findReq(b.dataset.startnowyes); r.startNow = true; r.startNowAt = Date.now(); r.confirmStart = false; save(); render(); toast("Nu starten bevestigd (demo, juridisch na te kijken)."); };
    });
    document.querySelectorAll("[data-deposit]").forEach(function (b) { b.onclick = function () { var r = findReq(b.dataset.deposit); r.depositPaid = true; r.depositAt = Date.now(); save(); render(); toast("Voorschot gesimuleerd via Mollie (demo). Niets echt betaald."); }; });
    document.querySelectorAll("[data-higher]").forEach(function (b) { b.onclick = function () {
      var r = findReq(b.dataset.higher); var q = approvedQuote(r); r.invoiceAmount = r2(quoteTotals(q).total + 35);
      state.billing.lines.forEach(function (l) { if (l.reqId === r.id) l.amount = r.invoiceAmount; });
      save(); render();
    }; });
    document.querySelectorAll("[data-dl]").forEach(function (b) { b.onclick = function () { toast("Gesimuleerd: factuur " + b.dataset.dl + " gedownload (demo)."); }; });
    var bf = document.getElementById("budgetForm");
    if (bf) bf.onsubmit = function (e) { e.preventDefault(); var v = parseFloat(document.getElementById("budgetInput").value); if (v > 0) { state.billing.budget = v; save(); render(); toast("Maandbudget aangepast."); } };
    var tf = document.getElementById("thrForm");
    if (tf) tf.onsubmit = function (e) { e.preventDefault(); var v = parseFloat(document.getElementById("thrInput").value); if (v >= 0) { state.billing.threshold = v; save(); render(); toast("Goedkeuringsgrens aangepast."); } };
    var pm = document.getElementById("payMonth");
    if (pm) pm.onclick = function () { state.billing.monthPaid = true; state.billing.paidAt = Date.now(); save(); render(); toast("Betaling gesimuleerd via Mollie (demo)."); };
  }

  // ---------- Team ----------
  var teamCardBase = teamCard;
  teamCard = function (r) {
    var html = teamCardBase(r);
    var extra = "";
    if (r.status === "wacht") extra += '<div class="tag wait">' + eur(r.price) + ' · wacht op goedkeuring familie</div>';
    if (r.onHold) extra += '<div class="tag wait">Familie: niet nu</div>';
    if (r.kind === "offerte") {
      var q = approvedQuote(r);
      extra += '<div class="tag quote">Offerte' + (r.urgent ? ' · dringend' : '') + (q ? ' · gekozen ' + eur(quoteTotals(q).total) : ' · ' + r.quotes.length + ' ontvangen') + '</div>';
      if (q) extra += '<div class="tag quote">Goedgekeurd ' + esc(fmtTime(r.approvedAt)) + '</div>';
      if (r.startNow) extra += '<div class="tag urgent">Nu starten · ' + esc(fmtTime(r.startNowAt)) + ' · demo, juridisch na te kijken</div>';
      else if (q && r.status === "offerte") extra += '<div class="tag quote">' + (coolingDone(r) ? 'Bedenktijd voorbij' : 'Bedenktijd tot ' + dm(coolingEnd(r))) + '</div>';
      if (r.status === "offerte") {
        html = html.replace(/ data-to="ingepland"/g, ' data-to="ingepland"');
      }
    }
    if (extra) html = html.replace('<div class="kc-foot">', extra + '<div class="kc-foot">');
    if (r.status === "offerte" || r.status === "wacht") {
      html = html.replace(/<button class="mv" data-move[^>]*>←<\/button>/, '');
      html = html.replace(/<button class="mv next" data-move="(\d+)" data-to="ingepland">Inplannen →<\/button>/, '<button class="mv next" data-move="$1" data-to="ingepland">Inplannen →</button>');
      if (html.indexOf('data-to="ingepland"') < 0) html = html.replace('</select>', '</select><button class="mv next" data-move="' + r.id + '" data-to="ingepland">Inplannen →</button>');
    }
    return html;
  };

  function referralsHtml() {
    var refs = referrals();
    if (!refs.length) return "";
    return '<section class="referrals"><h2>Doorverwijzingen <span class="n">' + refs.length + '</span></h2><p class="sub">Doorverwezen naar een externe organisatie · zonder commissie, geen planning door ons</p>' +
      refs.map(function (r) { return '<div class="ref-row"><span><b>' + esc(r.senior) + '</b> · ' + esc(r.hood) + '<br><span class="muted">' + esc(r.text) + '</span><br><span class="muted">→ ' + esc(r.referral) + '</span></span><span class="pill doorverwezen">doorverwezen</span></div>'; }).join("") + '</section>';
  }

  function payoutsHtml() {
    var rows = [
      { p: "Nadia", role: "Kapper aan huis (zelfstandig)", amount: 32, comm: 3.2, status: "Uitbetaald" },
      { p: "Yassin", role: "IT-student", amount: 24, comm: 2.4, status: "Uitbetaald" },
      { p: "Willy", role: "Minder Mobielen Centrale", amount: 12, comm: 1.2, status: "In verwerking" },
      { p: "Maaltijdpartner (voorbeeld)", role: "Warme maaltijden", amount: 18, comm: 1.8, status: "In verwerking" },
      { p: "Fatima", role: "Poetshulp via dienstencheques", dc: true, status: "Via dienstencheques" }
    ];
    state.billing.lines.forEach(function (l) {
      if (l.reqId) { var rr = findReq(l.reqId); var q = rr && approvedQuote(rr); rows.push({ p: q ? q.partner : l.partner, role: "Uitgevoerde opdracht", amount: l.amount, comm: r2(l.amount * 0.1), status: "In verwerking" }); }
    });
    var totA = rows.reduce(function (s, x) { return s + (x.amount || 0); }, 0);
    var totC = rows.reduce(function (s, x) { return s + (x.comm || 0); }, 0);
    return '<div class="payouts" id="payouts"><div class="po-head"><h1>Uitbetalingen</h1><span class="simnote">demo · fictieve voorbeeldgegevens</span></div><p class="muted">Per partner deze maand (december). De familie betaalt één keer via Mollie (demo); het bedrag wordt automatisch verdeeld. Er wordt niets echt uitbetaald.</p>' +
      '<div class="stats"><div class="stat"><span class="lbl">Totaal partnerdiensten</span><span class="val">' + eur(totA) + '</span><span class="hint">demo</span></div><div class="stat"><span class="lbl">Commissie Thuis Gerust</span><span class="val">' + eur(totC) + '</span><span class="hint">10% · demo</span></div><div class="stat"><span class="lbl">Uit te betalen aan partners</span><span class="val">' + eur(totA - totC) + '</span><span class="hint">demo</span></div></div>' +
      '<table class="tbl po-tbl"><thead><tr><th>Partner</th><th class="r">Bedrag</th><th class="r">Commissie ingehouden</th><th class="r">Uitbetaling</th><th>Status</th></tr></thead><tbody>' +
      rows.map(function (x) { return '<tr><td><b>' + esc(x.p) + '</b><br><span class="muted">' + esc(x.role) + '</span></td>' + (x.dc ? '<td class="r" colspan="3"><span class="dc">betaald via dienstencheques</span></td>' : '<td class="r">' + eur(x.amount) + '</td><td class="r">' + eur(x.comm) + '</td><td class="r"><b>' + eur(x.amount - x.comm) + '</b></td>') + '<td><span class="po-st">' + esc(x.status) + '</span></td></tr>'; }).join("") +
      '</tbody></table></div>';
  }

  var renderTeamBase = renderTeam;
  renderTeam = function () {
    renderTeamBase();
    var tv = document.getElementById("teamView");
    if (!tv) return;
    // sidebar: statuses + uitbetalingen
    var nav = tv.querySelector(".side");
    var items = nav.querySelectorAll("[data-status]");
    var anchor = items[items.length - 1];
    var cnt = function (s) { return state.requests.filter(function (r) { return r.status === s; }).length; };
    var htmlNav = ["offerte", "wacht"].map(function (s) { return '<button class="nav-item' + (filters.status === s && state.teamPage !== "payouts" ? " active" : "") + '" data-status="' + s + '"><span class="cdot" style="background:' + COL_COLOR[s] + '"></span>' + STATUS_LABEL[s] + ' <span class="n">' + cnt(s) + '</span></button>'; }).join("");
    var ingeplandBtn = nav.querySelector('[data-status="ingepland"]');
    ingeplandBtn.insertAdjacentHTML("beforebegin", htmlNav);
    anchor = nav.querySelector('[data-status="klaar"]');
    anchor.insertAdjacentHTML("afterend", '<button class="nav-item" data-status="doorverwezen"><span class="cdot" style="background:#64748b"></span>Doorverwezen <span class="n">' + cnt("doorverwezen") + '</span></button><div class="nav-lbl">Beheer</div><button class="nav-item' + (state.teamPage === "payouts" ? " active" : "") + '" id="navPayouts">Uitbetalingen <span class="n">demo</span></button>');

    var board = tv.querySelector(".board");
    if (state.teamPage === "payouts") {
      var tc = tv.querySelector(".tcontent");
      tc.innerHTML = payoutsHtml();
      tv.querySelector(".topbar h1").textContent = "Uitbetalingen";
    } else {
      var list = filteredRequests();
      board.classList.add("cols5");
      var cols = COLS.filter(function (c) { return !filters.status || filters.status === c || (filters.status === "doorverwezen" && false); });
      board.innerHTML = cols.map(function (c) {
        var cards = list.filter(function (r) { return r.status === c; }).sort(function (a, b) { return b.created - a.created; });
        return '<section class="kcol" data-col="' + c + '" aria-label="' + STATUS_LABEL[c] + '"><div class="kcol-head"><span class="kd" style="background:' + COL_COLOR[c] + '"></span>' + STATUS_LABEL[c] + ' <span class="n">' + cards.length + '</span></div>' +
          (cards.length ? cards.map(teamCard).join("") : '<div class="kempty">Sleep een kaart hierheen</div>') + '</section>';
      }).join("");
      var wrap = tv.querySelector(".board-wrap");
      wrap.insertAdjacentHTML("afterend", referralsHtml());
      if (filters.status === "doorverwezen") { wrap.style.display = "none"; }
    }
    bindTeam();
    bindTeamV3();
  };

  function bindTeamV3() {
    document.querySelectorAll(".side [data-status]").forEach(function (b) { b.onclick = function () { filters.status = b.dataset.status; state.teamPage = "bord"; save(); render(); }; });
    var np = document.getElementById("navPayouts");
    if (np) np.onclick = function () { state.teamPage = "payouts"; save(); render(); };
    document.querySelectorAll("[data-assign]").forEach(function (sel) {
      sel.onchange = function () {
        var r = findReq(sel.dataset.assign); if (!r) return;
        r.helper = sel.value || null;
        if (r.helper && (r.status === "nieuw" || r.status === "offerte" || r.status === "wacht")) {
          var block = planBlock(r, "ingepland");
          if (block) { save(); render(); toast(block); return; }
          r.status = "ingepland";
          if (r.senior === "Maria") { var h = helper(r.helper); state.chat.push({ from: "bot", text: "Goed nieuws Maria! " + h.name + " (" + h.role + ") helpt je met: " + r.text, ts: Date.now() }); }
        }
        save(); render();
      };
      sel.onmousedown = function (e) { e.stopPropagation(); };
    });
    // drag and drop with checks
    var dragId = null;
    document.querySelectorAll(".kcard").forEach(function (card) {
      card.addEventListener("dragstart", function (e) { dragId = card.dataset.id; card.classList.add("dragging"); try { e.dataTransfer.setData("text/plain", dragId); e.dataTransfer.effectAllowed = "move"; } catch (err) {} });
      card.addEventListener("dragend", function () { card.classList.remove("dragging"); document.querySelectorAll(".kcol.dragover").forEach(function (c) { c.classList.remove("dragover"); }); });
    });
    document.querySelectorAll(".kcol").forEach(function (col) {
      col.dataset.v3 = "1";
      col.addEventListener("dragover", function (e) { e.preventDefault(); col.classList.add("dragover"); try { e.dataTransfer.dropEffect = "move"; } catch (err) {} });
      col.addEventListener("dragleave", function (e) { if (!col.contains(e.relatedTarget)) col.classList.remove("dragover"); });
      col.addEventListener("drop", function (e) {
        e.preventDefault(); e.stopImmediatePropagation(); col.classList.remove("dragover");
        var id = dragId; try { id = e.dataTransfer.getData("text/plain") || dragId; } catch (err) {}
        var r = findReq(id); dragId = null;
        if (!r || r.status === col.dataset.col) return;
        var before = r.status;
        setStatus(r, col.dataset.col);
        if (r.status !== before) toast("Verplaatst naar " + STATUS_LABEL[col.dataset.col] + ".");
      });
    });
  }

  window.ThuisGerust = { classify: classify, getState: function () { return state; } };

  render();
})();
