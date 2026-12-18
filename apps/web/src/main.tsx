import { Inspiration } from "./Collections";
import { forDisplay } from "./model";
import { Entrance, Spotlight } from "./Studio";
import { Client } from "./Client";
import { Employee } from "./Employee";
import { Preview, Cover, enrich } from "./Showcase";
import { Button } from "./Button";
import React, { useState, useRef, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, useLocation, useNavigate } from "react-router-dom";
import { create } from "zustand";
import { useForm } from "react-hook-form";
import {
  QueryClientProvider,
  QueryClient,
  useQuery,
} from "@tanstack/react-query";
import {
  Layers,
  LayoutDashboard,
  Users,
  Code,
  Contact,
  FolderKanban,
  FileText,
  CreditCard,
  Settings,
  Grid2x2,
  Boxes,
  ChartSpline,
  History,
  ClipboardList,
  UserRound,
  Calendar,
  Tags,
  Palette,
  SlidersHorizontal,
  Menu,
  Search,
  Sun,
  Moon,
  Bell,
  Plus,
  X,
  LogOut,
  ChevronRight,
} from "lucide-react";
import { Dashboard } from "./Dashboard";
import { Editor } from "./Editor";
import {
  initial,
  type Row,
  pages,
  groups,
  path,
  fields,
  tech,
  cat,
  plan,
  tpl,
  compat,
  project,
  matches,
  brand,
  settings,
} from "./model";
import "@fontsource-variable/inter";
import "./style.css";
import "./studio.css";
const icons = [
  LayoutDashboard,
  ChartSpline,
  History,
  Contact,
  Users,
  UserRound,
  Calendar,
  FileText,
  Code,
  Boxes,
  Layers,
  Tags,
  Palette,
  Grid2x2,
  SlidersHorizontal,
  FolderKanban,
];
const useUI = create<{ dark: boolean; toggle: () => void }>((set) => ({
  dark: false,
  toggle: () => set((s) => ({ dark: !s.dark })),
}));
const query = new QueryClient();
function Login({ enter }: { enter: () => void }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<{ email: string; password: string }>();
  return (
    <main className="portal-login">
      <Entrance />
      <form className="panel grid gap-5 w-80" onSubmit={handleSubmit(enter)}>
        <Layers />
        <h1>Admin sign in</h1>
        <p>Mock login · admin@example.com / studio</p>
        <label>
          Email
          <input
            type="email"
            {...register("email", {
              required: true,
              pattern: /^admin@example\.com$/,
            })}
          />
        </label>
        <label>
          Password
          <input
            type="password"
            {...register("password", { required: true, pattern: /^studio$/ })}
          />
        </label>
        {Object.keys(errors).length > 0 && (
          <p role="alert">Use the demo credentials above.</p>
        )}
        <Button>Sign in</Button>
        <a href="/client/login">Client login</a>
        <a href="/employee/login">Employee login →</a>
      </form>
    </main>
  );
}
function Modal({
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
function App() {
  const { data, isError, refetch } = useQuery<Row[]>({
    queryKey: ["studio"],
    queryFn: () =>
      JSON.parse(localStorage.getItem("studio") || "null") || initial,
    retry: false,
    staleTime: Infinity,
  });
  useEffect(() => {
    const sync = (e: StorageEvent) => {
      if (e.key === "studio") void refetch();
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [refetch]);
  const rows = enrich(data || initial);
  const { pathname, search } = useLocation(),
    navigate = useNavigate();
  const m = pages.find((x) => path(x) === pathname) || "Dashboard";
  const { dark, toggle } = useUI();
  const [open, show] = useState(false),
    [edit, setEdit] = useState<Row>(),
    [preview, see] = useState<Row>(),
    [toast, msg] = useState(""),
    [find, searchFor] = useState(""),
    [filters, filter] = useState<Row>({}),
    [page, turn] = useState(0),
    [board, view] = useState(false),
    [selected, select] = useState<Row>({});
  const by = (module: string) => rows.filter((r) => r.module === module);
  const b = by(brand)[0];
  const go = (module: string, q = "") => {
    navigate(path(module) + (q ? "?q=" + encodeURIComponent(q) : ""));
    show(false);
    searchFor("");
  };
  useEffect(() => {
    filter(Object.fromEntries(new URLSearchParams(search)));
    turn(0);
    view(false);
    window.scrollTo(0, 0);
  }, [pathname, search]);
  function commit(next: Row[], name: string) {
    const log = {
      module: "Recent activity",
      id: crypto.randomUUID(),
      name,
      status: "Updated",
      Date: new Date().toLocaleString(),
      Notes: pathname.startsWith("/client/")
        ? "Client portal"
        : pathname.startsWith("/employee/")
          ? "Employee portal"
          : m,
    };
    const updated = [log, ...next];
    try {
      localStorage.setItem("studio", JSON.stringify(updated));
      query.setQueryData(["studio"], updated);
      setEdit(undefined);
      msg("Saved locally");
      setTimeout(() => msg(""), 2500);
      return true;
    } catch {
      alert("Browser storage unavailable. Changes were not saved.");
      return false;
    }
  }
  function save(r: Row) {
    const snapshots: Row[] = [];
    function archivePreview(x: Row) {
      snapshots.push({
        module: "Preview history",
        id: crypto.randomUUID(),
        Client: x.Client,
        ProjectID: x.id,
        Version: x.Version || "1",
        Category: x.Category,
        Template: x.Template,
        name: x.name,
        status: "Saved",
      });
    }
    if (r.module === "Projects") {
      const old = rows.find((x) => x.id === r.id);
      if (
        old &&
        (old.Scope !== r.Scope ||
          old.Template !== r.Template ||
          old.Technology !== r.Technology ||
          (r.status === "Client review" && old.status !== "Client review"))
      ) {
        archivePreview(old);
        r.Version = String(Number(old.Version || 1) + 1);
        r.ApprovedVersion = "";
        if (old.status === "Approved") r.status = "Client review";
      }
    }
    const linked = rows
      .filter((x) => x.id !== r.id)
      .map((x) => {
        if (
          r.module === "Change requests" &&
          r.status === "Completed" &&
          rows.find((z) => z.id === r.id)?.status !== "Completed" &&
          x.module === "Projects" &&
          x.id === r.ProjectID &&
          x.status === "Client review"
        ) {
          archivePreview(x);
          return {
            ...x,
            Version: String(Number(x.Version || 1) + 1),
            ApprovedVersion: "",
          };
        }
        if (x.name !== r.name) return x;
        if (
          r.module === "Approvals" &&
          x.module === "Quotations" &&
          x.status === "Pending approval" &&
          ["Approved", "Rejected"].includes(r.status)
        )
          return { ...x, status: r.status };
        if (
          r.module === "Quotations" &&
          x.module === "Approvals" &&
          x.status === "Pending" &&
          ["Approved", "Rejected", "Accepted"].includes(r.status)
        )
          return {
            ...x,
            status: r.status === "Rejected" ? "Rejected" : "Approved",
          };
        return x;
      });
    commit([r, ...snapshots, ...linked], r.name);
  }
  if (isError)
    return (
      <button onClick={() => refetch()}>Could not load data. Retry</button>
    );
  if (!data)
    return <div className="animate-pulse p-10">Loading workspace…</div>;
  if (pathname.startsWith("/client/"))
    return <Client rows={rows} commit={commit} dark={dark} toggle={toggle} />;
  if (pathname.startsWith("/employee/"))
    return <Employee rows={rows} commit={commit} dark={dark} toggle={toggle} />;
  if (pathname === "/login" || sessionStorage.getItem("out"))
    return (
      <Login
        enter={() => {
          sessionStorage.removeItem("out");
          go("Dashboard");
        }}
      />
    );
  const q = filters.q ?? new URLSearchParams(search).get("q") ?? "";
  const source =
    m === "Audit logs" ? "Recent activity" : m === "Theme library" ? tpl : m;
  const gallery = source === tpl;
  const list = by(source)
    .filter(
      (r) =>
        (!gallery ||
          (matches(rows, r, filters) &&
            (m === tpl || r.Technology === "WordPress"))) &&
        (!filters.status || r.status === filters.status) &&
        Object.values(r).join(" ").toLowerCase().includes(q.toLowerCase()),
    )
    .sort((a, b) => (m === tech ? +a.Order - +b.Order : 0));
  const cards = [tech, cat, plan, tpl].includes(source) || board;
  const report = [
    "Dashboard",
    "Reports",
    "Business analytics",
    "Revenue reports",
  ].includes(m);
  const readonly = source === "Recent activity";
  const add = !report && !readonly && ![compat, brand, settings].includes(m);
  const action = (r: Row) => (
    <div className="flex flex-wrap gap-3 mt-auto">
      <button onClick={() => setEdit(r)}>
        {["Accepted", "Recorded"].includes(r.status) ? "Details" : "Edit"}
      </button>
      {gallery && <button onClick={() => see(r)}>Preview</button>}
      {(gallery || r.status === "Accepted") && (
        <button
          onClick={() =>
            setEdit({
              ...r,
              id: "",
              name: r.name + " v" + (+r.Version + 1),
              Version: String(+r.Version + 1),
              status: gallery ? "Active" : "Draft",
            })
          }
        >
          New version
        </button>
      )}
      {[tech, cat, plan, tpl].includes(source) && (
        <button
          onClick={() => {
            select({ ...selected, [source]: r.name });
            if (!gallery) {
              navigate(
                path(tpl) +
                  "?" +
                  new URLSearchParams({
                    [source === tech
                      ? "Technology"
                      : source === cat
                        ? "Category"
                        : "Plan"]: r.name,
                  }),
              );
            }
          }}
        >
          {selected[source] === r.name ? "Selected ✓" : "Select"}
        </button>
      )}
      {!["Accepted", "Recorded"].includes(r.status) &&
        ![brand, settings].includes(source) && (
          <button
            onClick={() => {
              if (confirm("Archive " + r.name + "?"))
                save({ ...r, status: "Archived" });
            }}
          >
            Archive
          </button>
        )}
    </div>
  );
  return (
    <div
      className={dark ? "app dark" : "app"}
      style={{ "--primary": b.Color } as React.CSSProperties}
    >
      {open && (
        <button
          className="fixed inset-0 bg-black/40 z-20"
          aria-label="Dismiss menu"
          onClick={() => show(false)}
        />
      )}
      <aside className={open ? "open" : ""}>
        <div className="logo">
          <i>
            <Layers />
          </i>
          {b.name}
        </div>
        <nav>
          <a className="block px-3 py-2" href="/client/login">
            Client portal
          </a>
          <a className="block px-3 py-2" href="/employee/login">
            Employee portal ↗
          </a>
          {Object.entries(groups).map(([label, items]) => (
            <div key={label}>
              <small>{label}</small>
              {items.map((n) => {
                const Icon =
                  icons[pages.indexOf(n)] ||
                  (n === settings
                    ? Settings
                    : n === "Payments"
                      ? CreditCard
                      : ClipboardList);
                return (
                  <button
                    key={n}
                    className={n === m ? "current" : ""}
                    onClick={() => go(n)}
                  >
                    <Icon size={17} />
                    {n}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>
        <button
          className="account"
          onClick={() => {
            sessionStorage.setItem("out", "1");
            navigate("/login");
          }}
        >
          <i>AS</i>
          <div>
            Arjun Shah<small>Super Admin</small>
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
          <span className="crumb">
            Workspace <ChevronRight size={14} />
            {m}
          </span>
          <div className="relative ml-auto">
            <label className="search">
              <Search size={16} />
              <input
                aria-label="Search workspace"
                placeholder="Search workspace…"
                value={find}
                onChange={(e) => searchFor(e.target.value)}
              />
            </label>
            {find && (
              <section className="panel results">
                {[...pages, ...rows.map((r) => r.module + " · " + r.name)]
                  .filter((n) => n.toLowerCase().includes(find.toLowerCase()))
                  .slice(0, 8)
                  .map((n, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        const [a, c] = n.split(" · ");
                        go(a, c);
                      }}
                    >
                      {n}
                    </button>
                  ))}
                <button onClick={() => searchFor("")}>Close search</button>
              </section>
            )}
          </div>
          <button aria-label="Toggle theme" onClick={toggle}>
            {dark ? <Sun /> : <Moon />}
          </button>
          <button
            aria-label="Notifications"
            onClick={() => go("Notifications")}
          >
            <Bell />
          </button>
          <i>AS</i>
        </header>
        <article>
          <div className="line title">
            <div>
              <h1>{m}</h1>
              <p>
                Mock data ·{" "}
                {report
                  ? "Agency performance and project delivery"
                  : by(source).length + " records · Local workspace"}
              </p>
            </div>
            {(report || add) && (
              <Button
                onClick={() => setEdit({ module: report ? project : source })}
              >
                <Plus size={17} />
                {report ? "New project" : "Add record"}
              </Button>
            )}
          </div>
          {gallery && (
            <Spotlight
              items={list.map((x) => forDisplay(rows, x, filters.Plan))}
              open={see}
            />
          )}
          {gallery && <Inspiration />}
          {report ? (
            <Dashboard rows={rows} go={go} />
          ) : m === compat ? (
            <section className="panel overflow-auto">
              <h2>Allowed combinations</h2>
              <p>
                Uncheck a mapping to exclude its templates from new selections.
              </p>
              <table>
                <thead>
                  <tr>
                    <th>Catalog</th>
                    {by(tech).map((t) => (
                      <th key={t.id}>{t.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[...by(cat), ...by(plan)].map((c) => (
                    <tr key={c.id}>
                      <td>{c.name}</td>
                      {by(tech).map((t) => {
                        const k = c.module === cat ? "Category" : "Plan",
                          block = by(compat).find(
                            (x) => x[k] === c.name && x.Technology === t.name,
                          );
                        return (
                          <td key={t.id}>
                            <input
                              type="checkbox"
                              aria-label={c.name + " " + t.name}
                              checked={!block}
                              onChange={() =>
                                block
                                  ? commit(
                                      rows.filter((x) => x !== block),
                                      c.name,
                                    )
                                  : save({
                                      module: m,
                                      id: crypto.randomUUID(),
                                      name: c.name,
                                      [k]: c.name,
                                      Technology: t.name,
                                      status: "Blocked",
                                    })
                              }
                            />
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          ) : (
            <>
              <div className="flex gap-3 flex-wrap mb-5">
                <input
                  placeholder="Search records…"
                  aria-label="Search records"
                  value={q}
                  onChange={(e) => {
                    filter({ ...filters, q: e.target.value });
                    turn(0);
                  }}
                />
                {(gallery
                  ? ["Category", "Technology", "Plan"]
                  : ["status"]
                ).map((k, i) => (
                  <select
                    key={k}
                    aria-label={k}
                    value={filters[k] || ""}
                    onChange={(e) => {
                      filter({ ...filters, [k]: e.target.value });
                      turn(0);
                    }}
                  >
                    <option value="">
                      All {k === "status" ? "statuses" : k}
                    </option>
                    {(gallery
                      ? by([cat, tech, plan][i])
                          .filter((x) => x.status === "Active")
                          .map((x) => x.name)
                      : Array.from(new Set(by(source).map((x) => x.status)))
                    ).map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                ))}
                {m === project && (
                  <button onClick={() => view(!board)}>
                    {board ? "Table" : "Kanban"}
                  </button>
                )}
              </div>
              {!list.length ? (
                <section className="panel">
                  {gallery ? "No compatible templates" : "No matching records"}
                </section>
              ) : cards ? (
                <div className={board ? "board" : "cards"}>
                  {board
                    ? Array.from(new Set(list.map((r) => r.status))).map(
                        (s) => (
                          <section key={s}>
                            <h2>{s}</h2>
                            {list
                              .filter((r) => r.status === s)
                              .map((r) => (
                                <div className="panel my-3" key={r.id}>
                                  <b>{r.name}</b>
                                  <p>
                                    {r.Developer} · {r.Deadline}
                                  </p>
                                  {action(r)}
                                </div>
                              ))}
                          </section>
                        ),
                      )
                    : list.map((r) => (
                        <section
                          key={r.id}
                          className="panel flex flex-col gap-3"
                        >
                          {gallery && (
                            <button
                              aria-label={"Open " + r.name}
                              onClick={() => see(r)}
                            >
                              <Cover r={r} />
                            </button>
                          )}
                          <div className="line">
                            <h2>
                              {r.Logo} {r.name}
                            </h2>
                            <span className="badge">{r.status}</span>
                          </div>
                          <p>{r.Description || r.Scope}</p>
                          <small>
                            {[
                              r.Advantages,
                              r["Suitable for"],
                              r["Included services"],
                              r.Limitations,
                              r.Technology,
                              r.Category,
                              gallery
                                ? forDisplay(rows, r, filters.Plan).PlanLabel
                                : r.Plan,
                              r.Developer,
                              r.Deadline,
                            ]
                              .filter(Boolean)
                              .join(" · ")}
                          </small>
                          {action(r)}
                        </section>
                      ))}
                  {m === tech && (
                    <section className="panel">
                      <h2>Not sure? Help me choose</h2>
                      <p>
                        Frequent edits · WordPress
                        <br />
                        Static brochure · HTML
                        <br />
                        Interactive app · React
                        <br />
                        Server rendering · Next.js
                      </p>
                      <button onClick={() => go(compat)}>
                        Review compatibility →
                      </button>
                    </section>
                  )}
                </div>
              ) : (
                <section className="panel overflow-auto">
                  <table>
                    <thead>
                      <tr>
                        {[
                          "Name",
                          ...(fields[source] || ["Notes", "Date"]).slice(0, 3),
                          "Status",
                          "",
                        ].map((k) => (
                          <th key={k}>{k}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {list.slice(page * 8, page * 8 + 8).map((r) => (
                        <tr key={r.id}>
                          <td>{r.name}</td>
                          {(fields[source] || ["Notes", "Date"])
                            .slice(0, 3)
                            .map((k) => (
                              <td key={k}>{r[k]}</td>
                            ))}
                          <td>
                            <span className="badge">{r.status}</span>
                          </td>
                          <td>{!readonly && action(r)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {list.length > 8 && (
                    <div className="line">
                      <button disabled={!page} onClick={() => turn(page - 1)}>
                        Previous
                      </button>
                      {page + 1}
                      <button
                        disabled={(page + 1) * 8 >= list.length}
                        onClick={() => turn(page + 1)}
                      >
                        Next
                      </button>
                    </div>
                  )}
                </section>
              )}
            </>
          )}
        </article>
      </main>
      {edit && (
        <Modal close={() => setEdit(undefined)}>
          <Editor record={edit} rows={rows} save={save} />
        </Modal>
      )}
      {preview && (
        <Modal close={() => see(undefined)}>
          <Preview r={preview} />
        </Modal>
      )}
      {toast && (
        <div role="status" className="fixed bottom-5 right-5 panel">
          {toast}
        </div>
      )}
    </div>
  );
}
createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={query}>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </QueryClientProvider>,
);
