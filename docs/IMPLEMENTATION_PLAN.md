# IMPLEMENTATION_PLAN
Require phase evidence and approval before expansion.

## 41. DEVELOPMENT PHASES

Follow this development order.

### PHASE 0 — PLANNING

Inspect the repository before modifying files.

Prepare:

- Product requirements
- Architecture
- Route map
- Database ERD
- Permission matrix
- Business workflows
- Technology compatibility matrix
- WordPress development standards
- Template engine contracts
- Payment state machine
- Project state machine
- Deployment state machine
- API contracts
- Testing strategy
- Implementation milestones

Create:

- docs/PRODUCT_REQUIREMENTS.md
- docs/ARCHITECTURE.md
- docs/DATABASE_DESIGN.md
- docs/PERMISSIONS.md
- docs/WORKFLOWS.md
- docs/TECHNOLOGY_MATRIX.md
- docs/WORDPRESS_STANDARDS.md
- docs/TEMPLATE_ENGINE.md
- docs/API_CONTRACTS.md
- docs/IMPLEMENTATION_PLAN.md
- docs/TESTING_STRATEGY.md
- docs/DECISIONS.md
- docs/PROGRESS.md

Record unresolved business decisions.

### PHASE 1 — DESIGN SYSTEM AND SUPER ADMIN UI

Build:

- Design system
- Login screen
- Super Admin layout
- Sidebar
- Header
- Dashboard
- Employee management
- Developer management
- Client management
- Website technology management
- Website category management
- Website plan management
- Template library
- Technology compatibility management
- Project management
- Quotation management
- Payment management
- Settings

Use realistic, clearly labeled mock data.

Implement functional frontend navigation and interactions.

Do not connect real payment credentials or production databases.

### PHASE 2 — EMPLOYEE PORTAL UI

Build the complete employee portal.

Implement:

- Lead management
- Client onboarding wizard
- Technology selection
- Plan demonstrations
- Compatible template demonstrations
- Quotation workflow
- Requirements review
- Project tracking

### PHASE 3 — CLIENT PORTAL UI

Build the complete client portal.

Implement:

- Category selection
- Technology selection
- Plan selection
- Compatible template filtering
- Quotation acceptance
- Mock payment workflow
- Dynamic requirements
- Project tracking
- Preview
- Revisions
- Final approval
- Limited editing interface

### PHASE 4 — DEVELOPER PORTAL UI

Build:

- Developer dashboard
- Assigned projects
- Technology-aware workspace
- WordPress workspace
- HTML workspace
- React workspace
- Next.js workspace
- Content manager
- SEO configuration
- Preview
- Testing checklist
- Deployment preparation

### PHASE 5 — BACKEND AND DATABASE

Implement:

- MySQL
- Prisma migrations
- Authentication
- Authorization
- REST APIs
- Business logic
- Validation
- Resource ownership
- Audit logs
- File storage

Replace mock services with real APIs without unnecessarily redesigning completed UI screens.

### PHASE 6 — PAYMENT AND BUSINESS WORKFLOWS

Implement:

- Payment sandbox integration
- Quotation versioning
- Invoices
- Approval workflows
- Notifications
- Email
- Background jobs
- Financial verification

### PHASE 7 — WEBSITE ENGINES

Implement and test technology-specific engines.

Recommended implementation order:

1. HTML reference engine
2. WordPress custom-theme engine with ACF/SCF
3. React engine
4. Next.js engine

For each engine, validate:

- Template compatibility
- Project initialization
- Content configuration
- Preview
- Build or package preparation
- Hosting compatibility
- Deployment
- Content publishing
- Backup and rollback where supported

Do not mark an engine as production-ready until its end-to-end tests pass.

### PHASE 8 — DEPLOYMENT AND MAINTENANCE

Implement:

- Hosting adapters
- Domain verification
- Deployment authorization
- Build artifacts
- Deployment logs
- Smoke tests
- Backup
- Rollback
- Maintenance
- Limited content publishing

### PHASE 9 — TESTING AND QUALITY ASSURANCE

Complete:

- Unit tests
- Integration tests
- End-to-end tests
- Authorization tests
- Technology compatibility tests
- Template filtering tests
- WordPress field configuration tests
- WordPress page-builder prohibition checks
- Payment webhook tests
- Responsive UI tests
- Accessibility tests
- Deployment tests
- Regression tests

### PHASE 10 — PRODUCTION PREPARATION

Complete:

- Production configuration
- Database migration strategy
- Backup strategy
- Monitoring
- Error tracking
- Logging
- Security review
- Deployment documentation
- Administrator documentation
- Client documentation

Do not deploy to production without explicit authorization.

---

## 42. STRICT DEVELOPMENT RULES

Follow these rules throughout the project.

1. Do not generate the entire application in one uncontrolled operation.
2. Work phase by phase.
3. Do not skip architecture planning.
4. Inspect existing files before modification.
5. Do not delete working functionality.
6. Do not overwrite user changes.
7. Do not rewrite unrelated files.
8. Do not change approved UI without authorization.
9. Do not introduce unnecessary breaking changes.
10. Use reusable components.
11. Avoid duplicated business logic.
12. Use strict TypeScript.
13. Do not hide errors using unsafe type assertions.
14. Do not disable linting to pass builds.
15. Do not present nonfunctional buttons as completed features.
16. Clearly label mock integrations.
17. Implement loading, empty, error, and success states.
18. Validate all forms.
19. Handle network failures.
20. Prevent duplicate submissions.
21. Confirm destructive actions.
22. Preserve database data during migrations.
23. Never reset production databases without authorization.
24. Never expose secrets.
25. Maintain Git checkpoints.
26. Maintain architecture documentation.
27. Record important decisions.
28. Run tests after each module.
29. Fix regressions before proceeding.
30. Do not mark incomplete features as complete.
31. Do not fabricate payment confirmations.
32. Do not fabricate deployment results.
33. Do not silently change business requirements.
34. Separate development, testing, and production environments.
35. Do not use Elementor or prohibited page builders.
36. Use ACF or SCF for WordPress custom content management.
37. Do not introduce paid dependencies without approval.
38. Do not modify original master templates.
39. Do not mix incompatible website technologies.
40. Do not allow incompatible hosting configurations.
41. Do not perform irreversible operations without explicit authorization.
42. Maintain backward compatibility where reasonably possible.

---

