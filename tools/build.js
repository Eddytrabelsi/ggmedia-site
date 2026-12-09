/* GG Media Studio · genera site/index.html (EN) e site/it/index.html (IT) */
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const SITE = path.join(__dirname, "../site");
const stamp = (f) => crypto.createHash("md5").update(fs.readFileSync(path.join(SITE, f))).digest("hex").slice(0, 8);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Fatti presi dal profilo Instagram pubblico @gg.mediastudio
const IG = "https://www.instagram.com/gg.mediastudio/";
const EMAIL = "giulia@ggmediastudio.com";
const FORM = "https://tally.so/r/Zj24GA";

const SERVICES = [
  {
    id: "smm", tag: "B2B",
    name: ["Social Media & Content Management", "Social Media & Content Management"],
    intro: ["For companies that want someone to “own” their social presence end-to-end.", "Per le aziende che vogliono qualcuno che si occupi dei loro social dall’inizio alla fine."],
    items: [
      [["Strategy & planning", "audit, competitor analysis, editorial calendar, campaign concepts."], ["Strategia e pianificazione", "audit, analisi dei competitor, piano editoriale, concept delle campagne."]],
      [["Content creation", "copywriting for posts, support on video ideas, production and post-production of videos."], ["Creazione contenuti", "testi dei post, supporto sulle idee video, produzione e post-produzione dei video."]],
      [["Channel management", "scheduling, publishing, community management basics, monitoring results and reporting."], ["Gestione dei canali", "programmazione, pubblicazione, gestione base della community, monitoraggio dei risultati e report."]],
    ],
  },
  {
    id: "pb", tag: "B2C",
    name: ["Personal Brand Strategy", "Personal Brand Strategy"],
    intro: ["For freelancers, consultants and founders who want to build a strong personal brand and be visible online.", "Per freelance, consulenti e founder che vogliono costruire un personal brand forte ed essere visibili online."],
    items: [
      [["Brand foundations", "positioning, niche definition, value proposition, personal brand story, tone of voice."], ["Le basi del brand", "posizionamento, definizione della nicchia, proposta di valore, storia del tuo brand, tono di voce."]],
      [["Content strategy", "pillars, formats (Reels, carousels, posts), publishing plan."], ["Strategia dei contenuti", "pilastri, formati (Reel, caroselli, post), piano di pubblicazione."]],
      [["Coaching & consulting", "1:1 calls, feedback on scripts, hooks and content ideas, IG + LinkedIn best practices."], ["Coaching e consulenza", "call 1:1, feedback su script, hook e idee, buone pratiche per Instagram e LinkedIn."]],
    ],
  },
  {
    id: "mkt", tag: "Strategy",
    name: ["Marketing & Creative Strategy", "Marketing & Creative Strategy"],
    intro: ["For companies that need strategic guidance but not a full-time CMO.", "Per le aziende che hanno bisogno di una guida strategica, ma non di un CMO a tempo pieno."],
    items: [
      [["Brand & positioning", "review of brand architecture, messaging, and customer journey across channels."], ["Brand e posizionamento", "revisione dell’architettura del brand, dei messaggi e del percorso del cliente sui vari canali."]],
      [["Campaign & content strategy", "concepts for launches, funnels, multi-channel campaigns (social, email, basic ads)."], ["Campagne e contenuti", "concept per lanci, funnel e campagne multicanale (social, email, ads di base)."]],
      [["Strategic consulting", "monthly/weekly strategy calls, alignment with internal team, roadmap and priorities."], ["Consulenza strategica", "call di strategia mensili o settimanali, allineamento con il team interno, roadmap e priorità."]],
    ],
  },
  {
    id: "team", tag: "Teams",
    name: ["Consulting & Training for Teams", "Consulting & Training for Teams"],
    intro: ["For companies that already have someone posting but no real strategy.", "Per le aziende che hanno già qualcuno che pubblica, ma nessuna vera strategia."],
    items: [
      [["Workshops & training", "Instagram and LinkedIn strategy, content frameworks, ideas sessions."], ["Workshop e formazione", "strategia per Instagram e LinkedIn, metodi per i contenuti, sessioni di idee."]],
      [["Systems & playbooks", "content guidelines, brand kit (visual + tone of voice), templates and SOPs so the team can be independent."], ["Sistemi e playbook", "linee guida, brand kit (visual + tono di voce), template e procedure perché il team sia autonomo."]],
      [["On-site content days", "in-person sessions to plan and shoot content together."], ["Content day in sede", "sessioni dal vivo per pianificare e girare i contenuti insieme."]],
    ],
  },
];

