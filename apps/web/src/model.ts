export type Row = Record<string, string>;
export const tech = "Website technologies",
  cat = "Website categories",
  plan = "Website plans",
  tpl = "Template library",
  quote = "Quotations",
  pay = "Payments",
  project = "Projects",
  compat = "Technology compatibility",
  settings = "System settings",
  brand = "White-label branding";
export const groups: Record<string, string[]> = {
  Overview: ["Dashboard", "Business analytics", "Recent activity"],
  Sales: ["Leads", "Employees", "Clients", "Follow-ups", quote],
  "Website catalog": [
    tech,
    cat,
    plan,
    "Pricing manager",
    "Theme library",
    tpl,
    compat,
  ],
  Delivery: [
    project,
    "Requirements",
    "Approvals",
    "Developer assignments",
    "Development workspace",
    "Change requests",
    "Content edits",
    "Quality assurance",
  ],
  Finance: [
    pay,
    "Transactions",
    "Invoices",
    "Refunds",
    "Outstanding balances",
    "Revenue reports",
  ],
  "Website services": [
    "SEO manager",
    "AEO manager",
    "GEO manager",
    "CTA manager",
    "Domain manager",
    "Hosting manager",
    "Deployment manager",
    "Live websites",
    "Maintenance",
  ],
  Administration: [
    "Developers",
    "Roles and permissions",
    "Notifications",
    "Support tickets",
    "Reports",
    brand,
    "Audit logs",
    settings,
  ],
};
export const pages = Object.values(groups).flat();
export const path = (s: string) => "/" + s.toLowerCase().replaceAll(" ", "-");
export const types = ["WordPress", "HTML", "React", "Next.js"],
  categories = [
    "Architecture",
    "Restaurant",
    "Healthcare",
    "Education",
    "Retail",
    "Consulting",
  ],
  plans = ["1.0 Basic", "2.0 Customized", "3.0 Fully custom"];
const clients = [
  "Forma Studio",
  "Saffron Table",
  "Nova Health",
  "Atlas Academy",
  "Linen & Co",
  "Meridian Labs",
];
const people = [
  "Aarav Shah",
  "Meera Patel",
  "Rohan Joshi",
  "Anika Rao",
  "Kabir Jain",
  "Isha Nair",
];
export const statuses = [
  "Planning",
  "In development",
  "Client review",
  "Live",
  "Quality assurance",
];
export const fields: Record<string, string[]> = {
  Employees: ["Email", "Phone", "Territory"],
  Developers: ["Email", "Phone", "Specialty"],
  Clients: ["Email", "Phone", "Employee"],
  Leads: ["Email", "Employee", "Notes"],
  [tech]: [
    "Slug",
    "Description",
    "Advantages",
    "Suitable for",
    "Hosting",
    "CMS",
    "Deployment",
    "Configuration",
    "Logo",
    "Order",
  ],
  [cat]: ["Description"],
  [plan]: ["Description", "Included services", "Limitations"],
  [tpl]: [
    "Category",
    "Technology",
    "Plan",
    "Description",
    "Version",
    "License",
    "Package",
    "Features",
    "Pages",
    "Sections",
    "Dependencies",
    "Hosting",
    "Demo URL",
    "Provider",
  ],
  [project]: [
    "Client",
    "Developer",
    "Category",
    "Technology",
    "Plan",
    "Template",
    "Deadline",
    "Scope",
  ],
  [quote]: [
    "Client",
    "Employee",
    "Category",
    "Technology",
    "Plan",
    "Template",
    "Scope",
    "Included services",
    "Extras",
    "Total",
    "Advance",
    "Tax details",
    "Terms",
    "Expiry",
    "Version",
  ],
  [pay]: ["Quotation", "Amount", "Kind", "Date", "Reference"],
  [brand]: ["Color", "Email"],
  [settings]: ["Email", "Timezone", "Currency"],
};
export const initial: Row[] = [];
function add(module: string, name: string, data: Row = {}, status = "Active") {
  initial.push({
    id: String(initial.length + 1),
    module,
    name,
    status,
    ...data,
  });
}
types.forEach((name, i) =>
  add(tech, name, {
    Slug: path(name).slice(1),
    Description: [
      "Custom WordPress theme with easy content management powered by ACF or SCF. No Elementor or third-party page builders.",
      "Semantic HTML, CSS and JavaScript for lightweight sites.",
      "Interactive interfaces with reusable React components.",
      "Server rendering and static generation with Next.js.",
    ][i],
    Advantages: [
      "Easy editing",
      "Fast delivery",
      "Rich interaction",
      "Search visibility",
    ][i],
    "Suitable for": [
      "Blogs and services",
      "Landing pages",
      "Web apps",
      "Content platforms",
    ][i],
    Hosting: ["PHP + MySQL", "Static", "SPA fallback", "Node.js"][i],
    CMS: ["ACF or SCF", "None", "API", "Headless"][i],
    Deployment: "Reviewed release",
    Configuration: "Manual",
    Logo: ["W", "5", "⚛", "N"][i],
    Order: String(i + 1),
  }),
);
plans.forEach((n, i) =>
  add(plan, n, {
    Description: [
      "Four pages using a ready template",
      "Adapted layouts and approved integrations",
      "Bespoke design and workflows",
    ][i],
    "Included services": "Responsive design, SEO, AEO, GEO and CTA",
    Limitations: [
      "No layout redesign",
      "Approved scope only",
      "Requires technical estimate",
    ][i],
  }),
);
categories.forEach((n, i) => {
  add(cat, n, {
    Description: "Websites for " + n.toLowerCase() + " businesses",
  });
  for (const m of ["Employees", "Clients", "Developers", "Leads"]) {
    const name =
      m === "Clients"
        ? clients[i]
        : m === "Developers"
          ? people[(i + 3) % 6].split(" ")[0] + " Das"
          : m === "Leads"
            ? n + " Collective"
            : people[i];
    add(
      m,
      name,
      {
        Email: name.split(" ")[0].toLowerCase() + "@example.com",
        Phone: "+91 90000 0000" + i,
        Territory: ["West", "North", "South"][i % 3],
        Specialty: types[i % 4],
        Employee: people[i],
      },
      m === "Leads" ? (i % 2 ? "Converted" : "New") : "Active",
    );
  }
});
for (let i = 0; i < 12; i++) {
  const j = i % 6,
    k = i % 4,
    selection = {
      Category: categories[j],
      Technology: types[k],
      Plan: plans[i % 3],
    };
  const Template = [
    "Linea",
    "Ember",
    "Pulse",
    "Orbit",
    "Weave",
    "Axis",
    "Vault",
    "Basil",
    "Cura",
    "Summit",
    "Muse",
    "Basis",
  ][i];
  add(tpl, Template, {
    ...selection,
    Description: clients[j] + " collection",
    Version: "1",
    License: "Studio",
    Package: Template + ".zip",
    Features: "Contact, SEO, AEO, GEO, CTA",
    Pages: "Home, About, Work, Contact",
    Sections: "Hero, Services",
    Dependencies: k ? "None" : "ACF",
    Hosting: initial[k].Hosting,
    Provider: k ? "None" : "ACF",
  });
  const common = {
    ...selection,
    Template,
    Client: clients[j],
    Scope: "Responsive site and contact forms",
  };
  add(
    project,
    clients[j] + (i < 6 ? " website" : " campaign"),
    {
      ...common,
      Developer: initial.filter((r) => r.module === "Developers")[j].name,
      Deadline: "2027-01-" + (10 + i),
    },
    statuses[[1, 2, 4, 1, 0, 3, 1, 3, 2, 0, 1, 3][i]],
  );
  add(
    quote,
    "QT-" + (1040 + i),
    {
      ...common,
      Employee: people[j],
      Total: String(80000 + i * 5000),
      Advance: "30000",
      "Tax details": "Inclusive",
      Terms: "Balance before launch",
      Expiry: "2027-02-01",
      Version: "1",
      "Included services": "Design and development",
    },
    "Accepted",
  );
  add(
    pay,
    "PM-" + (501 + i),
    {
      Quotation: "QT-" + (1040 + i),
      Amount: String(30000 + i * 2400),
      Kind: "Advance",
      Date: "2026-" + String(i + 1).padStart(2, "0") + "-12",
      Reference: "DEMO-" + i,
    },
    "Recorded",
  );
}
add(brand, "Studio HQ", { Color: "#5056e8", Email: "team@example.com" });
add(settings, "Agency defaults", {
  Email: "admin@example.com",
  Timezone: "Asia/Kolkata",
  Currency: "INR",
});
add("Notifications", "Forma Studio submitted new content", {
  Notes: "Review the revised homepage.",
});

