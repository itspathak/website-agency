import { Inspiration, PlanStrip } from "./Collections";
import { forDisplay, scopeLabel, pageLimit, validCount } from "./model";
import { Entrance, Spotlight } from "./Studio";
import { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import {
  Layers,
  Menu,
  Moon,
  LogOut,
  LayoutDashboard,
  UserRound,
  Calendar,
  Users,
  FileText,
  Wallet,
  Grid2X2,
  Plus,
  Bell,
  ChartSpline,
  Heart,
  ArrowUpRight,
} from "lucide-react";
import {
  type Row,
  cat,
  tech,
  plan,
  tpl,
  quote,
  pay,
  project,
  brand,
  path,
  matches,
  plans,
} from "./model";
import { Cover, Preview, Dialog } from "./Showcase";
import { money } from "./Dashboard";
const menu: Record<string, string[]> = {
  Overview: ["Dashboard", "Notifications"],
  Sales: [
    "My leads",
    "Add lead",
    "Follow-ups",
    "Meetings",
    "My clients",
    "Add client",
  ],
  Catalog: ["New website order", cat, tech, plan, "Template gallery"],
  Finance: [quote, "Pending approvals", pay, "Pending payments"],
  Delivery: [
    "Client requirements",
    "Project tracking",
    "Website previews",
    "Change requests",
  ],
  Account: ["My performance", "Sales reports", "Profile", "Settings"],
};
const pages = Object.values(menu).flat();
const steps = [
  "Contact information",
  "Business details",
  "Website category",
  "Technology",
  "Plan",
  "Template demonstration",
  "Prepare quotation",
  "Create client account",
  "Invitation preview",
  "Payment tracking",
  "Review requirements",
  "Forward to admin",
];
const stages = [
  "New",
  "Contacted",
  "Interested",
  "Follow-up",
  "Quotation Sent",
  "Converted",
  "Lost",
];
const extras = [
  "Contact form",
  "WhatsApp",
  "Google Maps",
  "Social links",
  "Booking",
  "Payment gateway",
  "Domain",
  "Hosting",
  "Maintenance",
  "Custom functionality",
];
const items = [
  "Logo",
  "Company profile",
  "About us",
  "Products and services",
  "Website copy",
  "Images",
  "Videos",
  "Contact details",
  "Social links",
];
const uid = () => crypto.randomUUID();
const owner = "Aarav Shah";
const record = (
  module: string,
  name: string,
  data: Row = {},
  status = "Active",
): Row => ({ ...data, module, name, status, Employee: owner, id: uid() });
const today = () => new Date().toLocaleDateString("sv-SE");
const checked = (r: Row) => items.filter((k) => r[k] === "Yes").length;
const date = (r: Row) => r.When?.slice(0, 10);
const url = (s: string) => "/employee" + path(s);
type Props = {
  rows: Row[];
  commit: (rows: Row[], name: string) => void;
  dark: boolean;
  toggle: () => void;
};
export function Employee({ rows, commit, dark, toggle }: Props) {
  const nav = useNavigate(),
    { pathname } = useLocation();
  const screen = pages.find((n) => url(n) === pathname) || "Dashboard";
  const [open, show] = useState(false),
    [notice, msg] = useState(""),
    [forgot, reset] = useState(false),
    [draft, set] = useState<Row>(() =>
      JSON.parse(localStorage.getItem("salesDraft") || "{}"),
    ),
    [form, edit] = useState<Row>({}),
    [detail, inspect] = useState<Row>(),
    [preview, see] = useState<Row>(),
    [f, filter] = useState<Row>({}),
    [compare, pick] = useState<string[]>([]),
    [favorites, fav] = useState<string[]>(() =>
      JSON.parse(localStorage.getItem("salesFav") || "[]"),
    );
  const by = (m: string) => rows.filter((r) => r.module === m);
  const me = by("Employees").find(
    (x) => x.name === owner && x.status === "Active",
  );
  const agency = by(brand)[0];
  const mine = (m: string) =>
    by(m).filter((r) => r.Employee === owner && r.status !== "Archived");
  const clients = mine("Clients"),
    leads = mine("Leads"),
    quotes = mine(quote),
    tasks = mine("Follow-ups");
  const jobs = by(project).filter((r) =>
    clients.some((c) => c.name === r.Client),
  );
  const payments = by(pay).filter((r) =>
    quotes.some((q) => q.name === r.Quotation),
  );
  const paid = (q: Row) =>
    payments
      .filter((r) => r.Quotation === q.name && r.status === "Recorded")
      .reduce((a, r) => a + Number(r.Amount), 0);
  const pending = quotes.filter(
    (q) => q.status === "Accepted" && +q.Total > paid(q),
  );
  const go = (s: string) => {
    nav(url(s));
    show(false);
    inspect(undefined);
    msg("");
  };
  useEffect(() => {
    filter({});
    edit({});
    window.scrollTo(0, 0);
  }, [pathname]);
  const persist = (r: Row) => {
    localStorage.setItem("salesDraft", JSON.stringify(r));
    set(r);
  };
  const update = (changes: Row[], label: string) => {
    commit(
      [...changes, ...rows.filter((r) => !changes.some((c) => c.id === r.id))],
      label,
    );
    msg(label + " · saved locally");
  };
  const put = (r: Row) => update([r], r.name);
  const start = (r?: Row) => {
    if (draft.Step && !confirm("Replace your current saved draft?")) return;
    persist({
      Step: "0",
      Contact: r?.Contact || r?.name || "",
      Email: r?.Email || "",
      Phone: r?.Phone || "",
      Business: r?.Business || r?.name || "",
      Address: r?.Address || "",
      Lead: r?.module === "Leads" ? r.id : "",
      Category: r?.Category || "",
      Technology: r?.Technology || "",
      Plan: r?.Plan || "",
      Template: r?.Template || "",
      PageCount: r?.PageCount || "4",
      Existing:
        r?.module === "Clients"
          ? r.id
          : clients.find((c) => c.name === r?.Client)?.id || "",
    });
    go("New website order");
  };
  const active = (m: string) => by(m).filter((r) => r.status === "Active");
  const templates = by(tpl).filter((r) => matches(rows, r, {}));
  const step = Number(draft.Step || 0);
  const choose = (k: string, v: string) =>
    v === draft[k]
      ? undefined
      : persist({
          ...draft,
          ...(k === "Category"
            ? { Technology: "", Plan: "", Template: "" }
            : k === "Technology"
              ? { Plan: "", Template: "" }
              : k === "Plan"
                ? { Template: "", PageCount: "4" }
                : {}),
          [k]: v,
        });
  const amt =
    (plans.indexOf(draft.Plan) + 1 || 1) * 25000 +
    extras.filter((k) => draft[k] === "Yes").length * 2500;
  const tax = Math.round(amt * 0.18),
    total = amt + tax;
  const field = (
    k: string,
    r = form,
    change: (r: Row) => void = edit,
    choices?: string[],
    optional = false,
  ) => {
    const props = {
      required: !optional,
      value: r[k] || "",
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
        change({ ...r, [k]: e.target.value }),
    };
    return (
      <label key={k}>
        {k}
        {optional ? "" : " *"}
        {choices ? (
          <select {...props}>
            <option value="">Choose</option>
            {choices.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        ) : (
          <input
            {...props}
            readOnly={!!r.Existing && k === "Business"}
            type={
              k === "Email"
                ? "email"
                : k === "When"
                  ? "datetime-local"
                  : k === "Budget" || k === "Discount request"
                    ? "number"
                    : "text"
            }
            min={0}
            maxLength={250}
            pattern={
              ["Phone", "WhatsApp"].includes(k) ? "[+0-9 ]{7,18}" : undefined
            }
          />
        )}
      </label>
    );
  };
  const checks = (keys: string[], r: Row, change: (v: Row) => void) => (
    <div className="checks">
      {keys.map((k) => (
        <label key={k}>
          <input
            type="checkbox"
            checked={r[k] === "Yes"}
            onChange={(e) =>
              change({ ...r, [k]: e.target.checked ? "Yes" : "No" })
            }
          />
          {k}
        </label>
      ))}
    </div>
  );
  const summary = (r: Row) => (
    <dl>
      {Object.entries(r)
        .filter(([k, v]) => v && !["module", "id", "Shot"].includes(k))
        .map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
    </dl>
  );
  const gallery = (wizard = false) => {
    const list = templates
      .filter(
        (r) =>
          matches(rows, r, wizard ? draft : f) &&
          (wizard ||
            ((!f.Fav || favorites.includes(r.id)) &&
              [r.name, r.Features, r.Description]
                .join(" ")
                .toLowerCase()
                .includes((f.Search || "").toLowerCase()))),
      )
      .map((r) => forDisplay(rows, r, wizard ? draft.Plan : f.Plan));
    return (
      <>
        {!wizard && (
          <>
            <PlanStrip
              rows={rows}
              value={f.Plan}
              onChange={(Plan) => filter({ ...f, Plan })}
            />
            <Inspiration />
          </>
        )}
        {!wizard && <Spotlight items={list} open={see} />}
        {!wizard && (
          <div className="filters">
            {field("Search", f, filter, undefined, true)}
            {[cat, tech, plan].map((m, i) =>
              field(
                ["Category", "Technology", "Plan"][i],
                f,
                filter,
                active(m).map((x) => x.name),
                true,
              ),
            )}
            <button onClick={() => filter({ ...f, Fav: f.Fav ? "" : "yes" })}>
              {f.Fav ? "Show all" : "♥ Favourites"}
            </button>
            <button onClick={() => filter({})}>Reset</button>
          </div>
        )}
        {!!compare.length && (
          <div className="panel">
            <div className="line">
              <h2>Compare designs</h2>
              <button onClick={() => pick([])}>Clear</button>
            </div>
            <div className="cards">
              {list
                .filter((r) => compare.includes(r.id))
                .map((r) => (
                  <div key={r.id}>
                    <Cover r={r} />
                    <h2>{r.name}</h2>
                    <p>
                      {r.Technology} · {r.PlanLabel || r.Plan}
                    </p>
                    {r.Features}
                    <p>{r.Pages}</p>
                    <button onClick={() => see(r)}>Preview</button>
                  </div>
                ))}
            </div>
          </div>
        )}
        <div className="cards">
          {list.map((r) => (
            <section
              className={"panel " + (draft.Template === r.name ? "chosen" : "")}
              key={r.id}
            >
              <button className="w-full" onClick={() => see(r)}>
                <Cover r={r} />
              </button>
              <div className="line">
                <h2>{r.name}</h2>
                <button
                  aria-label="Favourite"
                  onClick={() => {
                    const a = favorites.includes(r.id)
                      ? favorites.filter((x) => x !== r.id)
                      : [...favorites, r.id];
                    fav(a);
                    localStorage.setItem("salesFav", JSON.stringify(a));
                  }}
                >
                  <Heart
                    size={18}
                    fill={favorites.includes(r.id) ? "currentColor" : "none"}
                  />
                </button>
              </div>
              <small>
                {r.Shot ? "Site capture" : "Demo design"} · {r.Category}
              </small>
              <p>
                {r.Technology} · {r.PlanLabel || r.Plan}
              </p>
              <div className="filters mt-4">
                <button onClick={() => see(r)}>Preview</button>
                <button
                  onClick={() =>
                    pick(
                      compare.includes(r.id)
                        ? compare.filter((x) => x !== r.id)
                        : [...compare.slice(-2), r.id],
                    )
                  }
                >
                  {compare.includes(r.id) ? "Remove" : "Compare"}
                </button>
                {wizard && (
                  <button onClick={() => choose("Template", r.name)}>
                    {draft.Template === r.name ? "Selected ✓" : "Select"}
                  </button>
                )}
              </div>
            </section>
          ))}
        </div>
        {!list.length && (
          <p className="panel">
            No compatible templates. Change your selection.
          </p>
        )}
      </>
    );
  };
  const catalog = (m: string, wizard = false) => {
    const k = m === tech ? "Technology" : m === cat ? "Category" : "Plan";
    const options = active(m).filter(
      (r) =>
        !wizard ||
        templates.some((t) =>
          matches(rows, t, {
            Category: m === cat ? "" : draft.Category,
            Technology: m === plan ? draft.Technology : "",
            [k]: r.name,
          }),
        ),
    );
    return (
      <div className="cards">
        {options.map((r) => (
          <section
            className={"panel " + (draft[k] === r.name ? "chosen" : "")}
            key={r.id}
          >
            <h2>
              {r.Logo} {r.name}
            </h2>
            <p>{r.Description}</p>
            <p>
              {r.Advantages} {r["Suitable for"]}
            </p>
            <p>
              {r["Included services"]} {r.Limitations}
            </p>
            <button
              className="mt-4"
              onClick={() => {
                if (wizard) choose(k, r.name);
                else {
                  go("Template gallery");
                  sessionStorage.setItem(
                    "catalogFilter",
                    JSON.stringify({ [k]: r.name }),
                  );
                }
              }}
            >
              {wizard
                ? draft[k] === r.name
                  ? "Selected ✓"
                  : "Select"
                : "View designs →"}
            </button>
          </section>
        ))}
        {m === tech && (
          <section className="panel">
            <h2>Help me choose</h2>
            <p>
              WordPress for editing, HTML for simple pages, React for
              interactive apps and Next.js for server rendering. Confirm your
              preference above after reviewing budget and hosting.
            </p>
          </section>
        )}
      </div>
    );
  };
  useEffect(() => {
    if (screen === "Template gallery") {
      filter(JSON.parse(sessionStorage.getItem("catalogFilter") || "{}"));
      sessionStorage.removeItem("catalogFilter");
    }
  }, [screen]);
  function finish() {
    if (!validCount(draft.Plan, Number(draft.PageCount ?? 4)))
      return msg(scopeLabel(draft.Plan));
    const existing = clients.find((c) => c.id === draft.Existing);
    if (
      !existing &&
      by("Clients").some(
        (c) => c.name.toLowerCase() === draft.Business.trim().toLowerCase(),
      )
    )
      return msg("Business already exists. Start from My clients.");
    if (
      !templates.some(
        (t) => matches(rows, t, draft) && t.name === draft.Template,
      )
    )
      return msg("Catalog changed. Recheck your selection.");
    const Client = draft.Business.trim(),
      contact = {
        Contact: draft.Contact,
        Email: draft.Email,
        Phone: draft.Phone,
        Address: draft.Address,
      };
    const client = existing
      ? { ...existing, ...contact }
      : record("Clients", Client, contact);
    const name = "QT-" + uid().slice(0, 7).toUpperCase();
    const q = record(
      quote,
      name,
      {
        Client,
        Category: draft.Category,
        Technology: draft.Technology,
        Plan: draft.Plan,
        PageCount: draft.PageCount || "4",
        Template: draft.Template,
        Scope: draft.Scope,
        Extras: extras.filter((k) => draft[k] === "Yes").join(", "),
        Total: String(total),
        Advance: String(Math.ceil(total / 2)),
        "Tax details": "Demo GST 18% · INR " + tax,
        Terms: "Balance before launch",
        Expiry: new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10),
        Version: "1",
        "Included services": "Responsive design, SEO, AEO, GEO, CTA",
        "Discount request": draft["Discount request"] || "0",
        Date: today(),
      },
      "Pending approval",
    );
    const lead = leads.find((l) => l.id === draft.Lead);
    update(
      [
        client,
        q,
        record(
          "Approvals",
          name,
          { Notes: Client + " · " + draft.Template, Date: today() },
          "Pending",
        ),
        record(
          "Requirements",
          Client + " · " + name,
          {
            Client,
            Quotation: name,
            ...Object.fromEntries(items.map((k) => [k, draft[k] || "No"])),
            Notes: draft.Notes || "",
            Date: today(),
          },
          "Pending",
        ),
        record("Notifications", name + " forwarded to admin", {
          Notes: Client,
          Date: today(),
        }),
        ...(lead ? [{ ...lead, status: "Converted" }] : []),
      ],
      name,
    );
    persist({});
    go(quote);
    inspect(q);
  }
  function wizard() {
    const next = () => {
      msg("");
      persist({ ...draft, Step: String(step + 1) });
      window.scrollTo(0, 0);
    };
    const key = ["", "", "Category", "Technology", "Plan", "Template"][step];
    return (
      <>
        <section className="panel">
          <div className="line">
            <small>STEP {step + 1} / 12 · Auto-saved locally</small>
            <button onClick={() => start()}>Start over</button>
          </div>
          <progress className="w-full" max={12} value={step + 1} />
          <h2>{steps[step]}</h2>
          <p>
            {[
              draft.Business,
              draft.Category,
              draft.Technology,
              draft.Plan,
              draft.Template,
            ]
              .filter(Boolean)
              .join(" / ")}
          </p>
        </section>
        {step >= 2 && step <= 5 ? (
          step === 5 ? (
            gallery(true)
          ) : (
            catalog([cat, tech, plan][step - 2], true)
          )
        ) : (
          <form
            className="panel grid gap-4 my-4"
            id="wizard"
            onSubmit={(e) => {
              e.preventDefault();
              if (step === 11) finish();
              else next();
            }}
          >
            {step < 2 &&
              (step
                ? ["Business", "Address"]
                : ["Contact", "Email", "Phone"]
              ).map((k) => field(k, draft, persist))}
            {step === 6 && (
              <>
                {field("Scope", draft, persist)}
                <label>
                  {scopeLabel(draft.Plan)}
                  <input
                    type="number"
                    aria-label="Page count"
                    min="1"
                    max={
                      Number.isFinite(pageLimit(draft.Plan))
                        ? pageLimit(draft.Plan)
                        : undefined
                    }
                    required
                    value={draft.PageCount ?? "4"}
                    onChange={(e) =>
                      persist({ ...draft, PageCount: e.target.value })
                    }
                  />
                </label>
                {checks(extras, draft, persist)}
                {field("Discount request", draft, persist, undefined, true)}
                <p>
                  Protected demo rate · {money(amt)} + GST {money(tax)}
                </p>
                <h2>
                  Total {money(total)} · Advance {money(Math.ceil(total / 2))}
                </h2>
                <small>Mock INR rates · discount requires admin review</small>
              </>
            )}
            {step === 7 && (
              <>
                <p>Client account will be saved when forwarded.</p>
                {summary({
                  Contact: draft.Contact,
                  Business: draft.Business,
                  Email: draft.Email,
                  Phone: draft.Phone,
                })}
              </>
            )}
            {step === 8 && (
              <>
                <h2>
                  Welcome to {agency.name}, {draft.Contact}
                </h2>
                <p>
                  Invitation for {draft.Email} · mock only. No link or email
                  will be sent.
                </p>
              </>
            )}
            {step === 9 && (
              <>
                <h2>Awaiting quotation approval</h2>
                <p>
                  Received ₹0 · Remaining {money(total)}. Track payments after
                  acceptance.
                </p>
              </>
            )}
            {step === 10 && (
              <>
                {checks(items, draft, persist)}
                <p>
                  {checked(draft)} of {items.length} received
                </p>
                {field("Notes", draft, persist, undefined, true)}
              </>
            )}
            {step === 11 && summary({ ...draft, Total: money(total) })}
          </form>
        )}
        <div className="filters">
          <button
            disabled={!step}
            onClick={() => {
              persist({ ...draft, Step: String(step - 1) });
              msg("");
            }}
          >
            Back
          </button>
          <button onClick={() => go("Dashboard")}>Save & exit</button>
          {step >= 2 && step <= 5 ? (
            <button className="primary" disabled={!draft[key]} onClick={next}>
              Continue
            </button>
          ) : (
            <button className="primary" form="wizard">
              {step === 11 ? "Forward to admin" : "Continue"}
            </button>
          )}
        </div>
      </>
    );
  }

  const isLead = screen === "Add lead",
    isTask = ["Follow-ups", "Meetings"].includes(screen);
  function entry() {
    const module = isTask ? "Follow-ups" : isLead ? "Leads" : "Clients";
    return (
      <form
        className="panel grid gap-4 sm:grid-cols-2 mb-5"
        onSubmit={(e) => {
          e.preventDefault();
          const name = isTask
            ? form.Customer + " · " + form.When
            : isLead
              ? form.Contact
              : form.Business;
          if (
            !name.trim() ||
            (!isTask && by(module).some((x) => x.name === name))
          )
            return msg("Choose a unique name.");
          put(
            record(
              module,
              name,
              { ...form, Date: today(), ...(isTask ? { Kind: screen } : {}) },
              isTask ? "Pending" : isLead ? "New" : "Active",
            ),
          );
          edit({});
          if (!isTask) go(isLead ? "My leads" : "My clients");
        }}
      >
        {isTask ? (
          <>
            {field(
              "Customer",
              form,
              edit,
              [...leads, ...clients].map((x) => x.name),
            )}
            {field("When")}
          </>
        ) : (
          <>
            {["Contact", "Business", "Email", "Phone", "Address"].map((k) =>
              field(k),
            )}
            {field(
              "Category",
              form,
              edit,
              active(cat).map((x) => x.name),
            )}
            {["WhatsApp", "Budget", "Source", "Requirements"].map((k) =>
              field(k, form, edit, undefined, true),
            )}
          </>
        )}
        {field("Notes", form, edit, undefined, true)}
        <button className="primary">
          Save {isTask ? "appointment" : isLead ? "lead" : "client"}
        </button>
      </form>
    );
  }
  const metrics: [string, number, string][] = [
    ["My leads", leads.length, "My leads"],
    [
      "Follow-ups today",
      tasks.filter((t) => date(t) === today() && t.status === "Pending").length,
      "Follow-ups",
    ],
    ["My clients", clients.length, "My clients"],
    [
      "Active projects",
      jobs.filter((r) => !["Live", "Archived"].includes(r.status)).length,
      "Project tracking",
    ],
    [
      "Converted leads",
      leads.filter((r) => r.status === "Converted").length,
      "My leads",
    ],
    [
      "Pending approvals",
      quotes.filter((q) => q.status === "Pending approval").length,
      "Pending approvals",
    ],
    ["Pending balances", pending.length, "Pending payments"],
    [
      "Upcoming meetings",
      tasks.filter(
        (t) =>
          t.Kind === "Meetings" && date(t) >= today() && t.status === "Pending",
      ).length,
      "Meetings",
    ],
  ];
  const data: Record<string, Row[]> = {
    "My leads": leads,
    "My clients": clients,
    "Follow-ups": tasks,
    Meetings: tasks.filter((r) => r.Kind === "Meetings"),
    Quotations: quotes,
    "Pending approvals": quotes.filter((q) => q.status === "Pending approval"),
    Payments: payments,
    "Pending payments": pending,
    "Client requirements": mine("Requirements"),
    "Project tracking": jobs,
    "Website previews": jobs,
    "Change requests": mine("Change requests"),
    Notifications: [
      ...mine("Notifications"),
      ...by("Notifications").filter(
        (r) => !r.Employee && clients.some((c) => r.name.startsWith(c.name)),
      ),
      ...tasks.filter((t) => t.status === "Pending" && date(t) <= today()),
    ],
  };
  const list = data[screen] || [];
  function records() {
    return (
      <>
        {isTask && entry()}
        {screen === "Change requests" && (
          <form
            className="filters panel"
            onSubmit={(e) => {
              e.preventDefault();
              put(
                record(
                  screen,
                  form.Project,
                  { ...form, Date: today() },
                  "Pending",
                ),
              );
              edit({});
            }}
          >
            {field(
              "Project",
              form,
              edit,
              jobs.map((j) => j.name),
            )}
            {field("Notes")}
            <button className="primary">Submit request</button>
          </form>
        )}
        <div className="filters my-4">
          {field("Search", f, filter, undefined, true)}
          {field(
            "Status",
            f,
            filter,
            [...new Set(list.map((r) => r.status))],
            true,
          )}
          {screen === "My leads" && (
            <button onClick={() => go("Add lead")}>+ Add lead</button>
          )}
          {screen === "My clients" && (
            <button onClick={() => go("Add client")}>+ Add client</button>
          )}
        </div>
        {!list.some(match) && (
          <section className="panel">No matching records</section>
        )}
        {list.filter(match).map((r) => {
          const t = templates.find((t) => t.name === r.Template);
          return (
            <section key={r.id} className="panel line flex-wrap">
              <div>
                <h2>{r.name}</h2>
                <p>
                  {[
                    r.Business,
                    r.Client,
                    r.Email,
                    r.Technology,
                    r.Deadline,
                    r.Notes,
                    r.Quotation,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
                {r.module === quote && (
                  <p>
                    {money(+r.Total)} · Paid {money(paid(r))} · Remaining{" "}
                    {money(+r.Total - paid(r))}
                  </p>
                )}
                {r.module === pay && (
                  <p>
                    {money(+r.Amount)} · {r.Date}
                  </p>
                )}
                {r.module === "Requirements" && (
                  <p>
                    {Math.round((checked(r) / items.length) * 100)}% received
                  </p>
                )}
                {r.When &&
                  r.status === "Pending" &&
                  new Date(r.When) < new Date() && <b>Overdue</b>}
              </div>
              <div className="filters">
                <span className="badge">{r.status}</span>
                {r.module === "Leads" && (
                  <select
                    aria-label="Lead stage"
                    value={r.status}
                    onChange={(e) => put({ ...r, status: e.target.value })}
                  >
                    {stages.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                )}
                {["Leads", "Clients"].includes(r.module) && (
                  <button onClick={() => start(r)}>Start order</button>
                )}
                {r.module === "Follow-ups" && r.status === "Pending" && (
                  <button onClick={() => put({ ...r, status: "Done" })}>
                    Mark done
                  </button>
                )}
                {t && <button onClick={() => see(t)}>Preview</button>}
                <button onClick={() => inspect(r)}>Details →</button>
              </div>
            </section>
          );
        })}
      </>
    );
  }
  function match(r: Row) {
    return (
      (!f.Status || f.Status === r.status) &&
      Object.values(r)
        .join(" ")
        .toLowerCase()
        .includes((f.Search || "").toLowerCase())
    );
  }
  const home = screen === "Dashboard";
  function report() {
    const period = f.Month ?? today().slice(0, 7);
    const revenue = payments
      .filter((r) => r.Date.startsWith(period) && r.status === "Recorded")
      .reduce((s, r) => s + Number(r.Amount), 0);
    return (
      <>
        {draft.Step && (
          <button
            className="panel line"
            onClick={() => go("New website order")}
          >
            Resume {draft.Business || "draft"} · {steps[step]} <ArrowUpRight />
          </button>
        )}
        <div className="metrics">
          {metrics.map(([title, n, target], i) => {
            const Icon = [Users, Calendar, UserRound, Grid2X2][i % 4];
            return (
              <button
                key={title}
                className="panel metric"
                onClick={() => go(target)}
              >
                <span className="flex gap-2 items-center">
                  <i>
                    <Icon size={17} />
                  </i>
                  {title}
                </span>
                <strong>{n}</strong>
              </button>
            );
          })}
        </div>
        <div className="charts">
          <section className="panel">
            <div className="line flex-wrap">
              <h2>Sales collected</h2>
              <input
                type="month"
                aria-label="Reporting month"
                value={period}
                onChange={(e) => filter({ Month: e.target.value })}
              />
            </div>
            <strong>{money(revenue)}</strong>
            <p>
              All-time conversion ·{" "}
              {Math.round(
                (100 * leads.filter((l) => l.status === "Converted").length) /
                  Math.max(1, leads.length),
              )}
              %
            </p>
            {payments
              .filter((p) => p.Date.startsWith(period))
              .map((p) => (
                <button key={p.id} className="line" onClick={() => inspect(p)}>
                  {p.Date} · {p.Quotation}
                  <b>{money(+p.Amount)}</b>
                </button>
              ))}
          </section>
          <section className="panel">
            <h2>Recent activity</h2>
            {[...mine("Notifications"), ...tasks, ...quotes]
              .slice(0, 6)
              .map((r) => (
                <button className="line" key={r.id} onClick={() => inspect(r)}>
                  {r.name}
                  <span className="badge">{r.status}</span>
                </button>
              ))}
          </section>
        </div>
        <h2>Featured designs</h2>
        <div className="cards">
          {templates
            .filter((t) => t.Shot)
            .map((t) => (
              <button
                className="panel text-left"
                key={t.id}
                onClick={() => see(t)}
              >
                <Cover r={t} />
                <div className="line">
                  {t.name}
                  <ArrowUpRight />
                </div>
              </button>
            ))}
        </div>
      </>
    );
  }
  if (
    pathname === "/employee/login" ||
    !sessionStorage.getItem("employee") ||
    !me
  )
    return (
      <main className="portal-login">
        <Entrance />
        <form
          className="panel grid gap-4 w-80"
          onSubmit={(e) => {
            e.preventDefault();
            if (forgot)
              return msg("Demo only. Use password studio. No email sent.");
            if (me && form.Email === me.Email && form.Password === "studio") {
              sessionStorage.setItem("employee", owner);
              go(pathname === "/employee/login" ? "Dashboard" : screen);
            } else msg("Check demo details or active status");
          }}
        >
          <Layers />
          <h1>{forgot ? "Reset password" : "Employee login"}</h1>
          <p>Demo · {me?.Email || "Account inactive"} / studio</p>
          {field("Email")}
          {!forgot && (
            <label>
              Password
              <input
                type="password"
                required
                onChange={(e) => edit({ ...form, Password: e.target.value })}
              />
            </label>
          )}
          <button className="primary">
            {forgot ? "Preview reset" : "Sign in"}
          </button>
          <button type="button" onClick={() => reset(!forgot)}>
            {forgot ? "Back" : "Forgot password?"}
          </button>
          <p>{notice}</p>
          <Link to="/login">Admin login →</Link>
        </form>
      </main>
    );
  return (
    <div
      className={dark ? "app sales dark" : "app sales"}
      style={{ "--primary": agency.Color } as React.CSSProperties}
    >
      {open && (
        <button
          className="fixed inset-0 z-20 bg-black/40"
          aria-label="Close menu"
          onClick={() => show(false)}
        />
      )}
      <aside className={open ? "open" : ""}>
        <div className="logo">
          <i>
            <Layers />
          </i>
          {agency.name}
        </div>
        <nav>
          {Object.entries(menu).map(([g, links], i) => {
            const Icon = [
              LayoutDashboard,
              Users,
              Grid2X2,
              Wallet,
              FileText,
              ChartSpline,
            ][i];
            return (
              <div key={g}>
                <small>{g}</small>
                {links.map((s) => (
                  <button
                    key={s}
                    className={s === screen ? "current" : ""}
                    onClick={() => go(s)}
                  >
                    <Icon size={17} />
                    {s}
                  </button>
                ))}
              </div>
            );
          })}
        </nav>
        <button
          className="account"
          onClick={() => {
            sessionStorage.removeItem("employee");
            go("Login");
          }}
        >
          <i>AS</i>
          <div>
            {owner}
            <small>Sales executive</small>
          </div>
          <LogOut size={17} />
        </button>
      </aside>
      <main className="workspace">
        <header>
          <button
            aria-label="Menu"
            className="mobile"
            onClick={() => show(true)}
          >
            <Menu />
          </button>
          <b>Employee portal</b>
          <button className="ml-auto" aria-label="Theme" onClick={toggle}>
            <Moon />
          </button>
          <button aria-label="Alerts" onClick={() => go("Notifications")}>
            <Bell />
          </button>
          <button onClick={() => go("Profile")}>
            <i>AS</i>
          </button>
        </header>
        <article>
          <div className="line title">
            <div>
              <h1>{home ? "Welcome, Aarav" : screen}</h1>
              <p>Sales workspace · Mock data</p>
            </div>
            {screen !== "New website order" && (
              <button
                className="primary"
                onClick={() => go("New website order")}
              >
                <Plus size={16} />
                {draft.Step ? "Resume order" : "New order"}
              </button>
            )}
          </div>
          {notice && (
            <p role="status" className="panel mb-4">
              {notice}
            </p>
          )}
          {home || screen === "My performance" || screen === "Sales reports" ? (
            report()
          ) : screen === "Template gallery" ? (
            gallery()
          ) : [cat, tech, plan].includes(screen) ? (
            catalog(screen)
          ) : screen === "New website order" ? (
            wizard()
          ) : isLead || screen === "Add client" ? (
            entry()
          ) : screen === "Profile" ? (
            <section className="panel">{summary(me)}</section>
          ) : screen === "Settings" ? (
            <section className="panel">
              <button onClick={toggle}>
                Switch to {dark ? "light" : "dark"} mode
              </button>
            </section>
          ) : (
            records()
          )}
        </article>
      </main>
      {detail && (
        <Dialog close={() => inspect(undefined)}>
          <h2>
            {agency.name} ·{" "}
            {detail.module === pay ? "Receipt preview" : detail.module}
          </h2>
          {summary(detail)}
          {detail.module === quote && (
            <>
              <p>
                INR · Paid {money(paid(detail))} · Remaining{" "}
                {money(+detail.Total - paid(detail))}
              </p>
              <p>
                Payment reminder preview · {detail.Client}, please review the
                balance for {detail.name}. No live link.
              </p>
            </>
          )}
          {detail.module === "Requirements" && (
            <>
              {checks(items, detail, inspect)}
              <button
                onClick={() => {
                  put({
                    ...detail,
                    status:
                      checked(detail) === items.length
                        ? "Submitted"
                        : "Pending",
                  });
                  inspect(undefined);
                }}
              >
                Save review
              </button>
            </>
          )}
          {detail.module === "Clients" && (
            <>
              <p>Mock invitation · {detail.Email}</p>
              {[...quotes, ...jobs]
                .filter((x) => x.Client === detail.name)
                .map((x) => (
                  <button
                    className="line"
                    key={x.id}
                    onClick={() => inspect(x)}
                  >
                    {x.name} →
                  </button>
                ))}
            </>
          )}
          <div className="filters mt-4">
            <button onClick={() => window.print()}>Print / Save PDF</button>
            <button
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(
                    Object.entries(detail)
                      .map(([k, v]) => k + ": " + v)
                      .join("\n"),
                  );
                  alert("Copied for sharing");
                } catch {
                  alert("Clipboard unavailable");
                }
              }}
            >
              Copy for sharing
            </button>
          </div>
        </Dialog>
      )}
      {preview && (
        <Dialog close={() => see(undefined)}>
          <Preview r={preview} />
        </Dialog>
      )}
    </div>
  );
}
