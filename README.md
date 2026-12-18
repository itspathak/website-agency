# Studio HQ

Run from apps/web using Node 24 and npm ci, then npm run dev. Open /dashboard directly or /login with admin@example.com and studio. This demo stores data under localStorage key studio. Use fictitious inputs only. Sign out from the sidebar to exercise mock login. No backend or external services.

Run npm run lint, npm test, npm run build and node smoke.mjs (requires Edge and free loopback port 4189). Production hosting will require SPA history fallback. See docs/PROGRESS.md for handoff.

## Employee demo
Open /employee/login with aarav@example.com and studio. Open /employee/template-gallery for designs or /employee/new-website-order for the guided order. Use the same browser origin for admin review. Run node employee-smoke.mjs after building. capture.mjs rebuilds local screenshots and needs the original sibling HTML folders and Edge.

## Client demo
Use /client/login with client@example.com and studio. First sign-in seeds Northline Studio examples into the shared local demo including two projects, two simulated payment records and a sent quotation. This affects demo totals. Active employee-created mock clients may use their own unique mock email and the same demo password. Admin must mark their quotation Sent before client acceptance. Run node client-smoke.mjs after building.
