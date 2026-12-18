import { ExternalLink } from "lucide-react";
import { type Row, plan, plans, scopeLabel } from "./model";
const picks = [
  ["Breezie", "Resorts", "breezie-classy-hotel-resort-html-template/58293921"],
  [
    "Arquito",
    "Architecture",
    "arquito-3d-architecture-interior-html-template/23754098",
  ],
  ["Vive", "Fitness", "vive-fitness-gym-html-template/60748644"],
  [
    "Burger House",
    "Restaurant",
    "burger-house-fast-food-restaurant-one-page-html-template/31529746",
  ],
  ["Medicoz", "Healthcare", "medicoz-clinic-hospital-html-template/28397578"],
  ["University", "Education", "university-education-html-template/13371657"],
  ["Conbix", "Consulting", "conbix-business-consulting-html-template/42891745"],
  ["Ellora", "Retail", "ellora-fashion-lifestyle-store-html-template/63871341"],
];
export function Inspiration() {
  return (
    <details className="references">
      <summary>ThemeForest picks · 8 external designs</summary>
      <p>
        Open a listing and choose Live Preview. These HTML themes are references
        only. Purchase and licensing are separate.
      </p>
      <div>
        {picks.map(([name, category, slug]) => (
          <a
            key={slug}
            href={"https://themeforest.net/item/" + slug}
            target="_blank"
            rel="noreferrer"
          >
            <b>
              {name} <ExternalLink size={14} />
            </b>
            <small>{category}</small>
          </a>
        ))}
      </div>
    </details>
  );
}
export function PlanStrip({
  rows,
  value,
  onChange,
}: {
  rows: Row[];
  value: string;
  onChange: (name: string) => void;
}) {
  return (
    <div className="planStrip">
      {plans
        .filter((name) =>
          rows.some(
            (r) =>
              r.module === plan && r.name === name && r.status === "Active",
          ),
        )
        .map((name) => {
          const [title, note] = scopeLabel(name).split(" · ");
          return (
            <button
              key={name}
              aria-pressed={name === value}
              onClick={() => onChange(name)}
            >
              <b>{title}</b>
              <span>{note}</span>
            </button>
          );
        })}
    </div>
  );
}
