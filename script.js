/* =====================================================================
   CONFIG: every text, name, link and media path on the site lives here.
   (The WhatsApp preview text is the one exception: it must be in index.html.)
   ===================================================================== */
const CONFIG = {
  monogram: "A • A",
  invocations: [
    "॥ श्री. गणेशाय नमः ॥",
    "॥ हिंगुलांबिका माता प्रसन्न ॥",
    "॥ श्री. बिरबलनाथ महाराज प्रसन्न ॥"
  ],
  headerSalutation: "श्री./श्रीमती",
  blessingMessage: "कुलस्वामीनीच्या कृपेने आशिर्वादाच्या साक्षीने, श्री. गणेशाच्या आशिर्वादाने या नवदांपत्याचा सहजीवनाचा शुभारंभ होत आहे. त्यांच्या या वाटचालीस हवे आहेत आपले शुभ आशिर्वाद.. सर्वांनी यावेत हे आग्रहाचे आमंत्रण",
  bride: {
    label: "वधू",
    name: "चि.सौ.कां. अंजली (M.Com)",
    shortName: "अंजली",
    relation: "सौ. सुषमा व राजेश प्रल्हादराव खंडेतोड, रा. मंगरुळनाथ जि. वाशिम यांची तृतीय कन्या",
    grandparent: "स्व. इंदुबाई प्रल्हादराव खंडेतोड यांची नात"
  },
  groom: {
    label: "वर",
    name: "चि. अविनाश B.E",
    shortName: "अविनाश",
    relation: "सौ. वंदना व विष्णु तुकारामसा कंकाळ, रा. मालेगाव (जहांगीर) जि. वाशिम यांचे कनिष्ठ चिरंजीव",
    grandparent: "स्व. तुकारामसा नारायणसा कंकाळ यांचा नातु"
  },
  weddingDateISO: "2027-01-31T12:35:00+05:30",
  muhurtText: "पौष कृ. १० रविवार दिनांक ३१/०१/२०२७ रोजी दुपारी १२:३५ मि. या अभिजीत मुहूर्तावर शुभ-विवाह करण्याचे योजीले आहे.",
  venue: {
    title: "स्वस्तिक लॉन",
    address: "कारंजा रोड मंगरुळनाथ जि. वाशिम",
    note: "लग्नानंतर लगेच स्वरुची भोज",
    mapsUrl: "https://maps.app.goo.gl/9z6ZimqxQfmakPaQ6"
  },
  krupabhilashi: [
    "श्री. गजाननसा गोपाळसा खंडेतोड",
    "सौ. मंगलाताई गजाननसा खंडेतोड"
  ],
  vinitPairs: [
    ["श्री. शेखर प्रल्हादराव खंडेतोड", "सौ. माया शेखर खंडेतोड"],
    ["श्री. राजेश प्रल्हादराव खंडेतोड", "सौ. सुषमा राजेश खंडेतोड"],
    ["श्री. धनंजय प्रल्हादराव खंडेतोड", "सौ. पदमा धनंजय खंडेतोड"],
    ["श्री. ललीत शेखर खंडेतोड", "सौ. शिल्पा ललीत खंडेतोड"],
    ["श्री. अमित शेखर खंडेतोड", "सौ. मोनिका अमित खंडेतोड"],
    ["श्री. सुमित शेखर खंडेतोड", "सौ. मयुरी सुमित खंडेतोड"]
  ],
  kidsInvites: [
    { heading: "आमच्या ताईच्या लग्नाला यायचं हं", names: "चि. प्रज्वल, कु. अनुजा, जान्हवी" },
    { heading: "आमच्या मावशीच्या लग्नाला यायचं", names: "कु. मानसी, चि. राजवीर, स्वराज" },
    { heading: "आमच्या आत्याच्या लग्नाला यायचं हं", names: "चि. इंद्रजित, अधिराज, जयवर्धन, कु. जिजा" }
  ],
  swagatosuk: [
    "श्री. मयुर शंकरसा अंधारे, अंजनगाव सुर्जी",
    "श्री. वैभव मधुकरसा डिखोळे, खामगाव"
  ],

  designerCredit: {
    label: "Tushar • +91-9309984876",
    telUrl: "tel:+919309984876",
    whatsappUrl: "https://wa.me/919309984876?text=" + encodeURIComponent("नमस्कार Tushar, मला अशाच प्रकारची डिजिटल लग्नपत्रिका वेबसाइट बनवायची आहे.")
  },

  // Paste a form URL here (Formspree, Google Apps Script, ...) to receive RSVPs.
  // While this is empty, guests see a thank-you message but nothing is saved.
  rsvpEndpoint: "",

  media: {
    song: "assets/song.mp3",
    photos: [
      { src: "assets/photo1.jpg", alt: "अंजली व अविनाश, एकमेकांच्या सान्निध्यात" },
      { src: "assets/photo2.jpg", alt: "अंजली व अविनाश, एकत्र उभे" },
      { src: "assets/photo3.jpg", alt: "अंजली व अविनाश, एकमेकांकडे पाहताना" },
      { src: "assets/photo4.jpg", alt: "अंजली व अविनाश, पुष्पगुच्छासह" }
    ]
  },

  calendar: { title: "शुभ विवाह: अंजली व अविनाश", fileName: "anjali-avinash-vivah.ics", durationHours: 3 },

  ui: {
    // openButton, scratchHint and swipeLabel are read aloud by screen readers; guests see only the hand emoji
    openButton: "उघडण्यासाठी टॅप करा",
    coupleNames: "अंजली व अविनाश",
    eventTitle: "शुभ विवाह",
    scrollCue: "निमंत्रण पहा",
    musicMute: "संगीत बंद करा",
    musicUnmute: "संगीत सुरू करा",
    venueLabel: "विवाह स्थळ",
    mapButton: "नकाशा पहा",
    scratchTitle: "शुभ दिवस उलगडा",
    scratchHint: ["येथे", "स्क्रॅच करा"],
    scratchHelp: "हृदयावर बोट फिरवा आणि शुभ दिवस पहा",
    revealDay: "रविवार,",
    revealDate: "३१ जानेवारी २०२७",
    revealTime: "दुपारी १२:३५ वा.",
    revealFull: "रविवार, ३१ जानेवारी २०२७ • दुपारी १२:३५ वा.",
    calendarButton: "कॅलेंडरमध्ये सेव्ह करा",
    countdownTitle: "शुभमुहूर्ताची प्रतीक्षा",
    countdownUnits: ["दिवस", "तास", "मिनिटे", "सेकंद"],
    countdownDone: "शुभमुहूर्त आला! आपल्या शुभ आशिर्वादांबद्दल मनःपूर्वक आभार.",
    galleryTitle: "आमचे क्षण",
    galleryPrev: "मागील फोटो",
    galleryNext: "पुढील फोटो",
    galleryGoTo: "फोटो",
    krupabhilashiTitle: "आपले कृपाभिलाषी",
    vinitTitle: "आपले विनीत",
    swagatosukTitle: "स्वागतोत्सुक",
    rsvpTitle: "आपली उपस्थिती",
    fieldName: "नाव",
    fieldPhone: "मोबाईल नंबर (ऐच्छिक)",
    fieldAttendance: "उपस्थिती",
    attendYes: "आनंदाने येत आहोत",
    attendNo: "येणे शक्य नाही",
    fieldGuests: "एकूण पाहुणे",
    guestsLess: "पाहुणे कमी करा",
    guestsMore: "पाहुणे वाढवा",
    fieldMessage: "शुभेच्छा संदेश",
    submitButton: "पाठवा",
    submitting: "पाठवत आहोत…",
    errorName: "कृपया आपले नाव लिहा.",
    errorPhone: "कृपया योग्य मोबाईल नंबर लिहा किंवा जागा रिकामी ठेवा.",
    errorSend: "क्षमस्व, संदेश पाठवता आला नाही. कृपया पुन्हा प्रयत्न करा.",
    thanksYes: "मनःपूर्वक धन्यवाद! आपल्या आगमनाची आम्ही आतुरतेने वाट पाहत आहोत.",
    thanksNo: "मनःपूर्वक धन्यवाद! आपली उणीव जाणवेल; आपले शुभ आशिर्वाद सदैव सोबत असू द्या.",
    thanksLines: ["दोन मनांचे मंगल मिलन", "अंजली व अविनाश"],
    thanksNote: "आपले आशीर्वाद हीच आमच्यासाठी सर्वात मोठी भेट.",
    blessButton: "आशीर्वाद पाठवा",
    blessDone: "आपल्या आशीर्वादाबद्दल मनःपूर्वक आभार!",
    shareButton: "WhatsApp वर शेअर करा",
    shareText: "अंजली व अविनाश यांच्या शुभ विवाहाचे आग्रहाचे आमंत्रण! रविवार, ३१ जानेवारी २०२७, दुपारी १२:३५ वा., स्वस्तिक लॉन, मंगरुळनाथ. निमंत्रण पहा:",
    creditWhatsapp: "WhatsApp",
    creditCall: "Call",
    swipeLabel: "स्वाइप करा"
  }
};

