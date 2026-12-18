# ARCHITECTURE
Browser → versioned Express API → domain service → Prisma repository. Only services authorize writes. Transactional outbox dispatches idempotent jobs to isolated engine workers. Keep tenant ID on every aggregate and derive it from session. Phase 1 substitutes browser state for API and never executes packages.

## 4. MAIN APPLICATION TECHNOLOGY STACK

The technology used to build the agency management platform must be independent from the technologies used to build client websites.

### Frontend

- React
- Vite
- TypeScript
- Tailwind CSS
- Shadcn UI
- Lucide React
- React Router
- TanStack Query
- Zustand
- React Hook Form
- Zod
- Recharts

### Backend

- Node.js
- Express.js
- TypeScript
- REST APIs
- Prisma ORM
- MySQL
- Secure authentication
- Role-based access control
- Resource-level authorization
- Background jobs where required

### Integrations

- Razorpay payment adapter
- Stripe payment adapter
- Nodemailer
- SMTP email
- S3-compatible storage
- Domain management adapters
- Hosting adapters
- Deployment adapters
- Google Analytics
- Google Search Console

### Development tools

- Git
- GitHub
- ESLint
- Prettier
- Vitest
- Playwright
- Docker
- OpenAPI

Do not require paid APIs during initial frontend development.

---

## 5. PROJECT ARCHITECTURE

Use a modular monolith architecture.

Recommended project structure:

    website-agency-platform/
      apps/
        web/
          src/
            assets/
            components/
            layouts/
            pages/
            features/
            hooks/
            services/
            stores/
            routes/
            types/
            utils/
            constants/
            validations/
        api/
          src/
            config/
            modules/
            middleware/
            services/
            repositories/
            jobs/
            integrations/
            utils/
            types/
          prisma/
      packages/
        ui/
        shared-types/
        validation/
      website-engines/
        wordpress/
        html/
        react/
        nextjs/
      docs/
      infrastructure/
      scripts/
      .env.example
      README.md

Client website projects and generated build artifacts must be stored in isolated project workspaces or appropriate external storage.

Do not place all generated client websites inside the main platform's production application directory.

Keep the management application separate from deployed client websites.

---

