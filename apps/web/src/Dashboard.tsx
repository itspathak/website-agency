import {
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  ArrowUpRight,
  Wallet,
  Users,
  PanelsTopLeft,
  Clock3,
} from "lucide-react";
import { useState } from "react";
import { type Row, pay, quote, project, tech, plan, statuses } from "./model";
export const money = (n: number) => "₹" + n.toLocaleString("en-IN");
export function Dashboard({
  rows,
  go,
}: {
  rows: Row[];
  go: (m: string, s?: string) => void;
}) {
  const [months, set] = useState(12);
  const list = (m: string, s = "") =>
    rows.filter((r) => r.module === m && (!s || r.status === s));
  const jobs = list(project),
    paid = list(pay, "Recorded"),
    revenue = paid.reduce((a, r) => a + Number(r.Amount), 0);
  const balance =
    list(quote, "Accepted").reduce((a, r) => a + Number(r.Total), 0) - revenue;
  const chart = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec"
    .split(" ")
    .map((month, i) => ({
      month,
      Revenue: paid
        .filter((r) =>
          r.Date.startsWith("2026-" + String(i + 1).padStart(2, "0")),
        )
        .reduce((a, r) => a + Number(r.Amount), 0),
    }))
    .slice(-months);
  const colors = ["#f0ac46", "var(--primary)", "#32b6c6", "#21ac80", "#a187ee"];
  const data = statuses.map((name, i) => ({
    name,
    value: list(project, name).length,
    color: colors[i],
  }));
  return (
    <>
      <div className="metrics">
        {[
          "Total revenue",
          "Active projects",
          "Total clients",
          "Outstanding",
        ].map((name, i) => {
          const Icon = [Wallet, PanelsTopLeft, Users, Clock3][i];
          return (
            <button
              className="panel metric"
              key={name}
              onClick={() => go([pay, project, "Clients", quote][i])}
            >
              <span className="flex items-center gap-2">
                <i
                  style={{
                    color: [colors[1], colors[2], colors[4], "#ce790c"][i],
                  }}
                >
                  <Icon size={18} />
                </i>
                {name}
                <ArrowUpRight size={16} className="ml-auto" />
              </span>
              <strong>
                {
                  [
                    money(revenue),
                    jobs.filter(
                      (r) => statuses.includes(r.status) && r.status !== "Live",
                    ).length,
                    list("Clients").length,
                    money(balance),
                  ][i]
                }
              </strong>
              <small>
                {
                  [
                    paid.length + " recorded payments",
                    data[2].value + " awaiting client review",
                    list("Clients", "Active").length + " active accounts",
                    list(quote, "Accepted").length + " accepted quotes",
                  ][i]
                }
              </small>
            </button>
          );
        })}
      </div>
      <div className="charts">
        <section className="panel">
          <div className="line">
            <button onClick={() => go(pay)}>
              <h2>Revenue overview</h2>
            </button>
            <select
              aria-label="Revenue period"
              value={months}
              onChange={(e) => set(+e.target.value)}
            >
              {[12, 6, 3].map((n) => (
                <option key={n} value={n}>
                  {n} months · 2026
                </option>
              ))}
            </select>
          </div>
          <ResponsiveContainer width="100%" height={225}>
            <AreaChart data={chart} margin={{ top: 18, right: 16, left: -8 }}>
              <defs>
                <linearGradient id="wash" x1="0" y1="0" x2="0" y2="1">
                  <stop stopColor="var(--primary)" stopOpacity=".24" />
                  <stop
                    offset="1"
                    stopColor="var(--primary)"
                    stopOpacity=".01"
                  />
                </linearGradient>
              </defs>
              <CartesianGrid
                vertical={false}
                stroke="var(--border)"
                strokeDasharray="4 4"
              />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                fontSize={11}
              />
              <YAxis
                tickFormatter={(n) => "₹" + n / 1000 + "k"}
                axisLine={false}
                tickLine={false}
                fontSize={11}
              />
              <Tooltip contentStyle={{ background: "var(--surface)" }} />
              <Area
                type="monotone"
                dataKey="Revenue"
                stroke="var(--primary)"
                strokeWidth={3}
                fill="url(#wash)"
                dot={{ r: 3, fill: "var(--surface)" }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </section>
        <section className="panel">
          <h2>Project status</h2>
          <div className="flex items-center justify-around flex-wrap min-h-56">
            <div className="relative">
              <PieChart width={156} height={156}>
                <Pie
                  data={data}
                  dataKey="value"
                  innerRadius={57}
                  outerRadius={74}
                  paddingAngle={3}
                  stroke="none"
                >
                  {data.map((d) => (
                    <Cell key={d.name} fill={d.color} />
                  ))}
                </Pie>
              </PieChart>
              <button className="absolute inset-0" onClick={() => go(project)}>
                <strong>{data.reduce((s, d) => s + d.value, 0)}</strong>Projects
              </button>
            </div>
            <div>
              {data.map((d) => (
                <button
                  key={d.name}
                  className="flex w-full items-center gap-2 py-2"
                  onClick={() => go(project, d.name)}
                >
                  <b className="dot" style={{ background: d.color }} />
                  {d.name}
                  <b className="ml-auto pl-3">{d.value}</b>
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>
      <section className="panel">
        <div className="line">
          <h2>Upcoming deadlines</h2>
          <button onClick={() => go(project)}>View all projects →</button>
        </div>
        <div className="overflow-auto">
          <table>
            <thead>
              <tr>
                {[
                  "Project",
                  "Technology",
                  "Developer",
                  "Deadline",
                  "Status",
                ].map((n) => (
                  <th key={n}>{n}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {jobs
                .filter((r) => !["Live", "Archived"].includes(r.status))
                .sort((a, b) => a.Deadline.localeCompare(b.Deadline))
                .slice(0, 5)
                .map((r) => (
                  <tr key={r.id}>
                    <td>
                      <button onClick={() => go(project, r.name)}>
                        {r.name}
                      </button>
                    </td>
                    <td>{r.Technology}</td>
                    <td>{r.Developer}</td>
                    <td>{r.Deadline}</td>
                    <td>
                      <span className="badge">{r.status}</span>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </section>
      <div className="cards">
        {[
          tech,
          plan,
          "Employees",
          "Developers",
          "Leads",
          "Approvals",
          pay,
          "Recent activity",
        ].map((m) => (
          <section className="panel" key={m}>
            <button onClick={() => go(m)}>
              <h2>
                {{
                  Employees: "Employee performance",
                  Developers: "Developer workload",
                  [tech]: "Technology distribution",
                  [plan]: "Plan popularity",
                  Leads: "Sales conversion",
                }[m] || m}{" "}
                ↗
              </h2>
            </button>
            {m === "Leads" ? (
              ["New", "Converted"].map((s) => (
                <button key={s} className="line" onClick={() => go(m, s)}>
                  {s}
                  <b>{list(m, s).length}</b>
                </button>
              ))
            ) : m === pay ? (
              <p>
                Advances ·{" "}
                {money(
                  paid
                    .filter((r) => r.Kind === "Advance")
                    .reduce((a, r) => a + Number(r.Amount), 0),
                )}
              </p>
            ) : (
              <>
                <small>
                  {list(m).length} total ·{" "}
                  {list(m, m === "Approvals" ? "Pending" : "Active").length}{" "}
                  {m === "Approvals" ? "pending" : "active"}
                </small>
                {list(m)
                  .slice(0, 6)
                  .map((r) => (
                    <button
                      key={r.id}
                      className="line"
                      onClick={() => go(m, r.name)}
                    >
                      {r.name}
                      <b>
                        {m === "Employees"
                          ? list(quote, "Accepted").filter(
                              (q) => q.Employee === r.name,
                            ).length + " sales"
                          : m === "Recent activity" || m === "Approvals"
                            ? r.status
                            : jobs.filter(
                                (j) =>
                                  j[
                                    m === tech
                                      ? "Technology"
                                      : m === plan
                                        ? "Plan"
                                        : "Developer"
                                  ] === r.name,
                              ).length + " projects"}
                      </b>
                    </button>
                  ))}
              </>
            )}
          </section>
        ))}
      </div>
    </>
  );
}