/* ---------- helpers ---------- */
const $ = (id) => document.getElementById(id);
const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
};
const mr = (n, pad = 0) => String(n).padStart(pad, "0").replace(/\d/g, (d) => "०१२३४५६७८९"[d]);
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const UI = CONFIG.ui;
$("openBtn").setAttribute("aria-label", UI.openButton);
$("cueSwipe").setAttribute("aria-label", UI.swipeLabel);
const cueUsed = (id) => $(id).classList.add("used");

/* Small seeded random, so patterns look the same on every redraw. */
const seeded = (s) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;

/* Ring of round bumps, used for the seal and the flowers. */
const scallop = (r, n) => {
  const pt = (i) => { const a = (i / n) * Math.PI * 2; return `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`; };
  const bump = (r * Math.sin(Math.PI / n) * 1.04).toFixed(2);
  let d = `M${pt(0)}`;
  for (let i = 1; i <= n; i++) d += `A${bump} ${bump} 0 0 1 ${pt(i % n)}`;
  return d + "Z";
};

/* ---------- fill in the text ---------- */
document.querySelectorAll("[data-text]").forEach((n) => {
  n.textContent = n.dataset.text.split(".").reduce((o, k) => o[k], CONFIG);
});
CONFIG.invocations.forEach((t) => $("invocations").append(el("p", "", t)));
["bride", "groom"].forEach((k) => {
  const p = CONFIG[k], card = el("article", `person ${k} reveal`);
  card.append(el("span", "person-label", p.label), el("h2", "", p.name), el("p", "", p.relation), el("p", "grand", p.grandparent));
  $("couple").append(card);
});
$("mapBtn").href = CONFIG.venue.mapsUrl;
$("creditTop").href = $("creditWhatsapp").href = CONFIG.designerCredit.whatsappUrl;
$("creditCall").href = CONFIG.designerCredit.telUrl;

