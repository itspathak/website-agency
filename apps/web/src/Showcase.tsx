import { useState, useRef, useEffect } from "react";
import { Monitor, Tablet, Smartphone, X, Maximize2 } from "lucide-react";
import { type Row, cat, tpl, plans } from "./model";
const samples = [
  ["Global Degree Hub", "Education", "degree"],
  ["OpusHire", "Recruitment", "opus"],
  ["Teplast", "Manufacturing", "teplast"],
  ["Texas Parts", "Automotive", "texas"],
];
export function enrich(rows: Row[]) {
  const next = [...rows];
  for (const [name, Category, Shot] of samples) {
    if (!next.some((r) => r.module === cat && r.name === Category))
      next.push({
        id: "category" + Shot,
        module: cat,
        name: Category,
        status: "Active",
        Description: Category + " companies",
      });
    if (!next.some((r) => r.id === "site" + Shot))
      next.push({
        id: "site" + Shot,
        module: tpl,
        name,
        Category,
        Shot,
        Technology: "HTML",
        Plan: plans[0],
        status: "Active",
        Version: "1",
        Description: "Local site · visual reference",
        Pages: "Home",
        Features: "Responsive layout",
        License: "Review before reuse",
        Hosting: "Static",
        Dependencies: "Local assets",
        Package: "Reference only",
        Sections: "Homepage",
      });
  }
  return next.sort((a, b) => Number(Boolean(b.Shot)) - Number(Boolean(a.Shot)));
}
export function Dialog({
  close,
  children,
}: {
  close: () => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  return (
    <dialog ref={ref} onCancel={close}>
      <button aria-label="Close" className="float-right" onClick={close}>
        <X />
      </button>
      {children}
    </dialog>
  );
}
const content: Record<string, string[]> = {
  Architecture: [
    "Spaces that breathe.",
    "Residential",
    "Interiors",
    "Urban design",
    "Explore projects",
  ],
  Restaurant: [
    "Gather around our table.",
    "Seasonal menu",
    "Private dining",
    "Our kitchen",
    "View menu",
  ],
  Healthcare: [
    "Care starts here.",
    "Primary care",
    "Diagnostics",
    "Wellness",
    "Book a visit",
  ],
  Education: [
    "Find your next chapter.",
    "Degrees",
    "Scholarships",
    "Campus life",
    "Explore courses",
  ],
  Retail: [
    "Everyday essentials.",
    "New arrivals",
    "Collections",
    "Our materials",
    "Shop collection",
  ],
  Consulting: [
    "Build what comes next.",
    "Strategy",
    "Operations",
    "Advisory",
    "Our services",
  ],
};
function page(r: Row) {
  const [title, a, b, c, cta] = content[r.Category] || [
    "Ideas into action.",
    "Strategy",
    "Design",
    "Delivery",
    "Our work",
  ];
  const n = Array.from(r.Design || r.name).reduce(
    (s, l) => s + l.charCodeAt(0),
    0,
  );
  const color = [
    "#1e5147",
    "#863e24",
    "#204987",
    "#524076",
    "#743049",
    "#2a4550",
  ][n % 6];
  const safe = r.name.replace(/[^a-zA-Z0-9 .-]/g, "");
  return `<!DOCTYPE html><html><style>*{box-sizing:border-box}body{margin:0;font:16px Arial;background:#fbf8f1;color:${color}}nav,footer{display:flex;justify-content:space-between;padding:24px 6%;align-items:center}b{font-size:26px}main{display:flex;flex-direction:${n % 2 ? "row" : "row-reverse"};background:${color};color:white;align-items:center}article{padding:7%;width:55%}h1{font:${n % 3 ? "normal 6vw Georgia" : "bold 5.8vw Arial"};letter-spacing:-.05em;margin:30px 0}a{color:inherit;text-decoration:none}article a{display:inline-block;padding:15px 24px;border:1px solid;border-radius:${n % 2 ? 40 : 2}px}svg{width:45%}section{display:flex;padding:6%;gap:4%}div{flex:1;border-top:1px solid;padding:24px 0}h2{font:32px Georgia}footer{background:${color};color:white}@media(max-width:680px){nav span{display:none}main,section{display:block}article,svg{width:100%}svg{max-height:330px}h1{font-size:52px}}</style><nav><b>${safe}.</b><span>About &nbsp; / &nbsp; Services &nbsp; / &nbsp; Journal</span><a href="#contact">Contact ↗</a></nav><main><article>01 &nbsp; / &nbsp; ${r.Category.replace(/[^a-zA-Z ]/g, "")}<h1>${title}</h1><a href="#work">${cta} →</a></article><svg viewBox="0 0 520 560"><rect width="520" height="560" fill="#ffffff12"/><circle cx="265" cy="275" r="210" fill="#f2b481"/><g transform="rotate(${n % 180} 260 280)">${Array.from({ length: 22 }, (_, i) => `<ellipse cx="260" cy="280" rx="${40 + i * 8}" ry="245" transform="rotate(${i * 6} 260 280)" stroke="#fff" fill="${color}" fill-opacity=".08"/>`).join("")}</g></svg></main><section id="work">${[a, b, c].map((x, i) => `<div>0${i + 1}<h2>${x}</h2><a href="#contact">Learn more ↗</a></div>`).join("")}</section><footer id="contact"><b>${safe}.</b>hello@example.com</footer></html>`;
}
export function Cover({ r }: { r: Row }) {
  return (
    <div className="shot">
      {r.Shot ? (
        <img src={"/showcase/" + r.Shot + "1366.jpg"} alt={r.name} />
      ) : (
        <iframe title={r.name} sandbox="" tabIndex={-1} srcDoc={page(r)} />
      )}
    </div>
  );
}
export function Preview({ r }: { r: Row }) {
  const [width, set] = useState(1366);
  return (
    <>
      <h2>{r.name}</h2>
      <p>
        {r.Shot
          ? "Local homepage capture · scroll to explore"
          : "Illustrative layout · sample content"}
      </p>
      <div className="flex gap-3 flex-wrap my-4">
        {[Monitor, Tablet, Smartphone].map((Icon, i) => (
          <button
            key={i}
            aria-label={["Desktop", "Tablet", "Mobile"][i]}
            className={width === [1366, 768, 390][i] ? "primary" : "p-2"}
            onClick={() => set([1366, 768, 390][i])}
          >
            <Icon />
          </button>
        ))}
        <button
          aria-label="Full screen"
          onClick={(e) =>
            e.currentTarget.closest("dialog")?.classList.toggle("expanded")
          }
        >
          <Maximize2 />
        </button>
      </div>
      <div className="viewer" key={width} style={{ maxWidth: width }}>
        {r.Shot ? (
          <img alt={r.name} src={"/showcase/" + r.Shot + width + ".jpg"} />
        ) : (
          <iframe title={r.name + " preview"} sandbox="" srcDoc={page(r)} />
        )}
      </div>
    </>
  );
}
