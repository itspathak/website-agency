import { collection } from "./Featured";
import { plan, scopeLabel } from "./model";
import { page } from "./designs";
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
  const next = rows.map((r) =>
    r.module === plan &&
    plans.includes(r.name) &&
    [
      "No layout redesign",
      "Approved scope only",
      "Requires technical estimate",
    ].includes(r.Limitations)
      ? {
          ...r,
          Limitations: scopeLabel(r.name),
          Description:
            r.name === plans[0]
              ? "Choose any compatible design. Includes up to four pages."
              : r.name === plans[1]
                ? "Normal plan with flexible layouts and up to nine pages."
                : "Fully customized design, functionality and unlimited pages.",
        }
      : r,
  );
  for (const [name, Category, , , section, Description] of [
    ...collection,
  ].reverse()) {
    if (!next.some((x) => x.module === cat && x.name === Category))
      next.push({
        module: cat,
        id: "category-" + Category,
        status: "Active",
        name: Category,
        Description: Category + " websites",
      });
    if (!next.some((x) => x.module === tpl && x.name === name))
      next.unshift({
        module: tpl,
        id: "design-" + name,
        status: "Active",
        name,
        Category,
        Technology: "HTML",
        Plan: plans[0],
        Description,
        Features: "Interactive navigation, mobile layout",
        Pages: "Home, About, " + section + ", Contact",
        Sections: "Hero, story, contact",
        Version: "1",
        License: "Studio demo",
        Package: "Local HTML concept",
        Hosting: "Static",
        Dependencies: "None",
      });
  }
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
  return next.sort((a, b) => Number(Boolean(a.Shot)) - Number(Boolean(b.Shot)));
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
export function Cover({ r }: { r: Row }) {
  return (
    <div className="shot">
      {r.Shot ? (
        <img src={"/showcase/" + r.Shot + "1366.jpg"} alt={r.name} />
      ) : (
        <iframe
          title={r.name}
          sandbox=""
          tabIndex={-1}
          srcDoc={page(r, true)}
        />
      )}
    </div>
  );
}
function InteractivePreview({ r }: { r: Row }) {
  const [url, setUrl] = useState("");
  useEffect(() => {
    const html = page(r).replaceAll(
      "/showcase/",
      location.origin + "/showcase/",
    );
    const source = URL.createObjectURL(
      new Blob([html], { type: "text/html;charset=utf-8" }),
    );
    setUrl(source);
    return () => URL.revokeObjectURL(source);
  }, [r]);
  return url ? (
    <iframe title={r.name + " preview"} sandbox="" src={url} />
  ) : null;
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
          <InteractivePreview r={r} />
        )}
      </div>
    </>
  );
}