/* Monogram: gold lettering with a flourish on each side. */
const FLOURISH = '<svg viewBox="0 0 60 30" aria-hidden="true"><path d="M58 15H34C22 15 21 4 12 4 5 4 3 12 9 14c4 1 6-4 3-5M34 15C22 15 21 26 12 26 5 26 3 18 9 16"/><path class="dot" d="M40 15l4-3.5 4 3.5-4 3.5z"/></svg>';
document.querySelectorAll('[data-text="monogram"]').forEach((n) => {
  const text = el("span", "mono-text");
  CONFIG.monogram.split(/(•)/).forEach((t, i) => text.append(i % 2 ? el("i", "", t) : t));
  n.classList.add("mono");
  n.innerHTML = FLOURISH + FLOURISH;
  n.firstChild.after(text);
});

/* Amita and Yatra One have no conjunct rules for text tagged "mr", so श्री or क्ष would fall apart.
   Tagging the calligraphy as "hi" switches those rules on; the text itself is unchanged. */
document.querySelectorAll(".hero-names, .hero-event, .invocations, .salutation, .person h2, .venue h2, .title, .timer-done, .thanks-line, #scratchCanvas").forEach((n) => { n.lang = "hi"; });

/* Keep hyphenated words and dates such as ३१/०१/२०२७ on one line. */
const muhurt = document.querySelector('[data-text="muhurtText"]');
muhurt.replaceChildren(...CONFIG.muhurtText.split(/(\S+[-/]\S+)/).map((t, i) => (i % 2 ? el("span", "nowrap", t) : t)));

const addPair = (box, names) => {
  const row = el("div", "pair");
  names.forEach((n) => row.append(el("p", "", n)));
  box.append(row);
};
addPair($("krupabhilashi"), CONFIG.krupabhilashi);
CONFIG.vinitPairs.forEach((p) => addPair($("vinit"), p));
addPair($("swagatosuk"), CONFIG.swagatosuk);

const BUTTERFLY = (a, b) => `<g fill="${a}"><g class="wing"><path d="M0 0C6-18 26-22 25-8 24 1 9 4 0 2z"/><path fill="${b}" d="M0 2C10 3 20 8 16 16 11 22 2 12 0 5z"/></g><g transform="scale(-1 1)"><g class="wing"><path d="M0 0C6-18 26-22 25-8 24 1 9 4 0 2z"/><path fill="${b}" d="M0 2C10 3 20 8 16 16 11 22 2 12 0 5z"/></g></g></g><path d="M0-6V11M0-6l-4-7M0-6l4-7" stroke="#4C5F48" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
const KID_COLORS = [["#D89AA4", "#EBC4CA"], ["#8FA38A", "#C3D0BE"], ["#C5A059", "#E6D09C"]];
CONFIG.kidsInvites.forEach((k, i) => {
  const card = el("article", "kid reveal");
  card.innerHTML = `<svg viewBox="-28 -24 56 48" aria-hidden="true">${BUTTERFLY(...KID_COLORS[i % 3])}</svg>`;
  card.append(el("h3", "", k.heading), el("p", "", k.names));
  $("kids").append(card);
});
UI.thanksLines.forEach((t, i) => $("thanksLine").append(...(i ? [" "] : []), el("span", i ? "names" : "", t)));

/* ---------- drawn ornaments ---------- */
const leaf = (x, y, deg, len, w) => `<path d="M0 0Q${len * 0.45} ${-w} ${len} 0Q${len * 0.45} ${w} 0 0z" transform="translate(${x} ${y}) rotate(${deg})"/>`;
const sprig = (() => {
  let s = '<path d="M0 78Q10 10 0 -66" fill="none" stroke="currentColor" stroke-width="2.6"/>';
  for (let i = 0; i < 6; i++) {
    const y = 56 - i * 21, x = 5 - Math.abs(i - 2.5) * 1.4, len = 40 - i * 3.4;
    s += leaf(x, y, -34 - i * 4, len, 13) + leaf(x, y - 8, -146 + i * 4, len, 13);
  }
  return s + leaf(0, -62, -90, 28, 9);
})();
const bloom = Array.from({ length: 8 }, (_, i) => `<path d="M0 0C-17-14-15-40 0-44 15-40 17-14 0 0z" transform="rotate(${i * 45})"/>`).join("") + '<circle r="8.5" class="eye"/>';
const flower = (id, c1, c2, c3) => `<g id="${id}"><path d="${scallop(12, 11)}" fill="${c1}"/><path d="${scallop(8.2, 9)}" fill="${c2}" transform="rotate(14)"/><path d="${scallop(4.4, 7)}" fill="${c3}"/></g>`;
document.body.insertAdjacentHTML("beforeend", `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <g id="sprig" fill="currentColor">${sprig}</g><g id="bloom" fill="currentColor">${bloom}</g>
  ${flower("fGold", "#C5A059", "#D9B974", "#EBD59E")}${flower("fRose", "#C98490", "#D89AA4", "#EBC4CA")}${flower("fCream", "#E4D5B4", "#F7EDD8", "#FFFDF6")}
