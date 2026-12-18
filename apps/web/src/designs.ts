import { feature } from "./Featured";
import type { Row } from "./model";
const designs = [
  [
    "Linea",
    "Architecture",
    "Studio for architecture",
    "Spaces with<br><em>stillness.</em>",
    "Desert House · Jodhpur",
    "Private homes|Hospitality|Interiors",
    "View projects",
    "#e6c8a0",
    "#191814",
  ],
  [
    "Ember",
    "Restaurant",
    "Fresh pasta · Every day",
    "A little<br><em>more Italy.</em>",
    "Handmade in our kitchen every morning.",
    "Pappardelle|Ricotta ravioli|Tiramisu",
    "See the menu",
    "#ffb257",
    "#371915",
  ],
  [
    "Pulse",
    "Healthcare",
    "Family medicine",
    "Feel better.<br><em>Live fully.</em>",
    "Personal care, from your first visit to every follow-up.",
    "Primary care|Diagnostics|Wellness",
    "Find care",
    "#1266de",
    "#e3f3ff",
  ],
  [
    "Orbit",
    "Education",
    "Admissions open",
    "Find your<br><em>people.</em>",
    "Discover a campus built around your ambitions.",
    "Design|Engineering|Business",
    "Explore courses",
    "#25207a",
    "#f5ecff",
  ],
  [
    "Weave",
    "Retail",
    "Drop 01 / 03",
    "MOVE<br><em>LOUD.</em>",
    "A lighter step. A brighter day.",
    "Cloud runner|Street low|Trail pro",
    "Shop sneakers",
    "#1b1714",
    "#ff8844",
  ],
  [
    "Axis",
    "Consulting",
    "Corporate advisory",
    "Clarity in<br><em>complexity.</em>",
    "Independent advice for your next business decision.",
    "Strategy|Operations|Advisory",
    "Our expertise",
    "#ccff62",
    "#061939",
  ],
  [
    "Vault",
    "Architecture",
    "Interior design studio",
    "Room to<br><em>breathe.</em>",
    "Natural materials. Thoughtful details.",
    "Living spaces|Furniture|Lighting",
    "Our portfolio",
    "#473523",
    "#f1ede3",
  ],
  [
    "Basil",
    "Restaurant",
    "Wood-fired pizza",
    "Slice of<br><em>joy.</em>",
    "Slow dough, fresh basil, a little fire.",
    "Margherita|Diavola|Burrata",
    "Our menu",
    "#ffdc83",
    "#103c30",
  ],
  [
    "Cura",
    "Healthcare",
    "Community clinic",
    "Care that<br><em>listens.</em>",
    "Meet your local team of family doctors.",
    "Consultations|Screening|Aftercare",
    "Meet the team",
    "#066b63",
    "#d5f6ec",
  ],
  [
    "Summit",
    "Education",
    "School of liberal arts",
    "Learn beyond<br><em>the classroom.</em>",
    "A tradition of independent thought.",
    "Arts|Sciences|Humanities",
    "Discover campus",
    "#ffe2aa",
    "#421627",
  ],
  [
    "Muse",
    "Retail",
    "Fine fragrance",
    "Golden<br><em>hour.</em>",
    "A warm blend of neroli, amber and sandalwood.",
    "Eau de parfum|Travel edit|Gift sets",
    "The collection",
    "#57321c",
    "#ffebcb",
  ],
  [
    "Basis",
    "Consulting",
    "Growth partners",
    "A fresh<br><em>perspective.</em>",
    "We help founders build a plan for sustainable growth.",
    "Research|Brand strategy|Growth plans",
    "How we work",
    "#23291e",
    "#e3f3bc",
  ],
];
export function page(r: Row, mini = false) {
  const featured = feature(r, mini);
  if (featured) return featured;
  const key = (r.Design || r.name).split("-")[0];
  const match = designs.findIndex((d) => d[0] === key && d[1] === r.Category);
  const i =
    match < 0
      ? Math.max(
          0,
          designs.findIndex((d) => d[1] === r.Category),
        )
      : match;
  const [, category, tag, title, copy, items, cta, accent, bg] = designs[i];
  const safe = r.name.replace(/[^a-zA-Z0-9 .-]/g, "");
  const j = i % 6;
  const photo = (alt = false) =>
    `url('/showcase/${i < 6 !== alt ? "campaign" : "editorial"}.png') ${(j % 3) * 50}% ${j > 2 ? 100 : 0}% / 303% 202%`;
  return `<!doctype html><html lang="en"><meta name="viewport" content="width=device-width,initial-scale=1"><style>
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:${bg};color:${accent};font:1.32vw Arial,sans-serif;--ink:${accent};--bg:${bg};--radius:99px;--paper:${[0, 1, 5, 7, 9].includes(i) ? "#fffaf2" : "#171d27"}}a{color:inherit;text-decoration:none;transition:.3s}a:hover{opacity:.75}nav,footer{display:flex;justify-content:space-between;align-items:center;padding:2.15vw 5%;position:relative;z-index:3}nav b,footer b{font-size:2.55vw;letter-spacing:-.06em}nav span{display:flex;gap:3vw;color:var(--paper)}nav>a{border:1px solid;padding:.9vw 1.55vw;border-radius:var(--radius)}main{position:relative;isolation:isolate;overflow:hidden;min-height:55.8vw;display:grid;align-items:center;padding:7vw 5% 1vw}nav{position:absolute;inset:0 0 auto}article{z-index:1;width:53%;animation:rise .8s both}h1{font:500 7.65vw/.94 Georgia;letter-spacing:-.065em;margin:2vw 0;color:var(--paper)}em{color:var(--ink)}small{font:bold 1.1vw Arial;letter-spacing:.16em;text-transform:uppercase}p{font-size:1.55vw;line-height:1.5;color:var(--paper);max-width:31vw;margin:1.8vw 0 2.5vw}.cta{display:inline-flex;align-items:center;gap:2vw;background:var(--ink);color:var(--bg);padding:1.35vw 2vw;border-radius:var(--radius);font-weight:bold}.cta:hover{transform:translateY(-4px)}figure,aside{margin:0;overflow:hidden}figure{position:absolute;right:4%;width:44%;aspect-ratio:1;top:10vw;border-radius:2vw;animation:reveal .85s both}figure:before,aside:before{content:"";display:block;width:100%;aspect-ratio:1;background:${photo()};transition:transform 1s}aside:before{background:${photo(true)}}figure:hover:before,aside:hover:before{transform:scale(1.07)}section{background:#fffaf3;color:#21211f;padding:7vw 6%;display:grid;grid-template-columns:40% 1fr;align-items:center;gap:8vw}section h2{font:4.5vw Georgia;margin:1vw 0 3vw;letter-spacing:-.05em}section a{display:flex;justify-content:space-between;padding:1.8vw 0;border-top:1px solid #0003;font-size:2vw}section a:hover{padding-left:1vw}footer{padding-block:5vw}
.t0 figure,.t9 figure{width:100%;right:0;top:0;height:100%;border-radius:0;z-index:-2}.t0 figure:before,.t9 figure:before{margin-top:-22%;animation:zoom 13s ease-out both}.t0 main:after,.t9 main:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#141012bb,transparent 90%),linear-gradient(#10101066,transparent 30%);z-index:-1}.t0 nav,.t9 nav{color:white}.t0 article{align-self:end;padding-bottom:4vw}.t0 h1{font-size:8.5vw}.t0,.t5,.t9{--radius:0}
.t1 figure{border-radius:50% 50% 0 0;top:12vw;box-shadow:0 0 0 1vw #ffffff10}.t1 b,.t7 b,.t10 b{font:italic 3.5vw Georgia}.t1 h1{font-size:8.6vw}
.t2 h1,.t3 h1,.t5 h1,.t8 h1,.t11 h1{font-family:Arial;font-weight:700}.t2 em,.t5 em,.t8 em{font-style:normal}.t2 figure{border-radius:50%;box-shadow:0 0 0 1vw #fff8}.t2 b:before,.t8 b:before{content:'✚ ';font-size:2vw}.t3 figure{transform:rotate(5deg);border:1vw solid white;width:40%;right:7%;box-shadow:0 1vw 4vw #27184625}.t3 em{background:#ffe56a;padding:0 .5vw}.t3 h1{font-size:8.3vw;line-height:1}
.t4 h1{font:bold italic 11vw/.8 Arial;letter-spacing:-.1em}.t4 em{color:white}.t4 figure{right:0;width:56%;top:0;border-radius:0;mask-image:linear-gradient(90deg,transparent,#000 18%)}.t4 nav span{display:none}.t4 b{font-style:italic;text-transform:uppercase}
.t5 figure{top:0;width:49%;right:0;border-radius:0;height:100%;clip-path:polygon(18% 0,100% 0,100% 100%,0 100%)}.t5 figure:before{width:118%}.t5 nav>a{background:var(--ink);color:var(--bg)}
.t6 figure,.t8 figure,.t11 figure{left:5%;right:auto}.t6 article,.t8 article,.t11 article{margin-left:55%;width:45%}.t6 figure{border-radius:24vw 24vw 0 0}.t6 h1{font-size:8vw}.t7 figure{border-radius:50%;box-shadow:0 2vw 4vw #0005}.t7 h1{font-size:10vw;font-weight:bold}.t8 figure{border-radius:2vw 17vw 2vw 2vw}.t8 h1{font-size:7vw}.t9 main:after{background:#25101c80}.t9 article{text-align:center;width:100%}.t9 p{margin-inline:auto}.t10 figure{border-radius:0;top:0;width:50%;right:0;height:100%}.t10 figure:before{width:114%;margin-left:-7%}.t10 nav span{display:none}.t10 h1{font-size:9vw}.t10{--radius:0}.t11 h1{font-size:6.2vw}.t11 figure{border-radius:48% 48% 2vw 2vw}
@keyframes rise{from{opacity:0;translate:0 2vw}}@keyframes reveal{from{clip-path:inset(0 0 100% 0)}}@keyframes zoom{from{transform:scale(1.1)}}
@media(max-width:${mini ? 0 : 680}px){body{font-size:14px}nav{padding:20px 6%}nav span{display:none}nav b,footer b,body nav b{font-size:25px!important}nav>a{padding:9px 14px;background:var(--bg)}main{display:flex;flex-direction:column;align-items:start;padding:100px 6% 8vw;gap:32px}body main article{margin:0!important;width:100%!important}body main article h1{font-size:13vw!important;margin:20px 0}small{font-size:11px}p{font-size:16px;max-width:90%;margin:20px 0}.cta{padding:15px 20px}body main figure{position:relative;inset:auto!important;width:100%!important;height:auto!important;z-index:0!important;mask-image:none!important}body main figure:before{margin:0!important;width:100%!important}body main:after{display:none}section{display:block}aside{display:none}section h2{font-size:34px;margin:20px 0}section a{font-size:18px;padding:18px 0}footer{flex-wrap:wrap;gap:15px}}
@media(prefers-reduced-motion:reduce){*,:before{animation:none!important;transition:none!important;scroll-behavior:auto}}
${mini ? "html,body{overflow:hidden}*,:before{animation:none!important}" : ""}
</style><body class="t${i}"><nav><b>${safe}.</b><span><a href="#work">${category}</a><a href="#about">About</a><a href="#contact">Contact</a></span><a href="#contact">Get in touch ↗</a></nav><main id="about"><article><small>${tag}</small><h1>${title}</h1><p>${copy}</p><a class="cta" href="#work">${cta} <span>↗</span></a></article><figure></figure></main><section id="work"><aside></aside><div><small>01 / ${category}</small><h2>${cta}</h2>${items
    .split("|")
    .map((x) => `<a href="#contact">${x}<span>↗</span></a>`)
    .join(
      "",
    )}</div></section><footer id="contact"><b>${safe}.</b><a href="mailto:hello@example.com">hello@example.com ↗</a><a href="#about">Back to top ↑</a></footer></body></html>`;
}
