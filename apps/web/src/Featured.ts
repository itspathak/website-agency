import { type Row } from "./model";
export const collection = [
  [
    "Maré",
    "Resorts",
    "Maldives · Indian Ocean",
    "Stay a little<br><i>longer.</i>",
    "Villas",
    "Your own stretch of turquoise water, just beyond the deck.",
    "Lagoon villa|Sunset residence|Beach suite",
    "Check availability",
    "A small island with room to slow down. Our hosts arrange sunrise swims, reef trips and dinners on the sand.",
    "Velana jetty, Maldives",
    "+960 555 0101",
  ],
  [
    "NORD",
    "Architecture",
    "Architecture / 2026",
    "Above the<br><i>treeline.</i>",
    "Projects",
    "Quiet spaces in extraordinary landscapes.",
    "Alpine house|The glass pavilion|Cabin No. 3",
    "Explore projects",
    "Our studio works with timber, stone and daylight to create homes that sit gently in the landscape.",
    "Zermatt, Switzerland",
    "+41 44 555 0102",
  ],
  [
    "Pace",
    "Fitness",
    "Run club / Strength studio",
    "BEAT YOUR<br><i>BEST.</i>",
    "Classes",
    "Track sessions, strength training and a crew that keeps you moving.",
    "Track intervals|Power circuit|Recovery lab",
    "Find a class",
    "From your first kilometre to race day, our coaches help you build a rhythm that works for you.",
    "Bandra West, Mumbai",
    "+91 90000 00003",
  ],
  [
    "Stack",
    "Restaurant",
    "Smash kitchen • Open daily",
    "DOUBLE<br><i>TROUBLE.</i>",
    "Menu",
    "Two crispy patties. Melted cheddar. One very good reason to get messy.",
    "The double|Hot honey melt|Stack fries",
    "View the menu",
    "We griddle every patty to order, pickle our own cucumbers and bake soft buns each morning.",
    "Church Street, Bengaluru",
    "+91 90000 00004",
  ],
];
export function feature(r: Row, mini: boolean) {
  const id = collection.findIndex(
    (d) => d[0] === (r.Design || r.name).split("-")[0] && d[1] === r.Category,
  );
  if (id < 0) return "";
  const [, , tag, title, section, copy, items, action, story, location, phone] =
    collection[id];
  const brand = r.name.replace(/[^\p{L}\d .-]/gu, "");
  const menu = items.split("|");
  const ink = ["#ffedbd", "#fbe5ba", "#d4ff25", "#ffda41"][id];
  return `<!doctype html><html lang=en><meta name=viewport content="width=device-width,initial-scale=1"><style>
*{box-sizing:border-box}body{margin:0;--ink:${ink};background:#101110;color:#fff;font:1.2vw Arial,sans-serif}nav{display:flex;align-items:center;gap:3vw;position:absolute;inset:0 0 auto;z-index:4;padding:2.1vw 5%;border-bottom:1px solid #fff4}b{font:bold 3vw Georgia;margin-right:auto;letter-spacing:-.06em}label{color:inherit;text-decoration:none;transition:.25s}nav label:hover{color:var(--ink);translate:0 -2px}nav label:last-child{border:1px solid #fffb;border-radius:40px;padding:1vw 1.8vw}main{isolation:isolate;position:relative;overflow:hidden;min-height:56.25vw;display:grid;align-items:center;padding:11vw 6vw 4vw}figure{margin:0;position:absolute;inset:0;z-index:-2;overflow:hidden}figure:before{content:"";position:absolute;inset:0 0 auto;width:100%;aspect-ratio:1.5;background:url('/showcase/series.png') ${(id % 2) * 100}% ${id > 1 ? 100 : 0}% / 201% 201%;animation:pan 10s ease-out both}figure:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#06121bbb,transparent 83%),linear-gradient(#04132280,transparent 35%,#04132230)}
article{animation:enter .75s both;max-width:55vw}small{font-weight:bold;text-transform:uppercase;letter-spacing:.23em;color:var(--ink);font-size:1.1vw}h1{font:normal 8.9vw/.9 Georgia;letter-spacing:-.065em;margin:2vw 0}i{color:var(--ink)}p{line-height:1.55;font-size:1.55vw;max-width:36vw;margin:1.8vw 0 2.4vw}.cta{display:inline-flex;align-items:center;gap:3vw;padding:1.25vw 2vw;background:var(--ink);border-radius:50px;color:#121212;font-weight:700}.cta:hover{translate:0 -4px;background:#fff}
.t0 article{max-width:none;text-align:center}.t0 p{margin-inline:auto}.t0 figure:after{background:linear-gradient(#002c4980,#00314440,#00243e80)}.t0 h1{font-size:8.5vw}.t0 nav b{font-style:italic}
.t1 nav b{font:500 2vw Arial;letter-spacing:.34em}.t1 .cta{border-radius:0;background:transparent;color:white;padding-left:0;border-bottom:1px solid white}.t1 article{align-self:end}.t1 h1{font:normal 7.7vw/.98 Arial;letter-spacing:-.07em}
.t2 h1,.t3 h1{font:italic 1000 9vw/.83 Arial;letter-spacing:-.075em}.t2 nav b,.t3 nav b{font:italic 1000 3.2vw Arial;text-transform:uppercase}.t2 .cta{border-radius:0;transform:skew(-10deg)}.t2 figure:after{background:linear-gradient(90deg,#000b,transparent),linear-gradient(#0009,transparent 30%)}
.t3{background:#aa100b}.t3 figure{left:35%;top:8vw;transform:rotate(-7deg) scale(1.06)}.t3 figure:before{border-radius:50%}.t3 figure:after{background:linear-gradient(90deg,#aa100b,transparent 35%)}.t3 h1{font-size:8.3vw;transform:rotate(-4deg);text-shadow:.3vw .4vw #68100c}.t3 p{max-width:30vw}
section{display:none;padding:14vw 7% 6vw;min-height:56vw;animation:enter .55s both}#tab-story:checked~#story,#tab-visit:checked~#visit,#tab-offer:checked~#offer{display:block}#tab-home:not(:checked)~main{display:none}body>input{position:absolute;width:1px;height:1px;clip-path:inset(50%)}label{cursor:pointer}body:has(input:focus-visible) nav{outline:2px solid var(--ink);outline-offset:-2px}section h1{font-size:7vw}section p{max-width:45vw;font-size:2vw}section div{display:flex;justify-content:space-between;border-top:1px solid #fff5;padding:2vw 0;font-size:2.4vw;align-items:center}section div label{font-size:1.3vw;color:var(--ink)}
footer{padding:4vw 6%;display:flex;justify-content:space-between;align-items:center;gap:2vw;background:#101110}footer label{color:var(--ink)}
@keyframes enter{from{opacity:0;transform:translateY(20px)}}@keyframes pan{from{transform:scale(1.09)}}
@media(max-width:${mini ? 0 : 680}px){body{font-size:13px}nav{padding:20px 4%;gap:3vw}nav b{font-size:5vw!important;letter-spacing:-.03em!important}nav label:last-child{border:0;padding:0}main{min-height:720px;align-items:end;padding:90px 6% 50px}figure,.t3 figure{inset:0;transform:none}.t3 figure:before,figure:before{width:1100px;left:52%;translate:-52%;border-radius:0}.t3 figure:after,body main figure:after{background:linear-gradient(#0008,transparent 30%,#000d 85%)}article{max-width:100%}body main article h1,section h1{font-size:14vw!important;margin:24px 0}body p,.t3 p,section p{font-size:17px;max-width:100%;margin-bottom:24px}small{font-size:10px}.cta{padding:16px 22px}section{padding-top:125px;min-height:78vh}section div{font-size:18px;padding:22px 0}section div label{font-size:13px}footer{padding:24px;flex-wrap:wrap}}
@media(prefers-reduced-motion:reduce){*,*:before{animation:none!important;transition:none!important}}${mini ? "html{overflow:hidden}*,*:before{animation:none!important}" : ""}</style>
<body class="t${id}"><input type="radio" name="view" id="tab-home" checked><input type="radio" name="view" id="tab-story"><input type="radio" name="view" id="tab-offer"><input type="radio" name="view" id="tab-visit"><nav><b>${brand}</b><label for="tab-home">Home</label><label for="tab-story">About</label><label for="tab-offer">${section}</label><label for="tab-visit">Contact</label></nav>
<main id="home"><figure></figure><article><small>${tag}</small><h1>${title}</h1><p>${copy}</p><label class="cta" for="${id ? "tab-offer" : "tab-visit"}">${action} <span>↗</span></label></article></main>
<section id="story"><small>01 / About</small><h1>Our <i>story.</i></h1><p>${story}</p><label class="cta" for="tab-offer">Explore ${section} ↗</label></section>
<section id="offer"><small>02 / ${brand}</small><h1>${section}<i>.</i></h1>${menu.map((item, i) => `<div><span>0${i + 1} &nbsp; ${item}</span><label for="tab-visit">Enquire ↗</label></div>`).join("")}</section>
<section id="visit"><small>03 / Contact</small><h1>Get in <i>touch.</i></h1><p>${location}<br>${phone}<br>hello@example.com</p><label class="cta" for="tab-home">Return home ↑</label></section><footer><span>${brand} · ${location}</span><label for="tab-visit">Contact us ↗</label></footer></body></html>`;
}