</defs></svg>`);
document.querySelector(".seal-shape").innerHTML = `<path d="${scallop(91, 24)}" fill="#FAF5EC"/><path d="${scallop(81, 24)}" fill="none" stroke="#C5A059" stroke-width="1.5"/><circle r="73" fill="none" stroke="#C5A059" stroke-width=".8" stroke-dasharray="1 4" stroke-linecap="round"/>`;

/* Embossed pattern: each motif is drawn as a light edge, a dark edge and a face. */
const EMBOSS = {
  cover: ["#B4C5AF", "#6C8167", "#91A58C"],
  hero: ["#FFFFFF", "#D9CFB9", "#F6F0E4"],
  dark: ["#61765C", "#3D4E3A", "#4F634B"]
};
function drawEmboss() {
  document.querySelectorAll("[data-emboss]").forEach((svg) => {
    const { width: W, height: H } = svg.getBoundingClientRect();
    const [hi, lo, face] = EMBOSS[svg.dataset.emboss], rnd = seeded(29);
    const cols = Math.max(3, Math.round(W / 125)), rows = Math.max(4, Math.round(H / 135));
    let out = "";
    for (let r = 0; r <= rows; r++) for (let c = 0; c <= cols; c++) {
      const x = ((c + (r % 2 ? 0.5 : 0)) / cols) * W + (rnd() - 0.5) * 18, y = (r / rows) * H + (rnd() - 0.5) * 18;
      const isBloom = (c + r * 2) % 3 === 0, rot = isBloom ? rnd() * 45 : rnd() * 360, s = (isBloom ? 0.95 : 0.88) + rnd() * 0.2;
      [[-1.4, -1.4, hi], [1.6, 1.6, lo], [0, 0, face]].forEach(([dx, dy, col]) => {
        out += `<use href="#${isBloom ? "bloom" : "sprig"}" style="color:${col}" transform="translate(${(x + dx).toFixed(1)} ${(y + dy).toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(2)})"/>`;
      });
    }
    svg.innerHTML = out;
  });
}

function drawGarland() {
  const box = $("garland"), W = box.clientWidth, n = Math.max(6, Math.round(W / 58)), gap = W / n, rnd = seeded(7);
  let swag = "", html = "";
  // looped swags along the top edge
  const loops = Math.max(2, Math.round(W / 190)), lw = W / loops;
  for (let l = 0; l < loops; l++) for (let i = 0; i <= 11; i++) {
    const t = i / 11, x = (l + t) * lw, y = 8 + 46 * 4 * t * (1 - t);
    swag += `<use href="#${["fCream", "fRose", "fCream", "fGold"][i % 4]}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(.82)"/>`;
  }
  for (let i = 0; i < n; i++) {
    const edge = Math.abs((i + 0.5) / n - 0.5) * 2, count = Math.round(3 + edge * 4 + rnd()), x = (i + 0.5) * gap;
    let s = `<path d="M20 0V${count * 21 + 20}" stroke="#8FA38A" stroke-width="1.4"/>`;
    for (let k = 0; k < count; k++) {
      const y = 14 + k * 21;
      if (k % 2) s += `<g fill="#8FA38A">${leaf(20, y - 9, 25, 17, 6)}${leaf(20, y - 9, 155, 17, 6)}</g>`;
      s += `<use href="#${["fGold", "fRose", "fCream"][(k + i) % 3]}" transform="translate(20 ${y}) scale(${k % 2 ? 0.7 : 0.88})"/>`;
    }
    const e = count * 21 + 16;
    s += `<path d="M20 ${e - 8}c8 9 6 20 0 25-6-5-8-16 0-25z" fill="#D89AA4"/>`;
    html += `<svg class="strand" width="40" height="${e + 20}" style="left:${(x - 20).toFixed(1)}px;animation-delay:${(-rnd() * 5).toFixed(2)}s">${s}</svg>`;
  }
  box.innerHTML = html + `<svg width="${W}" height="70">${swag}</svg>`;
}

/* ---------- 1. opening and music ---------- */
const song = $("song"), musicBtn = $("musicBtn");
song.src = CONFIG.media.song;
let wantMusic = true;
const showMusic = () => {
  const off = !wantMusic || song.paused;
  musicBtn.classList.toggle("muted", off);
  musicBtn.setAttribute("aria-label", off ? UI.musicUnmute : UI.musicMute);
};
const playSong = () => song.play().then(showMusic, showMusic);
song.addEventListener("play", showMusic);
song.addEventListener("pause", showMusic);
musicBtn.addEventListener("click", () => {
  wantMusic = song.paused;
  if (wantMusic) playSong(); else song.pause();
});
let opened = false;
// Pause when the guest switches app or takes a call; resume on return unless they muted it.
document.addEventListener("visibilitychange", () => {
  if (document.hidden) song.pause(); else if (opened && wantMusic) playSong();
});

if ("scrollRestoration" in history) history.scrollRestoration = "manual";
$("openBtn").addEventListener("click", () => {
  if (opened) return;
  opened = true;
  cueUsed("cueTap");
  playSong();
  window.scrollTo({ top: 0, behavior: "instant" });
  $("cover").classList.add("open");
  $("curtains").classList.add("open");
  $("main").inert = $("thanks").inert = false;
  musicBtn.hidden = false;
  setTimeout(() => {
    document.body.classList.remove("locked");
    $("cover").remove();
    $("curtains").remove();
  }, calm.matches ? 850 : 2900);
});

// Scroll without adding #mangal to the address, so a shared link always stays clean.
document.querySelector(".scroll-cue").addEventListener("click", (e) => {
  e.preventDefault();
  $("mangal").scrollIntoView();
});

/* ---------- 3. scratch card ---------- */
const HEART = "M50 93C20 71 3 53 3 32 3 16 15 7 28 7c10 0 18 6 22 15C54 13 62 7 72 7c13 0 25 9 25 25 0 21-17 39-47 61z";
document.querySelectorAll("#heart path").forEach((p) => p.setAttribute("d", HEART));
(() => {
  const cv = $("scratchCanvas"), g = cv.getContext("2d"), heart = new Path2D(HEART), N = 50, BRUSH = 8.5;
  let cells, total, left, done = false, last = null, size = 0;
  cv.setAttribute("aria-label", UI.scratchHint.join(" "));
  $("scratchStatus").textContent = UI.scratchHelp;

  // Works in 0..100 heart units; progress is counted on a grid of cells inside the heart.
  function paint() {
    const w = cv.clientWidth, dpr = Math.min(devicePixelRatio || 1, 2);
    if (done || !w) return;
    size = w;
    cv.width = cv.height = Math.round(w * dpr);
    g.setTransform(1, 0, 0, 1, 0, 0);
    cells = new Set();
    for (let i = 0; i < N * N; i++) if (g.isPointInPath(heart, ((i % N) + 0.5) * (100 / N), (Math.floor(i / N) + 0.5) * (100 / N))) cells.add(i);
    total = left = cells.size;
    g.setTransform(cv.width / 100, 0, 0, cv.width / 100, 0, 0);
    g.save();
    g.clip(heart);
    const foil = g.createLinearGradient(0, 0, 100, 100);
    [[0, "#7E947A"], [0.3, "#A9BBA3"], [0.48, "#C6D3BF"], [0.62, "#8FA38A"], [1, "#71876C"]].forEach(([o, c]) => foil.addColorStop(o, c));
    g.fillStyle = foil;
    g.fillRect(0, 0, 100, 100);
    const rnd = seeded(11);
    for (let i = 0; i < 260; i++) {
      g.fillStyle = i % 3 ? "rgba(255,255,255,.28)" : "rgba(235,213,158,.65)";
      g.beginPath(); g.arc(rnd() * 100, rnd() * 100, 0.15 + rnd() * 0.35, 0, 7); g.fill();
    }
    g.restore();
    g.strokeStyle = "#C5A059"; g.lineWidth = 1; g.stroke(heart);
  }
  function reveal() {
    if (done) return;
    done = true;
    cueUsed("cueScratch");
    cv.classList.add("cleared");
    cv.tabIndex = -1;
    cv.setAttribute("aria-hidden", "true");
    $("scratchStatus").textContent = UI.revealFull;
  }
  function rub(e) {
    const r = cv.getBoundingClientRect(), p = { x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 };
    const from = last || p, steps = Math.max(1, Math.ceil(Math.hypot(p.x - from.x, p.y - from.y) / 3));
    g.globalCompositeOperation = "destination-out";
    g.lineCap = "round"; g.lineWidth = BRUSH * 2;
    g.beginPath(); g.moveTo(from.x, from.y); g.lineTo(p.x + 0.01, p.y); g.stroke();
    g.globalCompositeOperation = "source-over";
    for (let s = 0; s <= steps; s++) {
      const x = from.x + ((p.x - from.x) * s) / steps, y = from.y + ((p.y - from.y) * s) / steps;
      cells.forEach((i) => {
        if (Math.hypot(((i % N) + 0.5) * (100 / N) - x, (Math.floor(i / N) + 0.5) * (100 / N) - y) <= BRUSH) cells.delete(i);
      });
    }
    left = cells.size;
    last = p;
    if (1 - left / total >= 0.45) reveal();
  }
  ["touchstart", "pointerdown"].forEach((t) => cv.addEventListener(t, () => cueUsed("cueScratch"), { once: true, passive: true }));
  cv.addEventListener("pointerdown", (e) => {
    if (done || !cells) return;
    try { cv.setPointerCapture(e.pointerId); } catch { /* pointer already gone */ }
    last = null; rub(e);
  });
  cv.addEventListener("pointermove", (e) => { if (last && !done) rub(e); });
  ["pointerup", "pointercancel"].forEach((t) => cv.addEventListener(t, () => { last = null; }));
  cv.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); reveal(); } });
  paint();
  addEventListener("resize", () => { if (cv.clientWidth !== size) paint(); });
})();

/* ---------- calendar file ---------- */
$("icsBtn").addEventListener("click", () => {
  const start = new Date(CONFIG.weddingDateISO), end = new Date(+start + CONFIG.calendar.durationHours * 36e5);
  const stamp = (d) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
  const esc = (s) => s.replace(/[\\;,]/g, "\\$&").replace(/\n/g, "\\n");
  const enc = new TextEncoder();
  // The calendar format allows at most 75 bytes per line; longer lines continue after a space.
  const fold = (line) => {
    let out = "", bytes = 0;
    for (const ch of line) {
      const b = enc.encode(ch).length;
      if (bytes + b > 74) { out += "\r\n "; bytes = 1; }
      out += ch; bytes += b;
    }
    return out;
  };
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Wedding Invitation//MR", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "BEGIN:VEVENT",
    `UID:${stamp(start)}-wedding-invitation`, `DTSTAMP:${stamp(new Date())}`, `DTSTART:${stamp(start)}`, `DTEND:${stamp(end)}`,
    `SUMMARY:${esc(CONFIG.calendar.title)}`, `LOCATION:${esc(`${CONFIG.venue.title}, ${CONFIG.venue.address}`)}`,
    `DESCRIPTION:${esc(`${CONFIG.muhurtText}\n${CONFIG.venue.note}\n${CONFIG.venue.mapsUrl}`)}`,
    "BEGIN:VALARM", "ACTION:DISPLAY", "TRIGGER:-P1D", `DESCRIPTION:${esc(CONFIG.calendar.title)}`, "END:VALARM", "END:VEVENT", "END:VCALENDAR", ""
  ].map(fold).join("\r\n");
  const a = el("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
  a.download = CONFIG.calendar.fileName;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
});

/* ---------- 4. countdown ---------- */
(() => {
  const target = +new Date(CONFIG.weddingDateISO);
  const nums = UI.countdownUnits.map((label) => {
    const u = el("div", "unit"), b = el("b");
    u.append(b, el("span", "", label));
    $("timer").append(u);
    return b;
  });
  const tick = () => {
    const s = Math.floor((target - Date.now()) / 1000);
    if (s < 0) { $("timer").hidden = true; $("timerDone").hidden = false; clearInterval(id); return; }
    [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60].forEach((v, i) => { nums[i].textContent = mr(v, 2); });
  };
  const id = setInterval(tick, 1000);
  tick();
})();

/* ---------- 5. gallery ---------- */
(() => {
  const track = $("track"), stage = track.closest(".gallery-stage"), frame = track.parentElement, photos = CONFIG.media.photos;
  const AUTO_MS = 9000, SHIFT = 14;
  let current = -1, timer = 0, visible = false, held = false;
  const swiped = () => cueUsed("cueSwipe");

  // Pointed Mughal arch on a 300 x 420 card; d is the distance inside the outermost arch.
  const arch = (d) => {
    const l = 13 + d, r = 300 - l, b = 407 - d, t = 12 + d * 1.36, s = 158 + d * 0.3, k = d * 0.75;
    return `M${l} ${b}V${s}C${l} ${112 + k} ${44 + k} ${92 + k} ${82 + k * 0.6} ${74 + k}C${114 + k * 0.4} ${59 + k} ${138} ${42 + k} 150 ${t}C${162} ${42 + k} ${186 - k * 0.4} ${59 + k} ${218 - k * 0.6} ${74 + k}C${256 - k} ${92 + k} ${r} ${112 + k} ${r} ${s}V${b}Z`;
  };
  document.body.insertAdjacentHTML("beforeend", `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    <clipPath id="archClip" clipPathUnits="objectBoundingBox"><path d="${arch(11)}" transform="scale(${1 / 252} ${1 / 369}) translate(-24 -27)"/></clipPath>
    <linearGradient id="archSage" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#A9BBA3"/><stop offset=".5" stop-color="#8FA38A"/><stop offset="1" stop-color="#788D73"/></linearGradient>
    <g id="cornerSpray"><g fill="none" stroke="#C5A059" stroke-width="1.1" stroke-linecap="round"><path d="M15 92C15 58 30 34 62 27 82 22 100 24 112 15"/><path d="M30 48C40 58 52 54 50 45 48 39 41 41 43 46"/><path d="M17 74C24 80 31 76 29 70"/></g>
      <g fill="#8FA38A">${leaf(24, 50, -10, 17, 5)}${leaf(62, 27, 28, 17, 5)}${leaf(82, 24, 22, 14, 4)}${leaf(16, 84, 8, 12, 4)}</g>
      <use href="#fRose" transform="translate(27 27) scale(.85)"/><use href="#fCream" transform="translate(48 19) scale(.45)"/><use href="#fCream" transform="translate(19 49) scale(.45)"/></g>
  </defs></svg>`);
  const BACK = `<svg viewBox="0 0 300 420" aria-hidden="true"><rect x=".8" y=".8" width="298.4" height="418.4" rx="10" fill="#FFFDF8" stroke="#C5A059" stroke-width="1.2"/><rect x="5" y="5" width="290" height="410" rx="7" fill="none" stroke="#C5A059" stroke-width=".7"/><use href="#cornerSpray"/><use href="#cornerSpray" transform="matrix(-1 0 0 1 300 0)"/><path d="${arch(0)}" fill="url(#archSage)" stroke="#C5A059" stroke-width="1.4"/><path d="${arch(4.5)}" fill="none" stroke="#E6D09C" stroke-width=".8"/></svg>`;
  const FRONT = `<svg viewBox="0 0 300 420" aria-hidden="true"><path d="${arch(11)}" fill="none" stroke="#C5A059" stroke-width="1.8"/></svg>`;

  track.setAttribute("aria-label", UI.galleryTitle);
  $("prevBtn").setAttribute("aria-label", UI.galleryPrev);
  $("nextBtn").setAttribute("aria-label", UI.galleryNext);
  const slides = photos.map((p, i) => {
    const slide = el("div", "slide"), box = el("div", "photo"), img = el("img"), dot = el("button");
    img.alt = p.alt; img.draggable = false; img.decoding = "async"; img.src = p.src;
    box.append(img);
    slide.innerHTML = BACK + FRONT;
    slide.lastChild.before(box);
    dot.type = "button";
    dot.setAttribute("aria-label", `${UI.galleryGoTo} ${mr(i + 1)}`);
    dot.addEventListener("click", () => { swiped(); go(i); });
    track.append(slide);
    $("dots").append(dot);
    return slide;
  });
  const step = () => (slides[1] ? slides[1].offsetLeft - slides[0].offsetLeft : track.clientWidth);
  const go = (i, how = calm.matches ? "instant" : "smooth") => track.scrollTo({ left: ((i + photos.length) % photos.length) * step(), behavior: how });

  // Auto-advance runs only while the gallery is on screen and nobody is touching or hovering it.
  const plan = () => {
    clearTimeout(timer);
    if (visible && !held && !document.hidden && !calm.matches) timer = setTimeout(() => go(current + 1), AUTO_MS);
  };
  const hold = (on) => { held = on; plan(); };
  const mark = (i) => {
    if (i === current) return;
    current = i;
    slides.forEach((s, k) => s.classList.toggle("active", k === i));
    [...$("dots").children].forEach((d, k) => d.setAttribute("aria-current", k === i));
    plan();
  };
  mark(0);
  $("prevBtn").addEventListener("click", () => { swiped(); go(current - 1); });
  $("nextBtn").addEventListener("click", () => { swiped(); go(current + 1); });
  track.addEventListener("keydown", (e) => {
    const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (d) { e.preventDefault(); swiped(); go(current + d); }
  });
  track.addEventListener("scroll", () => mark(Math.min(photos.length - 1, Math.max(0, Math.round(track.scrollLeft / step())))), { passive: true });

  stage.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") hold(true); });
  stage.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") hold(false); });
  stage.addEventListener("touchstart", () => hold(true), { passive: true });
  ["touchend", "touchcancel"].forEach((t) => stage.addEventListener(t, () => hold(false)));
  document.addEventListener("visibilitychange", plan);

  // Touch swipes scroll natively; this adds the same gesture, and a click on a neighbour, for a mouse.
  let startX = null;
  track.addEventListener("pointerdown", (e) => { if (e.pointerType === "mouse") startX = e.clientX; });
  addEventListener("pointerup", (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX, near = slides.indexOf(e.target.closest?.(".slide"));
    startX = null;
    if (Math.abs(dx) > 40) { swiped(); go(current + (dx < 0 ? 1 : -1)); }
    else if (near >= 0 && near !== current) go(near);
  });

  // Hide the swipe cue on a real sideways gesture, not on auto-advance or page scrolling.
  let touchX = 0;
  track.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener("touchmove", (e) => { if (Math.abs(e.touches[0].clientX - touchX) > 24) swiped(); }, { passive: true });
  track.addEventListener("wheel", (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) swiped(); }, { passive: true });

  // The frame drifts up to 14px against the page scroll.
  let queued = false;
  const drift = () => {
    queued = false;
    if (calm.matches) return;
    const r = $("gallery").getBoundingClientRect(), p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
    frame.style.setProperty("--shift", `${(Math.max(-1, Math.min(1, p)) * SHIFT).toFixed(1)}px`);
  };
  addEventListener("scroll", () => { if (visible && !queued) { queued = true; requestAnimationFrame(drift); } }, { passive: true });
  addEventListener("resize", () => { go(current, "instant"); drift(); });
  const setVisible = (on) => { visible = on; track.classList.toggle("playing", on); if (on) drift(); plan(); };
  if ("IntersectionObserver" in window) new IntersectionObserver((l) => setVisible(l[l.length - 1].isIntersecting)).observe($("gallery"));
  else setVisible(true);
})();

/* ---------- 7. RSVP ---------- */
(() => {
  const form = $("rsvpForm"), err = $("formError"), btn = $("rsvpSubmit");
  let guests = 1;
  [["yes", UI.attendYes], ["no", UI.attendNo]].forEach(([value, text], i) => {
    const label = el("label", "choice"), input = el("input");
    Object.assign(input, { type: "radio", name: "attendance", value, checked: i === 0 });
    label.append(input, el("span", "", text));
    $("choices").append(label);
  });
  form.noValidate = true;
  const coming = () => form.elements.attendance.value === "yes";
  form.addEventListener("change", () => { $("guestsRow").hidden = !coming(); });
  form.querySelectorAll("[data-step]").forEach((b) => {
    b.setAttribute("aria-label", b.dataset.step > 0 ? UI.guestsMore : UI.guestsLess);
    b.addEventListener("click", () => {
      guests = Math.min(50, Math.max(1, guests + Number(b.dataset.step)));
      $("fGuests").textContent = mr(guests);
    });
  });
  const fail = (msg, field) => { err.textContent = msg; if (field) field.focus(); };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    err.textContent = "";
    const name = $("fName").value.trim();
    const phone = $("fPhone").value.replace(/[०-९]/g, (d) => d.charCodeAt(0) - 0x966).replace(/[\s()-]/g, "");
    if (!name) return fail(UI.errorName, $("fName"));
    if (phone && !/^\+?\d{10,13}$/.test(phone)) return fail(UI.errorPhone, $("fPhone"));
    const yes = coming();
    const data = { name, phone, attendance: yes ? UI.attendYes : UI.attendNo, guests: yes ? guests : 0, message: $("fMessage").value.trim(), submittedAt: new Date().toISOString() };

    if (CONFIG.rsvpEndpoint) {
      btn.disabled = true;
      btn.textContent = UI.submitting;
      try {
        // Google Apps Script cannot answer the browser's pre-check for application/json.
        const type = CONFIG.rsvpEndpoint.includes("script.google.com") ? "text/plain;charset=utf-8" : "application/json";
        const res = await fetch(CONFIG.rsvpEndpoint, { method: "POST", headers: { "Content-Type": type, Accept: "application/json" }, body: JSON.stringify(data) });
        if (!res.ok) throw new Error(`RSVP failed: ${res.status}`);
      } catch (error) {
        console.error(error);
        return fail(UI.errorSend);
      } finally {
        btn.disabled = false;
        btn.textContent = UI.submitButton;
      }
    }
    form.hidden = true;
    $("rsvpDone").textContent = yes ? UI.thanksYes : UI.thanksNo;
    $("rsvpDone").hidden = false;
    $("rsvpDone").focus();
  });
})();

/* ---------- 8. blessings ---------- */
$("blessBtn").addEventListener("click", () => {
  const sky = $("sky"), W = innerWidth, H = innerHeight, r = $("blessBtn").getBoundingClientRect();
  $("blessStatus").textContent = UI.blessDone;
  if (calm.matches || sky.childElementCount > 90) return;
  const rand = (a, b) => a + Math.random() * (b - a);
  const add = (inner, frames, opts) => {
    const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("width", 1); s.setAttribute("height", 1);
    s.innerHTML = inner;
    sky.append(s);
    s.animate(frames, { fill: "both", ...opts }).onfinish = () => s.remove();
  };
  const x0 = r.left + r.width / 2, y0 = r.top;
  const wings = [...KID_COLORS, ["#FAF5EC", "#EBC4CA"]];
  for (let i = 0; i < 12; i++) {
    const x1 = rand(0.05, 0.95) * W, sway = rand(40, 110) * (i % 2 ? 1 : -1), k = rand(0.8, 1.5), frames = [];
    for (let t = 0; t <= 8; t++) {
      const p = t / 8, x = x0 + (x1 - x0) * p + Math.sin(p * 9) * sway * p, y = y0 - (y0 + 80) * p;
      frames.push({ transform: `translate(${x}px, ${y}px) rotate(${Math.cos(p * 9) * Math.sign(sway) * 24}deg) scale(${k * Math.min(1, 0.3 + p * 3)})`, opacity: t ? 1 : 0 });
    }
    add(BUTTERFLY(...wings[i % wings.length]), frames, { duration: rand(4500, 7500), delay: i * 110, easing: "linear" });
  }
  for (let i = 0; i < 34; i++) {
    const x = rand(0, W), drift = rand(-90, 90), turn = rand(-540, 540), k = rand(0.7, 1.5);
    add(`<path d="M0-11C10-9 12 4 0 12-12 4-10-9 0-11z" fill="${["#D89AA4", "#E7B9C0", "#C98490", "#F3DADC"][i % 4]}"/>`, [
      { transform: `translate(${x}px, -30px) rotate(0deg) scale(${k})` },
      { transform: `translate(${x + drift}px, ${H * 0.5}px) rotate3d(1, .6, 1, ${turn / 2}deg) scale(${k})` },
      { transform: `translate(${x + drift * 0.3}px, ${H + 40}px) rotate3d(1, .4, 1, ${turn}deg) scale(${k})` }
    ], { duration: rand(4200, 7800), delay: rand(0, 1500), easing: "linear" });
  }
});

/* ---------- share ---------- */
$("shareBtn").addEventListener("click", async () => {
  const url = window.location.href;
  if (navigator.share && matchMedia("(pointer: coarse)").matches) {
    try {
      await navigator.share({ title: document.title, text: UI.shareText, url });
      return;
    } catch (error) {
      if (error.name === "AbortError") return; // guest closed the share sheet
    }
  }
  window.open("https://wa.me/?text=" + encodeURIComponent(`${UI.shareText} ${url}`), "_blank", "noopener");
});

/* ---------- start ---------- */
let drawnWidth = 0;
const draw = () => {
  // Phones fire resize when the address bar hides; only a width change needs a redraw.
  if (innerWidth === drawnWidth) return;
  drawnWidth = innerWidth;
  drawEmboss();
  drawGarland();
};
draw();
addEventListener("resize", draw);

if ("IntersectionObserver" in window) {
  document.querySelectorAll(".mangal .invocations, .salutation, .blessing, .title, .heart, .timer, .gallery-stage, .card-form, .thanks .wrap").forEach((n) => n.classList.add("reveal"));
  document.documentElement.classList.add("js-reveal");
  const io = new IntersectionObserver((list) => list.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((n) => io.observe(n));
}
