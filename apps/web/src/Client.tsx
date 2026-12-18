import { Inspiration, PlanStrip } from "./Collections";
import { forDisplay, scopeLabel, pageLimit, countPages } from "./model";
import { validCount } from "./model";
import { Entrance, Spotlight } from "./Studio";
import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Layers,
  Menu,
  Moon,
  Bell,
  LogOut,
  Home,
  UserRound,
  Building,
  Grid2X2,
  Code,
  Boxes,
  LayoutTemplate,
  FileText,
  Wallet,
  ClipboardList,
  Folder,
  Monitor,
  MessageSquare,
  Globe,
  PenLine,
  LifeBuoy,
  CheckCircle,
  ChevronRight,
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
const pages = [
  "Dashboard",
  "My profile",
  "My business",
  "Website category",
  "Website technology",
  "Website plans",
  "Website templates",
  "My quotations",
  "Payments",
  "Website requirements",
  "My projects",
  "Website preview",
  "Change requests",
  "My websites",
  "Website content",
  "Support",
  "Notifications",
];
const icons = [
  Home,
  UserRound,
  Building,
  Grid2X2,
  Code,
  Boxes,
  LayoutTemplate,
  FileText,
  Wallet,
  ClipboardList,
  Folder,
  Monitor,
  MessageSquare,
  Globe,
  PenLine,
  LifeBuoy,
  Bell,
];
const uid = () => crypto.randomUUID();
const today = () => new Date().toISOString().slice(0, 10);
const demo = "Northline Studio";
const email = "client@example.com";
const route = (i: number) => "/client" + path(pages[i]);
const journey = [
  "Planning",
  "In development",
  "Quality assurance",
  "Client review",
  "Approved",
  "Live",
];
const basic = [
  "Business description",
  "Website objective",
  "Target audience",
  "Brand colors",
  "Contact details",
  "Required pages",
];
const extra: Record<string, string[]> = {
  WordPress: [
    "Existing website URL",
    "Migration needs",
    "Blog and editable content",
    "Approved plugins",
  ],
  HTML: ["Contact form recipient", "Static pages"],
  React: ["Interactions", "Data sources"],
  "Next.js": ["Dynamic routes", "Search priorities"],
};
const special: Record<string, string> = {
  Restaurant: "Menu and opening hours",
  Healthcare: "Services and appointment details",
  Education: "Courses and admissions",
  Architecture: "Portfolio projects",
  Retail: "Product catalog",
  Manufacturing: "Product specifications",
};
const contentFields = [
  "Phone",
  "Email",
  "Address",
  "Opening hours",
  "Approved text",
  "Services",
];
const details = [
  "Category",
  "Technology",
  "Plan",
  "Template",
  "Scope",
  "Included services",
  "Extras",
  "Tax details",
  "Terms",
  "Expiry",
];
const format = (r: Row, keys: string[]) => (
  <dl>
    {keys
      .filter((k) => r[k])
      .map((k) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{r[k]}</dd>
        </div>
      ))}
  </dl>
);
function demoRows() {
  const base = { Employee: "Aarav Shah", Client: demo };
  const result: Row[] = [
    {
      ...base,
      id: uid(),
      module: "Clients",
      name: demo,
      Email: email,
      Phone: "+91 90000 00111",
      Contact: "Nisha",
      status: "Active",
    },
  ];
  for (const [i, name] of [
    "Studio portfolio",
    "Design journal",
    "Campaign page",
  ].entries()) {
    const Quotation = "NL-20" + i;
    const selection = {
      ...base,
      Quotation,
      Technology: ["WordPress", "React", "HTML"][i],
      Category: ["Architecture", "Architecture", "Education"][i],
      Plan: plans[0],
      Template: ["Linea", "Vault", "Global Degree Hub"][i],
      Scope: name,
    };
    result.push({
      ...selection,
      id: uid(),
      module: quote,
      name: Quotation,
      status: i === 2 ? "Sent" : "Accepted",
      Total: "50000",
      Advance: "25000",
      Version: "1",
      Expiry: "2028-12-31",
      "Included services": "Responsive layout, SEO, AEO, GEO, CTA",
      "Tax details": "Inclusive · demo INR",
      Terms: "Balance after approval",
    });
    if (i === 2) continue;
    result.push({
      ...selection,
      id: uid(),
      module: project,
      name,
      status: i ? "Live" : "Client review",
      Deadline: "2027-02-28",
      Version: "1",
      Developer: "Isha Das",
    });
    result.push({
      ...base,
      id: uid(),
      module: pay,
      name: "NL-P" + i,
      Quotation,
      Amount: i ? "50000" : "25000",
      Kind: "Advance",
      Reference: "NL-P" + i,
      status: "Recorded",
      Date: today(),
    });
  }
  return result;
}
type Props = {
  rows: Row[];
  commit: (next: Row[], name: string) => boolean;
  dark: boolean;
  toggle: () => void;
};
export function Client({ rows, commit, dark, toggle }: Props) {
  const { pathname } = useLocation(),
    nav = useNavigate();
  const screen = Math.max(
    0,
    pages.findIndex((_, i) => route(i) === pathname),
  );
  const [counts, setCounts] = useState<Row>({});
  const [open, show] = useState(false),
    [notice, msg] = useState(""),
    [preview, see] = useState<Row>(),
    [form, set] = useState<Row>({}),
    [focus, select] = useState(""),
    [reviewed, review] = useState(""),
    [filters, filter] = useState<Row>({});
  const busy = useRef(false);
  const by = (m: string) =>
    rows.filter((x) => x.module === m && x.status !== "Archived");
  const user = by("Clients").find(
    (r) => r.id === sessionStorage.getItem("clientID") && r.status === "Active",
  );
  const agency = by(brand)[0];
  function go(i: number, id = "") {
    select(id);
    show(false);
    nav(route(i));
    set({});
    msg("");
  }
  useEffect(() => {
    set({});
    msg("");
    window.scrollTo(0, 0);
  }, [pathname]);
  useEffect(() => {
    busy.current = false;
  }, [rows]);
  if (!user || pathname === "/client/login")
    return (
      <main className="portal-login">
        <Entrance />
        <form
          className="panel grid gap-4 w-80"
          onSubmit={(e) => {
            e.preventDefault();
            const login = form.Email?.trim().toLowerCase();
            const seeds =
              login === email &&
              !by("Clients").some((r) => r.Email === email || r.name === demo)
                ? demoRows()
                : [];
            const account = [...by("Clients"), ...seeds].find(
              (r) => r.status === "Active" && r.Email?.toLowerCase() === login,
            );
            if (!account || form.Password !== "studio")
              return msg("Use an active mock client email and demo password.");
            if (
              seeds.length &&
              !commit([...seeds, ...rows], "Client demo initialized")
            )
              return;
            sessionStorage.setItem("clientID", account.id);
            filter({});
            review("");
            go(pathname === "/client/login" ? 0 : screen);
          }}
        >
          <Layers />
          <h1>Client login</h1>
          <p>Demo · {email} / studio</p>
          <label>
            Email
            <input
              type="email"
              required
              onChange={(e) => set({ ...form, Email: e.target.value })}
            />
          </label>
          <label>
            Password
            <input
              type="password"
              required
              onChange={(e) => set({ ...form, Password: e.target.value })}
            />
          </label>
          <button className="primary">Sign in</button>
          <p role="alert">{notice}</p>
          <a href="/login">Agency login</a>
        </form>
      </main>
    );
  const client = user;
  const own = (m: string) => by(m).filter((r) => r.Client === client.name);
  const quotes = own(quote).filter((q) =>
    ["Sent", "Accepted", "Rejected", "Expired", "Cancelled"].includes(q.status),
  );
  const jobs = own(project);
  const payments = by(pay).filter((p) =>
    quotes.some((q) => q.name === p.Quotation),
  );
  const paid = (q: Row) =>
    payments
      .filter((p) => p.Quotation === q.name && p.status === "Recorded")
      .reduce((a, p) => a + Number(p.Amount), 0);
  const jobFor = (q: Row) =>
    jobs.find(
      (j) =>
        j.Quotation === q.name || (!j.Quotation && j.Template === q.Template),
    );
  const eligible = quotes.filter(
    (q) => q.status === "Accepted" && paid(q) >= +q.Advance,
  );
  const live = jobs.filter((j) => j.status === "Live");
  const templates = by(tpl).filter((t) => matches(rows, t, {}));
  const record = (
    module: string,
    name: string,
    values: Row = {},
    status = "Submitted",
  ): Row => ({
    ...values,
    Client: client.name,
    Employee: client.Employee,
    module,
    name,
    id: uid(),
    Date: today(),
    status,
  });
  function save(changes: Row[], label: string) {
    if (busy.current) return;
    busy.current = true;
    const log = record(
      "Notifications",
      label,
      { Notes: client.name },
      "Unread",
    );
    const ok = commit(
      [
        log,
        ...changes,
        ...rows.filter((x) => !changes.some((y) => x.id === y.id)),
      ],
      label,
    );
    if (!ok) {
      busy.current = false;
      return;
    }
    msg(label);
    set({});
  }
  const input = (
    k: string,
    source: Row = {},
    required = true,
    options?: string[],
  ) => (
    <label key={k}>
      {k}
      {required ? " *" : ""}
      {options ? (
        <select
          required={required}
          value={form[k] ?? source[k] ?? ""}
          onChange={(e) => set({ ...form, [k]: e.target.value })}
        >
          <option value="">Choose</option>
          {options.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      ) : (
        <input
          required={required}
          value={form[k] ?? source[k] ?? ""}
          type={k === "Email" ? "email" : "text"}
          pattern={k === "Phone" ? "[+0-9 ]{7,18}" : ".*\\S.*"}
          maxLength={k === "Required pages" ? undefined : 500}
          onChange={(e) => set({ ...form, [k]: e.target.value })}
        />
      )}
    </label>
  );
  const attachment = (k: string) => (
    <label key={k}>
      {k} · filename only
      <input
        type="file"
        accept=".png,.jpg,.jpeg,.webp,.pdf,.mp4"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (
            file &&
            (file.size > 10 * 1024 * 1024 ||
              !/[.](png|jpe?g|webp|pdf|mp4)$/i.test(file.name))
          ) {
            e.target.value = "";
            msg("Choose a supported file up to 10 MB.");
            return;
          }
          set({ ...form, [k]: file?.name || "" });
        }}
      />
    </label>
  );
  const wrap = (body: React.ReactNode, submit: () => void, title: string) => (
    <form
      className="panel grid gap-4 my-4"
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      {body}
      <button className="primary">{title}</button>
    </form>
  );
  const choose = (list: Row[]) => list.find((x) => x.id === focus) || list[0];
  const selector = (list: Row[]) =>
    list.length > 1 && (
      <select
        aria-label="Select record"
        value={choose(list).id}
        onChange={(e) => {
          select(e.target.value);
          set({});
          msg("");
        }}
      >
        {list.map((x) => (
          <option key={x.id} value={x.id}>
            {x.name}
          </option>
        ))}
      </select>
    );
  const empty = (s: string) => <section className="panel">{s}</section>;
  const badge = (s: string) => <span className="badge">{s}</span>;
  const history = (list: Row[]) =>
    list.map((x) => (
      <section key={x.id} className="panel my-3">
        <div className="line">
          <b>{x.name}</b>
          {badge(x.status)}
        </div>
        {format(x, [
          "Date",
          "Project",
          "Page",
          "Section",
          "Version",
          "Description",
          "Priority",
          "Attachment",
          "Amount",
          "Quotation",
        ])}
      </section>
    ));
  function catalog() {
    const keys = ["Category", "Technology", "Plan"];
    const index = screen - 3;
    const list = templates
      .filter((t) => matches(rows, t, filters))
      .map((t) => forDisplay(rows, t, filters.Plan));
    return (
      <>
        {screen === 6 && (
          <>
            <Spotlight items={list} open={see} />
            <PlanStrip
              rows={rows}
              value={filters.Plan}
              onChange={(Plan) => filter({ ...filters, Plan })}
            />
            <Inspiration />
            {filters.Plan && (
              <div className="scopePicker">
                <label>
                  Website pages
                  <input
                    aria-label="Website pages"
                    type="number"
                    required
                    min={1}
                    max={
                      Number.isFinite(pageLimit(filters.Plan))
                        ? pageLimit(filters.Plan)
                        : undefined
                    }
                    value={counts[filters.Plan] ?? "4"}
                    onChange={(e) =>
                      setCounts({ ...counts, [filters.Plan]: e.target.value })
                    }
                  />
                </label>
                <small>
                  {validCount(filters.Plan, Number(counts[filters.Plan] ?? 4))
                    ? scopeLabel(filters.Plan)
                    : "Enter a valid count. " + scopeLabel(filters.Plan)}
                </small>
                <b>{list.length} designs</b>
              </div>
            )}
          </>
        )}
        <div className="filters">
          {keys.map((k) => (
            <label key={k}>
              {k}
              <select
                value={filters[k] || ""}
                onChange={(e) =>
                  filter({
                    ...filters,
                    ...(k === "Category" ? { Technology: "" } : {}),
                    [k]: e.target.value,
                  })
                }
              >
                <option value="">All</option>
                {(k === "Plan"
                  ? by(plan)
                      .filter((r) => r.status === "Active")
                      .map((r) => r.name)
                  : [
                      ...new Set(
                        templates
                          .filter(
                            (t) =>
                              k !== "Technology" ||
                              !filters.Category ||
                              t.Category === filters.Category,
                          )
                          .map((t) => t[k]),
                      ),
                    ]
                ).map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
          ))}
          <button onClick={() => filter({})}>Reset</button>
        </div>
        {index === 1 && (
          <p>
            Need help? Choose WordPress for frequent edits, HTML for simple
            pages, React for interaction or Next.js for dynamic content. Ask
            Support for a recommendation.
          </p>
        )}
        <div className="cards">
          {(screen === 6
            ? list
            : by([cat, tech, plan][index]).filter(
                (r) =>
                  r.status === "Active" &&
                  templates.some((t) =>
                    matches(rows, t, {
                      ...filters,
                      ...(index === 0 ? { Technology: "" } : {}),
                      [keys[index]]: r.name,
                    }),
                  ),
              )
          ).map((r) => (
            <section key={r.id} className="panel">
              {screen === 6 && (
                <button
                  className="w-full"
                  aria-label={"Open " + r.name}
                  onClick={() => see(r)}
                >
                  <Cover r={r} />
                </button>
              )}
              <h2>{r.name}</h2>
              <p>{r.Description}</p>
              {format(r, [
                "Advantages",
                "Suitable for",
                "Included services",
                "Limitations",
                "Technology",
                "Category",
                "PlanLabel",
              ])}
              {screen === 6 && !filters.Plan && (
                <small>Quote plan · {scopeLabel(r.Plan)}</small>
              )}
              <div className="filters">
                {screen === 6 ? (
                  <>
                    <button onClick={() => see(r)}>Preview</button>
                    <button
                      disabled={
                        !validCount(r.Plan, Number(counts[r.Plan] ?? 4)) ||
                        own("Leads").some(
                          (l) =>
                            l.Template === r.name &&
                            l.Plan === r.Plan &&
                            l.PageCount === (counts[r.Plan] ?? "4"),
                        )
                      }
                      onClick={() =>
                        save(
                          [
                            record(
                              "Leads",
                              client.name + " · " + r.name,
                              {
                                Template: r.name,
                                Technology: r.Technology,
                                Plan: r.Plan,
                                PageCount: counts[r.Plan] ?? "4",
                                Business: client.name,
                                Contact: client.Contact || client.name,
                                Phone: client.Phone,
                                Address: client.Address || "",
                                Category: r.Category,
                                Email: client.Email,
                                Notes:
                                  "Quotation requested for " +
                                  r.name +
                                  " · " +
                                  scopeLabel(r.Plan) +
                                  " · " +
                                  (counts[r.Plan] ?? "4") +
                                  " pages",
                              },
                              "Interested",
                            ),
                          ],
                          "Quote requested for " + r.name,
                        )
                      }
                    >
                      {own("Leads").some(
                        (l) =>
                          l.Template === r.name &&
                          l.Plan === r.Plan &&
                          l.PageCount === (counts[r.Plan] ?? "4"),
                      )
                        ? "Requested"
                        : "Request quote"}
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => {
                      filter({
                        ...filters,
                        ...(index === 0 ? { Technology: "" } : {}),
                        [keys[index]]: r.name,
                      });
                      go(screen + 1);
                    }}
                  >
                    Select →
                  </button>
                )}
              </div>
            </section>
          ))}
        </div>
        {!list.length &&
          empty(
            "No matching designs. Reset the filters to explore other combinations.",
          )}
      </>
    );
  }
  function finance() {
    if (screen === 7)
      return (
        <>
          {!quotes.length && empty("No quotations sent yet.")}
          {quotes.map((q) => (
            <section className="panel my-4" key={q.id}>
              <div className="line">
                <h2>
                  {q.name} · v{q.Version}
                </h2>
                {badge(q.status)}
              </div>
              {format(q, details)}
              <p>
                {scopeLabel(q.Plan)}{" "}
                {q.PageCount && " · Requested pages: " + q.PageCount}
              </p>
              <strong>{money(+q.Total)}</strong>
              <p>
                Advance {money(+q.Advance)} · Remaining{" "}
                {money(+q.Total - paid(q))}
              </p>
              {q.status === "Sent" &&
                (q.Expiry < today() ? (
                  <p>Expired</p>
                ) : (
                  <div className="filters">
                    <button
                      className="primary"
                      onClick={() => {
                        if (
                          !templates.some(
                            (t) => t.name === q.Template && matches(rows, t, q),
                          )
                        )
                          return msg(
                            "This design needs a new quotation. Contact support.",
                          );
                        if (
                          confirm(
                            "Accept " +
                              q.name +
                              " v" +
                              q.Version +
                              " including " +
                              q.Technology +
                              " and the listed terms?",
                          )
                        )
                          save(
                            [{ ...q, status: "Accepted" }],
                            q.name + " accepted",
                          );
                      }}
                    >
                      Accept quotation
                    </button>
                    <button
                      onClick={() => {
                        if (confirm("Decline this quotation?"))
                          save(
                            [{ ...q, status: "Rejected" }],
                            q.name + " declined",
                          );
                      }}
                    >
                      Decline
                    </button>
                  </div>
                ))}
              {q.status === "Accepted" && (
                <button onClick={() => go(8, q.id)}>View payments →</button>
              )}
            </section>
          ))}
        </>
      );
    const accepted = quotes.filter((q) => q.status === "Accepted"),
      q = choose(accepted);
    if (!q) return empty("Accept a quotation first.");
    const job = jobFor(q),
      advance = paid(q) < +q.Advance,
      remaining = +q.Total - paid(q),
      amount = advance ? +q.Advance - paid(q) : remaining;
    const allowed =
      advance ||
      job?.status === "Live" ||
      (job?.status === "Approved" && job.ApprovedVersion === version(job));
    return (
      <>
        {selector(accepted)}
        <section className="panel my-4">
          <h2>
            {q.name} · {q.Scope}
          </h2>
          <strong>{money(remaining)} outstanding</strong>
          <p>
            Paid {money(paid(q))} of {money(+q.Total)}
          </p>
          {remaining > 0 && allowed ? (
            <div className="filters">
              <button
                className="primary"
                onClick={() => {
                  if (
                    confirm(
                      "Simulate " + money(amount) + "? No money will move.",
                    )
                  )
                    save(
                      [
                        record(
                          pay,
                          "SIM-" + uid().slice(0, 8),
                          {
                            Quotation: q.name,
                            Reference: "SIM-" + uid(),
                            Amount: String(amount),
                            Kind: advance ? "Advance" : "Balance",
                          },
                          "Recorded",
                        ),
                      ],
                      "Mock payment recorded",
                    );
                }}
              >
                Simulate {advance ? "advance" : "balance"} {money(amount)}
              </button>
              <button
                onClick={() =>
                  save(
                    [
                      record(
                        pay,
                        "SIM-" + uid().slice(0, 8),
                        {
                          Quotation: q.name,
                          Reference: "SIM-" + uid(),
                          Amount: String(amount),
                          Kind: advance ? "Advance" : "Balance",
                        },
                        "Failed",
                      ),
                    ],
                    "Mock payment failed · retry available",
                  )
                }
              >
                Simulate failure
              </button>
            </div>
          ) : (
            <p>
              {remaining
                ? "Balance opens after final approval."
                : "Paid in full · simulation"}
            </p>
          )}
          {!advance && (
            <button onClick={() => go(9, q.id)}>Website requirements →</button>
          )}
        </section>
        {history(payments.filter((p) => p.Quotation === q.name))}
      </>
    );
  }
  function requirements() {
    const q = choose(eligible);
    if (!q) return empty("Requirements open after the advance payment.");
    const prior = own("Requirements").find((x) => x.Quotation === q.name);
    const data: Row = { ...prior, ...form };
    const fields = [
      ...basic,
      ...(extra[q.Technology] || []),
      special[q.Category] || "Services",
      ...(q.Extras ? [q.Extras + " details"] : []),
    ];
    const done = fields.filter((k) => data[k]?.trim()).length;
    const submit = (status: string) => {
      const pages = countPages(data["Required pages"]);
      if (pages > pageLimit(q.Plan))
        return msg(
          scopeLabel(q.Plan) + ". Remove extra pages or upgrade your plan.",
        );
      if (status === "Submitted" && (!pages || done !== fields.length))
        return msg("Complete every field and follow the approved page limit.");
      const r =
        prior ||
        record("Requirements", q.name + " · " + client.name, {
          Quotation: q.name,
        });
      save(
        [
          {
            ...r,
            ...form,
            status,
            Date: today(),
            Notes: fields.map((k) => k + ": " + (data[k] || "")).join(" | "),
          },
        ],
        q.name + " requirements " + status.toLowerCase(),
      );
    };
    return (
      <>
        {selector(eligible)}
        <div className="panel my-4">
          <h2>
            {q.name} · {q.Technology} · {q.Plan}
          </h2>
          <p>
            {q.Scope} · {prior?.status || "Not started"}
          </p>
          <progress max={fields.length} value={done} /> {done}/{fields.length}
          <p>
            Separate pages with commas. {scopeLabel(q.Plan)} ·{" "}
            {countPages(data["Required pages"])} entered
          </p>
        </div>
        {prior && ["Submitted", "Approved"].includes(prior.status)
          ? format(prior, [...fields, "Logo file", "Images file", "Video file"])
          : wrap(
              <>
                <div className="grid sm:grid-cols-2 gap-4">
                  {fields.map((k) => input(k, data))}
                  {["Logo file", "Images file", "Video file"].map(attachment)}
                </div>
                {format(data, ["Logo file", "Images file", "Video file"])}
                <button type="button" onClick={() => submit("Draft")}>
                  Save draft
                </button>
              </>,
              () => submit("Submitted"),
              "Submit requirements",
            )}
      </>
    );
  }
  function version(j: Row) {
    return [j.id, j.Version || "1", j.Template, j.Technology, j.Scope].join(
      "|",
    );
  }
  const revisions = own("Change requests");
  function design(j: Row): Row {
    return {
      name: client.name,
      Category: j.Category,
      Description: j.Scope,
      Design: j.Template + "-" + (j.Version || 1),
      Version: j.Version || "1",
    };
  }
  function timeline(j: Row) {
    const index = journey.indexOf(j.status);
    return (
      <section className="panel my-4">
        <div className="line flex-wrap">
          <h2>{j.name}</h2>
          {badge(j.status)}
        </div>
        <p>
          {j.Technology} · {j.Plan} · {j.Template}
        </p>
        <p>Estimated delivery · {j.Deadline || "To be agreed"}</p>
        <progress className="w-full" value={index + 1} max={journey.length} />
        <div className="filters">
          {journey.map((s, i) => (
            <span
              key={s}
              className={i <= index ? "font-semibold" : "opacity-60"}
            >
              {i <= index ? "✓ " : ""}
              {s}
            </span>
          ))}
        </div>
        {["Client review", "Approved", "Live"].includes(j.status) && (
          <button className="primary mt-4" onClick={() => go(11, j.id)}>
            Open website preview
          </button>
        )}
      </section>
    );
  }
  function delivery() {
    if (screen === 10)
      return jobs.length
        ? jobs.map((j) => <div key={j.id}>{timeline(j)}</div>)
        : empty("No projects assigned yet.");
    const list =
      screen === 13 || screen === 14
        ? live
        : jobs.filter((j) =>
            ["Client review", "Approved", "Live"].includes(j.status),
          );
    const j = choose(list);
    if (!j) return empty("No website available at this stage.");
    const v = version(j);
    const changes = revisions.filter((x) => x.ProjectID === j.id);
    const blocked = changes.some(
      (x) => !["Rejected", "Completed"].includes(x.status),
    );
    const previous = own("Preview history").filter((x) => x.ProjectID === j.id);
    const edits = own("Content edits").filter((x) => x.ProjectID === j.id);
    return (
      <>
        {selector(list)}
        {screen === 14 ? (
          <>
            {wrap(
              <>
                <h2>{j.name} · Content only</h2>
                <p>
                  Changes go to the agency for review. Layout and code stay
                  locked.
                </p>
                {contentFields.map((k) => input(k, edits[0] || client, false))}
              </>,
              () => {
                if (!contentFields.some((k) => form[k]?.trim()))
                  return msg("Enter a content change.");
                save(
                  [
                    record(
                      "Content edits",
                      j.name + " v" + (edits.length + 1),
                      {
                        ...Object.fromEntries(
                          contentFields.map((k) => [
                            k,
                            form[k] ?? edits[0]?.[k] ?? client[k] ?? "",
                          ]),
                        ),
                        ProjectID: j.id,
                        Project: j.name,
                        Version: String(edits.length + 1),
                        Notes: JSON.stringify(form),
                      },
                      "Pending",
                    ),
                  ],
                  "Content sent for review",
                );
              },
              "Send edits for review",
            )}
            {edits.map((x) => (
              <section className="panel my-3" key={x.id}>
                {x.name} · {x.status}
                {format(x, contentFields)}
              </section>
            ))}
          </>
        ) : screen === 12 ? (
          <>
            {wrap(
              <>
                <h2>
                  {j.name} · v{j.Version || 1}
                </h2>
                {["Page", "Section", "Description"].map((k) => input(k))}
                {input("Priority", {}, true, ["Normal", "High", "Urgent"])}
                {attachment("Attachment")}
                <p>Any extra cost requires a separate quotation.</p>
              </>,
              () => {
                const r = record("Change requests", "CR-" + uid().slice(0, 6), {
                  ...form,
                  Project: j.name,
                  ProjectID: j.id,
                  Version: j.Version || "1",
                  Notes: [
                    j.name,
                    form.Page,
                    form.Section,
                    form.Description,
                    form.Attachment,
                  ].join(" · "),
                });
                save(
                  [
                    r,
                    ...(j.status === "Approved"
                      ? [{ ...j, status: "Client review", ApprovedVersion: "" }]
                      : []),
                  ],
                  "Revision requested",
                );
                review("");
              },
              "Submit change request",
            )}
            {history(changes)}
          </>
        ) : (
          <section className="panel my-4">
            <h2>
              {j.name} · v{j.Version || 1}
            </h2>
            <p>Client design simulation · {j.status}</p>
            <button
              className="w-full my-4"
              onClick={() => {
                see(design(j));
                review(v);
              }}
            >
              <Cover r={design(j)} />
            </button>
            <div className="filters">
              <button
                className="primary"
                onClick={() => {
                  see(design(j));
                  review(v);
                }}
              >
                Preview version
              </button>
              <button onClick={() => go(12, j.id)}>Request changes</button>
              {j.status === "Live" && (
                <button onClick={() => go(14, j.id)}>Edit content</button>
              )}
              {j.status === "Client review" && (
                <button
                  disabled={blocked || reviewed !== v}
                  onClick={() => {
                    if (
                      confirm(
                        "Approve the exact design version " +
                          (j.Version || 1) +
                          " and unlock the remaining payment?",
                      )
                    )
                      save(
                        [
                          { ...j, status: "Approved", ApprovedVersion: v },
                          record(
                            "Website approvals",
                            j.name + " v" + (j.Version || 1),
                            {
                              ProjectID: j.id,
                              Version: j.Version || "1",
                              Snapshot: v,
                            },
                            "Approved",
                          ),
                        ],
                        "Final version approved",
                      );
                  }}
                >
                  Approve final version
                </button>
              )}
            </div>
            <p>
              {blocked
                ? "Waiting for changes to be resolved."
                : j.status === "Client review"
                  ? "Open the preview before approving."
                  : j.status}
            </p>
            {previous.map((x) => (
              <button
                key={x.id}
                className="line"
                onClick={() => see(design(x))}
              >
                View earlier version {x.Version}
              </button>
            ))}
            {history(
              own("Website approvals").filter((x) => x.ProjectID === j.id),
            )}
          </section>
        )}
      </>
    );
  }
  function body() {
    if (screen === 1 || screen === 2) {
      const keys =
        screen === 1
          ? ["Contact", "Phone"]
          : ["Address", "Industry", "Opening hours", "Social links"];
      return wrap(
        <>
          <h2>{client.name}</h2>
          <p>{client.Email}</p>
          {keys.map((k) => input(k, client, k !== "Social links"))}
        </>,
        () => save([{ ...client, ...form }], "Details saved"),
        "Save changes",
      );
    }
    if (screen <= 6 && screen >= 3) return catalog();
    if (screen === 7 || screen === 8) return finance();
    if (screen === 9) return requirements();
    if (screen >= 10 && screen <= 14) return delivery();
    if (screen === 15)
      return (
        <>
          <p>{agency.Email}</p>
          {wrap(
            <>
              {input("Subject")}
              {input("Description")}
              {attachment("Attachment")}
            </>,
            () =>
              save(
                [
                  record("Support tickets", form.Subject, {
                    ...form,
                    Notes: form.Description,
                  }),
                ],
                "Ticket submitted",
              ),
            "Send ticket",
          )}
          {history(own("Support tickets"))}
        </>
      );
    const alerts = own("Notifications");
    if (screen === 16)
      return alerts.length ? history(alerts) : empty("You are up to date.");
    const j = jobs.find((x) => x.status === "Client review") || jobs[0];
    const due = quotes
      .filter((q) => q.status === "Accepted")
      .reduce((a, q) => a + Number(q.Total) - paid(q), 0);
    return (
      <>
        <div className="metrics">
          {[
            [
              "Open quotations",
              quotes.filter((q) => q.status === "Sent").length,
              7,
            ],
            ["Outstanding", money(due), 8],
            ["Projects", jobs.length, 10],
            ["Live websites", live.length, 13],
          ].map(([name, n, i]) => (
            <button key={name} className="panel metric" onClick={() => go(+i)}>
              {name}
              <strong>{n}</strong>
            </button>
          ))}
        </div>
        <div className="charts">
          <div>
            {j ? (
              <>
                <Cover r={design(j)} />
                {timeline(j)}
              </>
            ) : (
              empty("Choose a template to start your project.")
            )}
          </div>
          <div>
            <section className="panel">
              <h2>Next steps</h2>
              {quotes
                .filter((q) => q.status === "Sent")
                .map((q) => (
                  <button
                    className="line"
                    key={q.id}
                    onClick={() => go(7, q.id)}
                  >
                    Review {q.name}
                    <ChevronRight />
                  </button>
                ))}
              {j?.status === "Client review" && (
                <button className="line" onClick={() => go(11, j.id)}>
                  Check your design
                  <ChevronRight />
                </button>
              )}
              <button className="line" onClick={() => go(9)}>
                Review requirements
                <ChevronRight />
              </button>
              <button className="line" onClick={() => go(15)}>
                Contact support
                <ChevronRight />
              </button>
            </section>
            <section className="panel mt-4">
              <h2>Recent updates</h2>
              {alerts.length ? (
                alerts.slice(0, 4).map((x) => <p key={x.id}>{x.name}</p>)
              ) : (
                <p>No new messages</p>
              )}
            </section>
          </div>
        </div>
      </>
    );
  }
  return (
    <div
      className={dark ? "app sales customer dark" : "app sales customer"}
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
          {pages.map((name, i) => {
            const Icon = icons[i];
            return (
              <div key={i}>
                {[0, 3, 7, 10, 15].includes(i) && (
                  <small>
                    {
                      {
                        0: "Account",
                        3: "Choose a website",
                        7: "Your order",
                        10: "Delivery",
                        15: "Help",
                      }[i]
                    }
                  </small>
                )}
                <button
                  className={screen === i ? "current" : ""}
                  onClick={() => go(i)}
                >
                  <Icon size={17} />
                  {name}
                </button>
              </div>
            );
          })}
        </nav>
        <button
          className="account"
          onClick={() => {
            sessionStorage.removeItem("clientID");
            set({});
            nav("/client/login");
          }}
        >
          Sign out
          <LogOut size={18} />
        </button>
      </aside>
      <main className="workspace">
        <header>
          <button
            className="mobile"
            aria-label="Menu"
            onClick={() => show(true)}
          >
            <Menu />
          </button>
          <b>Client portal</b>
          <button className="ml-auto" aria-label="Theme" onClick={toggle}>
            <Moon />
          </button>
          <button aria-label="Alerts" onClick={() => go(16)}>
            <Bell />
          </button>
          <i>{client.name[0]}</i>
        </header>
        <article>
          <div className="line title">
            <div>
              <h1>
                {screen
                  ? pages[screen]
                  : "Welcome, " + (client.Contact || client.name)}
              </h1>
              <p>{client.name} · Demo workspace</p>
            </div>
            {!screen && (
              <button className="primary" onClick={() => go(3)}>
                Explore designs
              </button>
            )}
          </div>
          {notice && (
            <div role="status" className="panel flex gap-3 my-4">
              <CheckCircle size={18} />
              {notice}
            </div>
          )}
          <div key={screen + focus}>{body()}</div>
        </article>
      </main>
      {preview && (
        <Dialog close={() => see(undefined)}>
          <Preview r={preview} />
        </Dialog>
      )}
    </div>
  );
}