// post pubblici: [codice, reel?, titolo EN, titolo IT]
const POSTS = [
  ["DgclWL1o6Xt", 1, "Behind the content · Le Bosche", "Dietro le quinte · Le Bosche"],
  ["DfCXfPpCIbm", 0, "The GG SYSTEM, one year in", "Il GG SYSTEM, un anno dopo"],
  ["Dgj-h0Poite", 1, "A content day in Cyprus", "Un content day a Cipro"],
  ["DgaEfN1iHh4", 0, "Your expertise ≠ your private life", "La tua competenza ≠ la tua vita privata"],
  ["DUIyZuWCC7P", 0, "GG Services, in one carousel", "I servizi GG in un carosello"],
  ["DeuE_FSCFOe", 0, "Ten competitors. Why you?", "Dieci competitor. Perché tu?"],
  ["DeY4fTTIN7n", 1, "Grow your audience by December", "Far crescere il pubblico entro dicembre"],
  ["DewaHU-olA_", 1, "The living room is the studio", "Il salotto diventa lo studio"],
  ["DfsASZfI5bW", 1, "Based on a true story", "Tratto da una storia vera"],
  ["DeWynvHItM9", 1, "Six months either way", "Sei mesi in ogni caso"],
  ["DeUcIzMoHeY", 1, "Committed, actually", "Impegnata, eccome"],
  ["DeeZv87CG46", 0, "Very very cool diva", "Very very cool diva"],
];

// logo ufficiale, tracciato da originali/caricati/logo-black.webp con tools/trace-logo.js
const svgFile = (f, cls) => fs.readFileSync(path.join(SITE, "img/logo", f), "utf8").replace(/<svg[^>]*viewBox="([^"]+)"[^>]*>/, (m, vb) => `<svg class="${cls}" viewBox="${vb}" aria-hidden="true" focusable="false">`).replace(/\s+/g, " ").trim();
const MARK = svgFile("mark.svg", "mark");
const LOGO = svgFile("logo.svg", "logo-svg");

