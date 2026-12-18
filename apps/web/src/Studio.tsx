import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers } from "lucide-react";
import type { Row } from "./model";
import { page } from "./designs";
function Mockup({ item }: { item: Row }) {
  return (
    <div className="mockup" aria-hidden="true">
      <div className="browserbar">
        <i />
        <i />
        <i />
      </div>
      <iframe
        tabIndex={-1}
        sandbox=""
        title={item.name + " showcase"}
        srcDoc={page(item, true)}
      />
    </div>
  );
}
export function Entrance() {
  const brand =
    JSON.parse(localStorage.getItem("studio") || "[]").find(
      (r: Row) => r.module === "White-label branding",
    )?.name || "Studio HQ";
  return (
    <div className="entrance">
      <div className="wordmark">
        <Layers /> {brand}
      </div>
      <div className="stack">
        <Mockup item={{ name: "Ember", Category: "Restaurant" }} />
        <Mockup item={{ name: "Linea", Category: "Architecture" }} />
        <Mockup item={{ name: "Weave", Category: "Retail" }} />
      </div>
      <div className="slogan">
        Your website,
        <br />
        <em>from idea to launch.</em>
      </div>
    </div>
  );
}
export function Spotlight({
  items,
  open,
}: {
  items: Row[];
  open: (r: Row) => void;
}) {
  const [pos, set] = useState(0);
  const collection = items.filter((r) => !r.Shot);
  if (collection.length < 2) return null;
  const i = pos % collection.length,
    r = collection[i];
  return (
    <section className="spotlight">
      <div className="featurecopy">
        <small>
          DESIGN SPOTLIGHT &nbsp; / &nbsp; {String(i + 1).padStart(2, "0")}
        </small>
        <h2 key={r.name}>
          {r.name}
          <em>.</em>
        </h2>
        <p>
          {r.Category} &nbsp; · &nbsp; {r.Technology} &nbsp; · &nbsp;{" "}
          {r.PlanLabel || r.Plan}
        </p>
        <div className="controls">
          <button onClick={() => open(r)}>
            Explore design <ArrowUpRight size={16} />
          </button>
          <button
            aria-label="Previous design"
            onClick={() => set((i + collection.length - 1) % collection.length)}
          >
            <ArrowLeft size={17} />
          </button>
          <button aria-label="Next design" onClick={() => set(i + 1)}>
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
      <button
        className="heroMock"
        aria-label={"Explore " + r.name}
        onClick={() => open(r)}
        key={r.id}
      >
        <Mockup item={r} />
      </button>
    </section>
  );
}