export function pageLimit(name: string) {
  return name === plans[0] ? 4 : name === plans[1] ? 9 : Infinity;
}
export function scopeLabel(name: string) {
  return name === plans[0]
    ? "Basic · Up to 4 pages"
    : name === plans[1]
      ? "Normal · Up to 9 pages"
      : name === plans[2]
        ? "Fully custom · Unlimited pages and customization"
        : "Custom scope";
}
export function validCount(name: string, count: number) {
  return Number.isSafeInteger(count) && count >= 1 && count <= pageLimit(name);
}
export function countPages(text = "") {
  return text.split(/[,;\n]+/).filter((s) => s.trim()).length;
}
export function supportedPlans(rows: Row[], t: Row) {
  return rows
    .filter(
      (p) =>
        p.module === plan &&
        p.status === "Active" &&
        (plans.includes(p.name) || p.name === t.Plan) &&
        !rows.some(
          (x) =>
            x.module === compat &&
            x.Technology === t.Technology &&
            x.Plan === p.name,
        ),
    )
    .map((p) => p.name);
}
export function matches(rows: Row[], r: Row, f: Row) {
  return (
    r.status === "Active" &&
    ["Technology", "Category"].every(
      (k, i) =>
        (!f[k] || r[k] === f[k]) &&
        rows.some(
          (x) =>
            x.module === [tech, cat][i] &&
            x.status === "Active" &&
            x.name === r[k],
        ),
    ) &&
    !rows.some(
      (x) =>
        x.module === compat &&
        x.Technology === r.Technology &&
        x.Category === r.Category,
    ) &&
    supportedPlans(rows, r).some((p) => !f.Plan || p === f.Plan) &&
    (r.Technology !== "WordPress" ||
      (["ACF", "SCF"].includes(r.Provider) && r.Dependencies === r.Provider))
  );
}
export function forDisplay(rows: Row[], t: Row, selected?: string): Row {
  const available = supportedPlans(rows, t);
  return {
    ...t,
    Plan: selected || (available.includes(t.Plan) ? t.Plan : available[0]),
    PlanLabel: selected
      ? scopeLabel(selected)
      : available.length === 3 && plans.every((p) => available.includes(p))
        ? "All 3 plans"
        : available.join(" · "),
  };
}