function build(L) {
  const en = L === "en", t = (a, b) => (en ? a : b), up = en ? "" : "../";
  const other = en ? "it/index.html" : "../index.html";
  const css = `${up}css/site.css?v=${stamp("css/site.css")}`, js = `${up}js/site.js?v=${stamp("js/site.js")}`;
  const NAV = [["#services", t("Services", "Servizi")], ["#system", "GG System"], ["#content", t("Content", "Contenuti")], ["#about", t("About", "Chi sono")], ["#contact", t("Contact", "Contatti")]];

  const folder = (s, i) => `<button class="folder" type="button" data-open="${s.id}" aria-controls="win" aria-pressed="${i === 0}">
      <svg viewBox="0 0 80 62" aria-hidden="true"><path class="f-back" d="M4 10a6 6 0 0 1 6-6h20l7 7h33a6 6 0 0 1 6 6v6H4z"/><rect class="f-front" x="4" y="17" width="72" height="41" rx="6"/></svg>
      <span>${esc(s.name[en ? 0 : 1])} <small>(${s.tag})</small></span></button>`;
  const panes = SERVICES.map((s, i) => `<div class="pane" id="pane-${s.id}"${i ? " hidden" : ""}>
        <h3>${esc(s.name[en ? 0 : 1])} <span>(${s.tag})</span></h3>
        <p class="pane-intro">${esc(s.intro[en ? 0 : 1])}</p>
        <ul>${s.items.map((it) => { const [h, d] = it[en ? 0 : 1]; return `<li><b>${esc(h)}:</b> ${esc(d)}</li>`; }).join("")}</ul>
      </div>`).join("\n      ");

  const cards = POSTS.map(([code, reel, te, ti], i) => `<a class="card" href="https://www.instagram.com/gg.mediastudio/${reel ? "reel" : "p"}/${code}/" target="_blank" rel="noopener" draggable="false" data-i="${i}">
        <div class="card-tilt"><div class="card-face"><img src="${up}img/ig/${code}.webp" alt="" loading="lazy" draggable="false"><i class="card-glare"></i><span class="card-type">${reel ? "Reel" : t("Carousel", "Carosello")}</span></div></div>
        <span class="card-name">${esc(en ? te : ti)}</span></a>`).join("\n      ");

  const html = `<!DOCTYPE html>
<html lang="${L}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<title>${t("GG Media Studio · Personal Brand & Social Media Boutique", "GG Media Studio · Personal brand e social media boutique")}</title>
<meta name="description" content="${esc(t("Giulia G. turns your personality into your personal brand (& clients!). 1:1 mentoring for founders and freelancers, social media and content management for companies. EU + UAE.", "Giulia G. trasforma la tua personalità nel tuo personal brand (e in clienti!). Mentoring 1:1 per founder e freelance, social media e contenuti per le aziende. EU + UAE."))}">
<meta property="og:title" content="GG Media Studio">
<meta property="og:image" content="${up}img/og.webp">
<meta name="theme-color" content="#d8c3e0">
<meta name="robots" content="noindex, nofollow">
<link rel="alternate" hreflang="en" href="${en ? "index.html" : "../index.html"}"><link rel="alternate" hreflang="it" href="${en ? "it/index.html" : "index.html"}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@200;300;400;500&family=Poppins:wght@400;500;600;700;800&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${css}">
<script type="importmap">{"imports":{"three":"https://unpkg.com/three@0.160.0/build/three.module.js","three/examples/jsm/":"https://unpkg.com/three@0.160.0/examples/jsm/","lenis":"https://unpkg.com/lenis@1.1.13/dist/lenis.mjs"}}</script>
</head>
<body>
<div class="cur-blob" aria-hidden="true"><span class="cur-label"></span></div><div class="cur-mark" aria-hidden="true">${MARK}</div>
<canvas id="webgl" aria-hidden="true"></canvas>
<div class="grain" aria-hidden="true"></div>

<header class="hd">
  <a class="logo" href="#top" aria-label="GG Media Studio">${LOGO}</a>
  <nav class="nav" id="nav" aria-label="${t("Main", "Principale")}"><ul>${NAV.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join("")}</ul></nav>
  <div class="lang" aria-label="${t("Language", "Lingua")}"><a href="${en ? "index.html" : "../index.html"}"${en ? ' aria-current="true"' : ""}>EN</a><a href="${en ? "it/index.html" : "index.html"}"${en ? "" : ' aria-current="true"'}>IT</a></div>
  <a class="btn btn-s" href="#contact">${t("Free discovery call", "Discovery call gratuita")}</a>
  <button class="burger" type="button" aria-expanded="false" aria-controls="nav"><span></span><span></span><span class="sr">Menu</span></button>
</header>

<main id="top">
  <section class="journey" id="journey" aria-label="GG Media Studio">
    <div class="dashes" aria-hidden="true">${[1, 2, 3, 4].map((i) => `<i><b id="dash-${i}"></b></i>`).join("")}</div>
    <div class="slide" id="slide-1">
      <p class="kicker">Personal Brand & Social Media Boutique</p>
      <h1 class="s-title">${t("Turning your <em>personality</em><br>into your personal brand", "La tua <em>personalità</em><br>diventa il tuo brand")}</h1>
      <p class="s-desc">${t("(& clients!) 1:1 mentoring for founders & freelancers, and social media for companies that want to stand out.", "(e clienti!) Mentoring 1:1 per founder e freelance, e social media per le aziende che vogliono distinguersi.")}</p>
    </div>
    <div class="slide" id="slide-2">
      <h2 class="s-title">${t("One to one,<br><em>never</em> one size", "Uno a uno,<br><em>mai</em> taglia unica")}</h2>
      <p class="s-desc">${t("Positioning, niche, value proposition, tone of voice: your brand is built around you, not around a template.", "Posizionamento, nicchia, proposta di valore, tono di voce: il tuo brand si costruisce intorno a te, non su un modello.")}</p>
    </div>
    <div class="slide" id="slide-3">
      <h2 class="s-title">${t("You live it,<br><em>we</em> shoot it", "Tu lo vivi,<br><em>noi</em> lo giriamo")}</h2>
      <p class="s-desc">${t("On content days you focus on people and connections. We document it all for your socials, in real time.", "Nei content day tu pensi alle persone e ai contatti. Noi documentiamo tutto per i tuoi social, in tempo reale.")}</p>
    </div>
    <div class="slide" id="slide-4">
      <h2 class="s-title">EU <em>+</em> UAE</h2>
      <p class="s-desc">${t("Working across Europe and the Emirates. Scroll on to see how we can work together.", "Lavoriamo tra Europa ed Emirati. Continua a scorrere per scoprire come possiamo lavorare insieme.")}</p>
    </div>
    <p class="scroll-cue" aria-hidden="true">${t("Scroll", "Scorri")}</p>
  </section>

  <div class="after-wrap">
    <div class="aura" aria-hidden="true"><i class="a1"></i><i class="a2"></i><i class="a3"></i><i class="a4"></i></div>
  <div class="marquee" aria-hidden="true"><div>${Array(2).fill(t("Personal brand ✦ Social media ✦ Content days ✦ Strategy ✦ Instagram ✦ LinkedIn ✦ ", "Personal brand ✦ Social media ✦ Content day ✦ Strategia ✦ Instagram ✦ LinkedIn ✦ ").repeat(2)).map((s) => `<span>${s}</span>`).join("")}</div></div>

  <section class="sec services" id="services" aria-labelledby="services-h">
    <div class="sec-in">
      <header class="sec-hd" data-r>
        <p class="eyebrow">${t("How we can work together", "Come possiamo lavorare insieme")}</p>
        <h2 class="big" id="services-h">GG <span>Services</span></h2>
        <p class="lead">${t("Four folders, four ways to work with GG’s team. Open one.", "Quattro cartelle, quattro modi di lavorare con il team GG. Aprine una.")}</p>
      </header>
      <div class="desk" data-r>
        <div class="folders">${SERVICES.map(folder).join("")}</div>
        <div class="win" id="win" role="region" aria-live="polite" aria-label="${t("Service details", "Dettagli del servizio")}">
          <div class="win-bar"><i></i><i></i><i></i></div>
          <div class="win-addr"><div><b>gg.mediastudio.SERVICES</b><span>${t("book your free discovery call.", "prenota la tua discovery call gratuita.")}</span></div>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="M15 15l5 5M10 7v6M7 10h6"/></svg></div>
          <div class="win-body">
      ${panes}
            <div class="win-foot">${MARK}<a class="btn btn-wine" href="#contact">${t("Get your quote", "Chiedi un preventivo")}</a></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="sec system" id="system" data-dark aria-labelledby="system-h">
    <div class="sec-in sys-grid">
      <div data-r>
        <p class="eyebrow">${t("The incubator", "L’incubatore")}</p>
        <h2 class="big" id="system-h">The GG <span>System</span></h2>
        <p class="lead">${t("Three to six months dedicated to building your personal brand and everything that comes with it.", "Da tre a sei mesi dedicati a costruire il tuo personal brand e tutto quello che ne deriva.")}</p>
        <blockquote>“${t("Shaping your personality into your personal brand, that’s the idea.", "Trasformare la tua personalità nel tuo personal brand: questa è l’idea.")}”</blockquote>
        <a class="btn btn-butter" href="${FORM}" target="_blank" rel="noopener">${t("New spots soon · get in touch", "Nuovi posti a breve · scrivici")}</a>
      </div>
      <ol class="steps">
        ${[[t("Identity & positioning", "Identità e posizionamento"), t("Who you are online, who you speak to, why they should choose you.", "Chi sei online, a chi parli, perché dovrebbero scegliere te.")],
          [t("Content strategy", "Strategia dei contenuti"), t("Pillars, formats and a plan you can actually keep up with.", "Pilastri, formati e un piano che riesci davvero a seguire.")],
          [t("Your own tools", "I tuoi strumenti"), t("Everything you need to run your social media on your own.", "Tutto quello che serve per gestire i tuoi social in autonomia.")],
          [t("Weekly 1:1 calls", "Call 1:1 ogni settimana"), t("Guidance at every step, from the first post to the first client.", "Una guida a ogni passo, dal primo post al primo cliente.")]]
          .map(([h, d], i) => `<li data-r style="--d:${i * .08}s"><span>0${i + 1}</span><div><h3>${h}</h3><p>${d}</p></div></li>`).join("\n        ")}
      </ol>
    </div>
  </section>

  <section class="sec content" id="content" aria-labelledby="content-h">
    <div class="sec-in">
      <header class="sec-hd" data-r>
        <p class="eyebrow">${t("Straight from the feed", "Direttamente dal feed")}</p>
        <h2 class="big" id="content-h">${t("Behind the <span>content</span>", "Dietro i <span>contenuti</span>")}</h2>
        <p class="lead">${t("Reels, carousels and content days. Drag the deck, tap a card to watch it on Instagram.", "Reel, caroselli e content day. Trascina le card, toccane una per vederla su Instagram.")}</p>
      </header>
    </div>
    <div class="deck" id="deck"><div class="deck-track" id="deckTrack">
      ${cards}
    </div></div>
    <p class="deck-hint">${t("Drag · hover · tap", "Trascina · passa sopra · tocca")}</p>
  </section>

  <section class="sec beliefs" aria-labelledby="beliefs-h">
    <div class="sec-in">
      <h2 class="eyebrow" id="beliefs-h" data-r>${t("Things we wish more people understood", "Cose che vorremmo capissero tutti")}</h2>
      <div class="notes">
        ${[[t("Your expertise doesn’t depend on your private life.", "La tua competenza non dipende dalla tua vita privata."), t("Would you trust a doctor for their GRWMs, or because they know what they’re doing?", "Ti fideresti di un medico per i suoi GRWM, o perché sa quello che fa?")],
          [t("Ten competitors, same service. Why you?", "Dieci competitor, stesso servizio. Perché proprio tu?"), t("Turn your strength into a strategy that positions you right, with the right content for the right audience.", "Trasforma il tuo punto di forza in una strategia che ti posiziona bene, con i contenuti giusti per il pubblico giusto.")],
          [t("Creating content shouldn’t mean missing the moment.", "Creare contenuti non vuol dire perdersi il momento."), t("You network, meet people, make connections. We capture it.", "Tu fai networking, conosci persone, crei contatti. Noi lo catturiamo.")]]
          .map(([h, p], i) => `<figure class="note n${i + 1}" data-r style="--d:${i * .1}s"><blockquote>${h}</blockquote><figcaption>${p}</figcaption></figure>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="sec about" id="about" aria-labelledby="about-h">
    <div class="sec-in about-grid">
      <figure class="polaroid" data-r data-cursor="xoxo"><img src="${up}img/giulia.webp" alt="${t("Giulia G. on a white sofa, on the phone with a laptop on her knees", "Giulia G. su un divano bianco, al telefono con il portatile sulle ginocchia")}" loading="lazy" width="700" height="1000"><figcaption>@gg.mediastudio</figcaption></figure>
      <div data-r>
        <p class="eyebrow">${t("Hi, I’m Giulia", "Ciao, sono Giulia")}</p>
        <h2 class="big" id="about-h">${t("Personality <span>first</span>", "Prima la <span>personalità</span>")}</h2>
        <p class="lead">${t("GG Media Studio is a personal brand & social media boutique. I work 1:1 with founders and freelancers, and with companies that want their social presence handled end-to-end, between Europe and the UAE.", "GG Media Studio è una boutique di personal brand e social media. Lavoro 1:1 con founder e freelance, e con le aziende che vogliono i propri social seguiti dall’inizio alla fine, tra Europa ed Emirati.")}</p>
        <p>${t("Strategy, content days, scripts, hooks, LinkedIn and Instagram: the goal is always the same. Turn who you are into a brand people trust, and into clients.", "Strategia, content day, script, hook, LinkedIn e Instagram: l’obiettivo è sempre lo stesso. Trasformare chi sei in un brand di cui le persone si fidano, e in clienti.")}</p>
        <p class="sign">xoxo, GG</p>
      </div>
    </div>
  </section>

  <section class="sec contact" id="contact" data-dark aria-labelledby="contact-h">
    <div class="sec-in">
      <h2 class="quote" id="contact-h" data-r>${t("If <em>you</em> don’t invest in your brand, <em>why</em> should your customers?", "Se non investi <em>tu</em> nel tuo brand, <em>perché</em> dovrebbero farlo i tuoi clienti?")}</h2>
      <div class="contact-grid">
        <div class="c-card" data-r>
          <p class="eyebrow">${t("Free · 15 minutes", "Gratis · 15 minuti")}</p>
          <h3>${t("Book a discovery call", "Prenota una discovery call")}</h3>
          <p>${t("A quick chat to see if we’re the perfect fit and explore your brand needs.", "Una chiacchierata veloce per capire se siamo la scelta giusta e parlare del tuo brand.")}</p>
          <a class="btn btn-butter" href="mailto:${EMAIL}?subject=${encodeURIComponent(t("Free discovery call", "Discovery call gratuita"))}">${t("Ask for your call", "Chiedi la tua call")}</a>
        </div>
        <div class="c-card" data-r style="--d:.08s">
          <p class="eyebrow">${t("Get your quote", "Il tuo preventivo")}</p>
          <h3>${t("Fill in the form", "Compila il modulo")}</h3>
          <p>${t("Instagram, LinkedIn, TikTok, Facebook: tell us where you need help.", "Instagram, LinkedIn, TikTok, Facebook: dicci dove ti serve aiuto.")}</p>
          <a class="btn btn-ghost" href="${FORM}" target="_blank" rel="noopener">${t("Open the form ↗", "Apri il modulo ↗")}</a>
        </div>
        <div class="c-card" data-r style="--d:.16s">
          <p class="eyebrow">${t("Write or DM", "Scrivi o manda un DM")}</p>
          <h3><a href="mailto:${EMAIL}">${EMAIL}</a></h3>
          <p>${t("Or just one DM away on Instagram.", "Oppure a un DM di distanza su Instagram.")}</p>
          <a class="btn btn-ghost" href="${IG}" target="_blank" rel="noopener">@gg.mediastudio ↗</a>
        </div>
      </div>
    </div>
  </section>
  </div>
</main>

<footer class="ft" data-dark>
  <a class="logo" href="#top">${LOGO}</a>
  <p>${t("Personal Brand & Social Media Boutique · EU + UAE", "Personal brand e social media boutique · EU + UAE")}</p>
  <p><a href="mailto:${EMAIL}">${EMAIL}</a> · <a href="${IG}" target="_blank" rel="noopener">Instagram</a> · <a href="${other}">${en ? "Italiano" : "English"}</a></p>
  <p class="small">© ${new Date().getFullYear()} GG Media Studio</p>
</footer>
<script type="module" src="${js}"></script>
</body>
</html>
`;
  const out = en ? path.join(SITE, "index.html") : path.join(SITE, "it/index.html");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log(L + ": ok");
}
build("en"); build("it");
