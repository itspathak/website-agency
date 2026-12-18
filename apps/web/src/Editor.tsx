import { pageLimit, validCount, scopeLabel } from "./model";
import { useState } from "react";
import { z } from "zod";
import {
  type Row,
  fields,
  tech,
  cat,
  plan,
  tpl,
  quote,
  pay,
  project,
  statuses,
  matches,
  brand,
  settings,
} from "./model";
const choices: Record<string, string[]> = {
  [project]: statuses,
  [quote]: [
    "Draft",
    "Pending approval",
    "Approved",
    "Sent",
    "Accepted",
    "Rejected",
    "Expired",
    "Cancelled",
  ],
  [pay]: ["Pending", "Recorded", "Failed"],
  Leads: ["New", "Converted"],
  Approvals: ["Pending", "Approved", "Rejected"],
  "Change requests": [
    "Submitted",
    "Under review",
    "Approved",
    "Additional quotation required",
    "In progress",
    "Completed",
    "Rejected",
  ],
  Requirements: [
    "Pending",
    "Draft",
    "Submitted",
    "Approved",
    "Changes requested",
  ],
  "Content edits": ["Pending", "Approved", "Rejected"],
  "Support tickets": ["Submitted", "In progress", "Resolved"],
};
export function Editor({
  record,
  rows,
  save,
}: {
  record: Row;
  rows: Row[];
  save: (r: Row) => void;
}) {
  const m = record.module;
  const [r, set] = useState<Row>({
    status: (choices[m] || ["Active"])[0],
    Version: "1",
    ...record,
  });
  const [error, warn] = useState("");
  const active = (module: string) =>
    rows
      .filter((x) => x.module === module && x.status === "Active")
      .map((x) => x.name);
  const options: Record<string, string[]> = {
    Client: active("Clients"),
    Employee: active("Employees"),
    Developer: active("Developers"),
    Category: active(cat),
    Technology: active(tech),
    Plan: active(plan),
    Template: rows
      .filter((x) => x.module === tpl && matches(rows, x, r))
      .map((x) => x.name),
    Quotation: rows
      .filter((x) => x.module === quote && x.status === "Accepted")
      .map((x) => x.name),
    Kind: ["Advance", "Balance"],
    Provider: ["ACF", "SCF"],
    status: choices[m] || ["Active", "Inactive"],
  };
  const keys = [
    "name",
    ...(fields[m] || ["Notes", "Date"]),
    ...([brand, settings].includes(m) ? [] : ["status"]),
  ].filter((k) => k !== "Provider" || r.Technology === "WordPress");
  const locked = record.status === "Accepted" || record.status === "Recorded";
  function submit() {
    const next: Row = { ...r, id: r.id || crypto.randomUUID() };
    for (const k of keys) next[k] = (next[k] || "").trim();
    if (
      rows.some(
        (x) =>
          x.module === m &&
          x.id !== next.id &&
          x.name.toLowerCase() === next.name.toLowerCase(),
      )
    )
      return warn("Name already exists.");
    if (
      keys.some(
        (k) => !next[k] && !["Notes", "Extras", "Demo URL", "Date"].includes(k),
      )
    )
      return warn("Complete the required fields.");
    if (
      m === tpl &&
      r.Technology === "WordPress" &&
      (r.Dependencies !== r.Provider ||
        /elementor|builder|divi|beaver|bricks|wpbakery/i.test(
          keys.map((k) => r[k]).join(" "),
        ))
    )
      return warn(
        "Use a custom theme with only the selected ACF or SCF dependency. No page builders.",
      );
    if ([project, quote].includes(m) && !options.Template.includes(r.Template))
      return warn("Select an eligible template.");
    if (
      m === quote &&
      (+r.Advance > +r.Total ||
        (r.status === "Accepted" &&
          new Date(r.Expiry + "T23:59:59") < new Date()))
    )
      return warn("Check advance amount and expiration.");
    if (m === pay) {
      const q = rows.find((x) => x.module === quote && x.name === r.Quotation);
      if (
        !q ||
        rows.some(
          (x) =>
            x.module === pay && x.id !== r.id && x.Reference === r.Reference,
        ) ||
        rows
          .filter(
            (x) =>
              x.module === pay &&
              x.id !== r.id &&
              x.Quotation === q.name &&
              x.status === "Recorded",
          )
          .reduce((s, x) => s + Number(x.Amount), Number(r.Amount)) >
          Number(q.Total)
      )
        return warn("Check the reference and outstanding amount.");
    }
    if (r.Email && !z.email().safeParse(r.Email).success)
      return warn("Enter a valid email.");
    if (
      [quote, project].includes(m) &&
      !validCount(r.Plan, Number(r.PageCount ?? 4))
    )
      return warn(scopeLabel(r.Plan));
    save(next);
  }
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <h2>
        {record.id ? "Details" : "Create"} · {m}
      </h2>
      {locked && <p>Locked mock record</p>}
      <fieldset disabled={locked} className="grid gap-4 sm:grid-cols-2 my-5">
        {keys.map((k) => {
          const type = [
            "Amount",
            "Total",
            "Advance",
            "Version",
            "Order",
          ].includes(k)
            ? "number"
            : ["Deadline", "Date", "Expiry"].includes(k)
              ? "date"
              : k === "Email"
                ? "email"
                : k === "Color"
                  ? "color"
                  : k === "Demo URL"
                    ? "url"
                    : "text";
          const props = {
            value: r[k] || "",
            required:
              !["Notes", "Extras", "Demo URL"].includes(k) &&
              (k !== "Date" || m === pay),
            onChange: (
              e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
            ) =>
              set({
                ...r,
                ...(["Technology", "Category", "Plan"].includes(k)
                  ? { Template: "" }
                  : {}),
                [k]: e.target.value,
              }),
          };
          return (
            <label key={k}>
              {k === "Plan" && m === tpl
                ? "Default plan (all standard plans supported)"
                : k === "name"
                  ? "Name"
                  : k === "status"
                    ? "Status"
                    : k}
              {props.required ? " *" : ""}
              {options[k] ? (
                <select {...props}>
                  <option value="">Select {k}</option>
                  {options[k].map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              ) : (
                <input
                  {...props}
                  type={type}
                  min={k === "Advance" ? 0 : 1}
                  maxLength={160}
                  pattern={
                    k === "Phone"
                      ? "[+0-9 ]{7,18}"
                      : k === "Slug"
                        ? "[a-z0-9]+(-[a-z0-9]+)*"
                        : undefined
                  }
                  readOnly={
                    !!record.id &&
                    k === "name" &&
                    ![brand, settings].includes(m)
                  }
                />
              )}
            </label>
          );
        })}
        {[quote, project].includes(m) && (
          <label>
            Page count · {scopeLabel(r.Plan)}
            <input
              type="number"
              required
              min={1}
              max={
                Number.isFinite(pageLimit(r.Plan))
                  ? pageLimit(r.Plan)
                  : undefined
              }
              value={r.PageCount ?? "4"}
              onChange={(e) => set({ ...r, PageCount: e.target.value })}
            />
          </label>
        )}
        {m === tpl && (
          <label>
            Mock ZIP · filename only
            <input
              type="file"
              accept=".zip"
              onChange={(e) =>
                set({ ...r, Package: e.target.files?.[0]?.name || "" })
              }
            />
          </label>
        )}
      </fieldset>
      {m === quote && <p>Remaining ₹{(+r.Total || 0) - (+r.Advance || 0)}</p>}
      {m === pay && <p>Simulation only. No funds move.</p>}
      {error && <p role="alert">{error}</p>}
      {!locked && <button className="primary">Save changes</button>}
    </form>
  );
}
