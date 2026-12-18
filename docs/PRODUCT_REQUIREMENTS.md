# PRODUCT_REQUIREMENTS
Acceptance scope by module. Phase gates in IMPLEMENTATION_PLAN govern delivery.

## 2. PROJECT VISION

Build a centralized white-label platform through which a website agency can manage its entire business.

The agency owner hires employees who sell website development services to businesses, individuals, professionals, and companies.

Employees onboard clients into the platform.

Clients select:

- Website category
- Website technology
- Website plan
- Compatible website template

Clients receive quotations, make payments, submit requirements, review website previews, request revisions, and approve completed websites.

The agency's internal development team creates and deploys the websites.

Clients do not build their own websites.

The platform must manage the complete lifecycle from lead generation to website maintenance.

---

## 3. CORE BUSINESS WORKFLOW

Implement the following complete workflow:

1. Super Admin creates employee accounts.
2. Employee logs into the employee portal.
3. Employee visits potential customers.
4. Employee demonstrates website plans and templates.
5. Employee creates a lead.
6. Employee converts the lead into a client.
7. Employee creates the client's account.
8. Client receives a secure login invitation.
9. Client logs into the client portal.
10. Client selects a website category.
11. Client selects a website technology.
12. Client selects a website plan.
13. Client browses compatible templates.
14. Employee generates an official quotation.
15. Client reviews and accepts the quotation.
16. Client completes advance payment.
17. Backend verifies payment.
18. Client finalizes the template.
19. Client submits detailed website requirements.
20. Employee reviews requirements.
21. Employee forwards requirements to Super Admin.
22. Super Admin approves the project.
23. Super Admin assigns a developer.
24. Developer creates the website.
25. Developer implements mandatory SEO, AEO, GEO, and CTA features.
26. Developer submits the website preview.
27. Client reviews the website.
28. Client requests revisions if required.
29. Developer completes approved revisions.
30. Client gives final approval.
31. Client pays the remaining balance.
32. Backend verifies payment.
33. Authorized administrator approves deployment.
34. Website is deployed to the client's domain and hosting.
35. Deployment is verified.
36. Client and employee receive notifications.
37. Client receives limited content editing access.
38. Agency manages maintenance and support.

All important business transitions must be validated on the backend.

---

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

## 6. USER ROLES

Implement four primary user roles.

### SUPER ADMIN

Complete platform control.

Permissions:

- Manage employees
- Manage developers
- Manage clients
- Manage leads
- Manage roles and permissions
- Manage website technologies
- Manage website categories
- Manage website plans
- Manage internal pricing
- Manage templates
- Manage quotations
- Review payments
- Approve requirements
- Assign developers
- Manage projects
- Manage SEO services
- Approve deployments
- Manage live websites
- Manage support
- Manage reports
- Manage white-label branding
- Manage system settings
- View audit logs

### EMPLOYEE / SALES EXECUTIVE

Permissions:

- Create leads
- Manage assigned leads
- Create client accounts
- Manage assigned clients
- Explain website technologies
- Explain website plans
- Demonstrate compatible templates
- Generate quotations using approved pricing rules
- Track payments
- Review client requirements
- Request clarification
- Forward requirements to Super Admin
- Track assigned projects
- Manage follow-ups
- View personal performance

Employees cannot modify protected pricing rules, access unrelated clients, or deploy websites.

### CLIENT

Permissions:

- Manage profile
- Manage business information
- Select website category
- Select website technology
- Select website plan
- Browse compatible templates
- Accept quotations
- Make payments
- Submit requirements
- Upload business assets
- Track projects
- Preview websites
- Request revisions
- Approve websites
- Access live website information
- Edit authorized content fields
- Raise support tickets

Clients cannot access source code, unrelated projects, internal development tools, protected design settings, or hosting credentials.

### DEVELOPER

Permissions:

- View assigned projects
- View approved requirements
- Access assigned template versions
- Develop client websites
- Manage approved content
- Customize approved layouts
- Configure SEO, AEO, GEO, and CTA features
- Generate previews
- Complete testing
- Prepare deployment
- Submit projects for review

Developers cannot access unrelated projects, protected financial information, or unauthorized system settings.

Enforce all permissions on the backend.

---

## 7. SUPER ADMIN PORTAL

Create a premium Super Admin dashboard.

### Navigation

Overview:

- Dashboard
- Business analytics
- Recent activity

Sales management:

- Leads
- Employees
- Clients
- Follow-ups
- Quotations

Website catalog:

- Website technologies
- Website categories
- Website plans
- Pricing manager
- Theme library
- Template library
- Technology compatibility

Project management:

- Requirements
- Approvals
- Projects
- Developer assignments
- Development workspace
- Change requests
- Quality assurance

Financial management:

- Payments
- Transactions
- Invoices
- Refunds
- Outstanding balances
- Revenue reports

Website services:

- SEO manager
- AEO manager
- GEO manager
- CTA manager
- Domain manager
- Hosting manager
- Deployment manager
- Live websites
- Maintenance

Administration:

- Developers
- Roles and permissions
- Notifications
- Support tickets
- Reports
- White-label branding
- Audit logs
- System settings

### Dashboard widgets

Display:

- Total employees
- Active employees
- Total developers
- Total clients
- New leads
- Converted leads
- Active projects
- Pending approvals
- Websites under development
- Websites awaiting client approval
- Live websites
- Total revenue
- Advance payments
- Outstanding payments
- Monthly revenue chart
- Sales conversion chart
- Website technology distribution
- Plan popularity
- Project status distribution
- Employee performance
- Developer workload
- Upcoming deadlines
- Recent activity

All widgets must support relevant navigation and filters.

---

## 8. EMPLOYEE PORTAL

Create the following pages:

- Dashboard
- My leads
- Add lead
- My clients
- Add client
- Client details
- Website technologies
- Website categories
- Website plans
- Template demonstrations
- Quotations
- Payments
- Client requirements
- Project tracking
- Follow-ups
- Notifications
- My performance
- Profile

### Client onboarding wizard

Step 1: Client personal information.

Step 2: Business information.

Step 3: Website category.

Step 4: Preferred website technology.

Step 5: Website plan.

Step 6: Compatible template demonstrations.

Step 7: Quotation preparation.

Step 8: Client account creation.

Step 9: Secure invitation.

Step 10: Payment tracking.

Step 11: Requirements review.

Step 12: Forward to Super Admin.

Support draft saving, validation, progress tracking, and mobile-friendly forms.

Never send plaintext passwords through email.

---

## 9. CLIENT PORTAL

Create a simple, attractive, mobile-friendly client portal.

Clients may not have technical knowledge.

Use clear explanations instead of unnecessary technical terminology.

### Navigation

- Dashboard
- My profile
- My business
- Website category
- Website technology
- Website plans
- Website templates
- My quotations
- Payments
- Website requirements
- My projects
- Website preview
- Change requests
- My websites
- Website content
- Support
- Notifications

### Client dashboard

Display:

- Welcome message
- Current project
- Selected technology
- Selected plan
- Selected template
- Project progress
- Payment status
- Pending actions
- Estimated delivery date
- Website preview availability
- Recent notifications
- Support information

Create a visual project timeline.

Do not display internal development notes or protected financial information.

---

## 10. WEBSITE TECHNOLOGY MANAGEMENT

Create a dedicated dynamic Website Technology module.

Initially support:

### Technology 1 — WordPress

Suitable for:

- Business websites
- Corporate websites
- Blogs
- Content-driven websites
- Service websites
- Websites requiring content management

Technical stack:

- WordPress
- PHP
- MySQL
- Custom WordPress themes
- ACF or SCF
- Custom post types
- Custom taxonomies
- Custom templates

### Technology 2 — HTML / CSS / JavaScript

Suitable for:

- Static business websites
- Landing pages
- Portfolios
- Lightweight websites
- Small company websites

Technical stack:

- Semantic HTML5
- CSS3
- JavaScript
- Bootstrap or approved CSS framework when required

### Technology 3 — React.js

Suitable for:

- Interactive websites
- Modern business websites
- Portfolios
- Dynamic user interfaces
- Web applications

Technical stack:

- React
- Vite
- TypeScript
- Reusable components
- Approved styling system

### Technology 4 — Next.js

Suitable for:

- SEO-focused websites
- Dynamic websites
- High-performance websites
- Content-driven applications
- Websites requiring server rendering

Technical stack:

- Next.js
- App Router
- TypeScript
- React
- Server and client components as appropriate

### Additional option

Provide a client-facing option:

Not sure? Help me choose.

If selected, allow the employee or Super Admin to recommend a technology based on:

- Business requirements
- Content management needs
- Budget
- Hosting availability
- SEO requirements
- Required integrations
- Maintenance requirements

The client must confirm the recommended technology before quotation acceptance.

### Technology management fields

Each technology must contain:

- ID
- Name
- Slug
- Description
- Icon
- Logo
- Advantages
- Suitable website types
- Supported categories
- Supported plans
- Hosting requirements
- Content management capabilities
- Supported deployment methods
- Technology configuration
- Active status
- Display order

Super Admin must be able to create, update, archive, and reorder technologies.

Adding a technology record does not automatically create a working development or deployment engine.

A new technology requires a validated engine implementation before automated deployment can be enabled.

---

## 11. STRICT WORDPRESS DEVELOPMENT STANDARD

This section is mandatory for every WordPress client website.

### Allowed WordPress development approach

Use:

- Custom WordPress theme development
- PHP
- Semantic HTML
- CSS
- JavaScript
- WordPress template hierarchy
- WordPress hooks
- WordPress filters
- WordPress REST API when required
- ACF or SCF
- Custom post types
- Custom taxonomies
- Custom theme settings
- Reusable template parts

### Strictly prohibited

Do not use:

- Elementor
- Elementor Pro
- Divi Builder
- WPBakery
- Visual Composer
- Beaver Builder
- Brizy
- Oxygen Builder
- Other third-party visual page builders
- Page-builder-dependent themes
- Templates that require prohibited page builders

Do not implement a drag-and-drop page builder as part of the WordPress website.

The website must remain fully functional without any visual page builder.

### ACF / SCF requirement

Prefer Secure Custom Fields (SCF) where it meets the project requirements.

Allow Advanced Custom Fields (ACF) as an approved alternative.

Use only one selected custom-field provider per WordPress project unless a documented migration requires otherwise.

Do not activate both providers simultaneously without verified compatibility.

Store the selected field provider in the project configuration.

Validate the availability and licensing of required field types before development.

Do not assume premium ACF functionality is freely available.

Never use nulled or unauthorized plugins.

### Dynamic content management

Use ACF or SCF for applicable website content:

- Hero title
- Hero description
- Hero image
- Hero buttons
- About section
- Services section
- Products section
- Testimonials
- Gallery
- Team members
- FAQ
- Contact information
- Business opening hours
- Social media links
- Footer content
- CTA sections
- Custom banners
- Section images
- Section headings
- Section descriptions

Use appropriate field types:

- Text
- Textarea
- WYSIWYG
- Image
- Gallery
- URL
- Link
- Select
- True or false
- Relationship
- Post object
- Group
- Repeater where supported
- Flexible content where supported

If the selected field provider does not support a required field type, use an approved alternative architecture.

Do not silently introduce a paid dependency.

### Custom post types

Create custom post types where appropriate:

- Services
- Products
- Testimonials
- Team members
- Projects
- Portfolio
- FAQs
- Locations
- Case studies

Use native WordPress posts for blog functionality where appropriate.

Use custom taxonomies when content requires categorization.

### Theme structure

Use a professional custom theme structure:

    custom-client-theme/
      style.css
      functions.php
      index.php
      header.php
      footer.php
      front-page.php
      page.php
      single.php
      archive.php
      search.php
      404.php
      screenshot.png
      assets/
        css/
        js/
        images/
        fonts/
      inc/
        theme-setup.php
        enqueue-assets.php
        custom-post-types.php
        custom-taxonomies.php
        custom-fields.php
        theme-options.php
        security.php
        seo.php
      template-parts/
        sections/
        components/
      page-templates/
      field-config/
      languages/

Use additional templates when required by the approved website scope.

### WordPress coding standards

- Prefix custom functions to prevent naming conflicts.
- Use appropriate WordPress hooks.
- Enqueue CSS and JavaScript properly.
- Escape output.
- Sanitize input.
- Validate uploaded files.
- Use nonces for protected actions.
- Check user capabilities.
- Use prepared database queries where necessary.
- Avoid unnecessary direct database access.
- Do not modify WordPress core files.
- Do not modify third-party plugin source files.
- Avoid unnecessary plugins.
- Avoid unnecessary jQuery dependencies.
- Use translation-ready strings.
- Optimize images and assets.
- Follow WordPress coding standards.

### WordPress field configuration

Version-control field group definitions.

Use supported local JSON, PHP registration, or approved field configuration export mechanisms.

Field configuration must be reproducible across development, staging, and production environments.

Never hardcode environment-specific field IDs where portable field keys or configuration can be used.

### WordPress client editing

Create a restricted client content editor role.

Allow clients to edit only authorized pages, posts, custom post types, and fields.

Clients must not have unrestricted access to:

- Theme editor
- Plugin editor
- Plugin installation
- Theme installation
- Global settings
- User management
- Protected field groups
- Source code
- Deployment settings

Hide unnecessary WordPress admin menu items.

Enforce restrictions through capabilities and backend checks, not only menu visibility.

### WordPress SEO

Implement:

- Dynamic page titles
- Meta descriptions
- Canonical URLs
- XML sitemap
- Robots directives
- Open Graph metadata
- Structured data
- Breadcrumbs where appropriate
- Semantic HTML
- Image alt attributes
- FAQ content
- Business entity information
- CTA sections

Use native WordPress capabilities or an approved SEO plugin when necessary.

Avoid duplicate metadata, conflicting SEO plugins, and duplicate structured data.

### WordPress e-commerce

WooCommerce may be used only when the approved project requires e-commerce.

WooCommerce must use compatible custom theme templates.

Do not introduce Elementor or another prohibited page builder for WooCommerce customization.

### WordPress deployment

Support compatible PHP and MySQL hosting.

Deployment may include:

- WordPress installation
- Custom theme installation
- Approved plugin installation
- Database configuration
- Content migration
- Field group import
- Media migration
- Domain configuration
- SSL verification
- Permalink configuration
- Cache configuration
- Backup
- Smoke testing

Use WP-CLI where supported and authorized.

Do not assume every shared hosting provider supports SSH or WP-CLI.

Never overwrite an existing WordPress installation without a verified backup and explicit approval.

---

## 12. HTML WEBSITE DEVELOPMENT STANDARD

For HTML websites:

- Use semantic HTML5.
- Use maintainable CSS.
- Use modular JavaScript.
- Create reusable components or build-time partials where appropriate.
- Optimize images and fonts.
- Implement responsive design.
- Use accessible forms.
- Avoid unnecessary dependencies.
- Include mandatory SEO, AEO, GEO, and CTA features.

Support static hosting and compatible shared hosting.

Contact forms must use an approved backend endpoint or supported form service.

Do not expose email credentials in JavaScript.

For limited client editing, implement a secure publishing workflow or content service.

Do not pretend static HTML files can update automatically without a publishing mechanism.

---

## 13. REACT WEBSITE DEVELOPMENT STANDARD

For React websites:

- Use React with Vite.
- Use TypeScript.
- Create reusable components.
- Separate business logic from UI.
- Use structured routing.
- Implement accessible forms.
- Optimize bundle size.
- Use lazy loading where appropriate.
- Avoid unnecessary dependencies.
- Use approved API integrations.
- Include mandatory SEO, AEO, GEO, and CTA features.

For websites requiring reliable search indexing, evaluate prerendering, static generation, or an appropriate server-rendered alternative.

Do not assume a client-side React application automatically provides optimal SEO.

Use compatible static hosting or application hosting according to project requirements.

Configure SPA routing fallback where necessary.

---

## 14. NEXT.JS WEBSITE DEVELOPMENT STANDARD

For Next.js websites:

- Use App Router.
- Use TypeScript.
- Use server components where appropriate.
- Use client components only when required.
- Use Metadata API.
- Implement dynamic metadata.
- Implement sitemap generation.
- Implement robots configuration.
- Use appropriate rendering strategies.
- Optimize images and fonts.
- Use server-side validation.
- Protect server-side credentials.
- Include mandatory SEO, AEO, GEO, and CTA features.

Support:

- Static export when compatible with requirements
- Node.js hosting
- Compatible managed Next.js hosting

Do not deploy server-dependent Next.js functionality to static-only hosting.

Validate hosting compatibility before accepting the deployment configuration.

---

## 15. WEBSITE CATEGORY MANAGEMENT

Create a dynamic category system.

Initial categories:

- Business
- Corporate
- Personal portfolio
- Professional portfolio
- Restaurant
- Cafe
- Hotel
- Hospital
- Clinic
- Education
- Coaching
- Real estate
- Construction
- Manufacturing
- Agriculture
- Travel
- Tourism
- Gym
- Fitness
- Beauty
- Salon
- Photography
- Legal services
- Consulting
- Digital marketing
- E-commerce
- Startup
- NGO
- Event management
- Custom website

Each category must include:

- Name
- Description
- Slug
- Icon
- Thumbnail
- Supported technologies
- Supported plans
- Available templates
- Recommended pages
- Recommended features
- Dynamic requirements schema
- Active status
- Display order

Allow Super Admin to manage categories without modifying frontend source code.

---

## 16. WEBSITE SELECTION WIZARD

Create a guided multi-step website selection process.

Step 1: Select website category.

Step 2: Select website technology.

Step 3: Select website plan.

Step 4: Browse compatible templates.

Step 5: Review selection.

Step 6: Request or review quotation.

The wizard must preserve selected values when navigating backward.

If the category, technology, or plan changes:

- Recalculate template compatibility.
- Clear incompatible template selections.
- Update applicable requirements.
- Update available features.
- Recalculate draft quotation when necessary.
- Inform the client about affected selections.

Do not silently change an accepted quotation or approved project.

Once payment or project approval has occurred, changes must follow the formal change-request and quotation revision workflow.

---

## 17. WEBSITE PLANS

Create three website plans.

Do not display prices on plan cards.

Only show:

- Plan name
- Description
- Features
- Included services
- Limitations
- Selection button

Pricing is displayed only in an official quotation.

### PLAN 1.0 — BASIC WEBSITE

A professional website based on an existing compatible template.

Includes:

- Four-page website scope
- Ready-made template
- Logo replacement
- Content replacement
- Image replacement
- Business information
- Responsive design
- Contact form
- Social media links
- Basic technical SEO
- On-page SEO
- Basic AEO
- Basic GEO
- Essential CTA buttons

No major layout redesign.

No unapproved custom functionality.

### PLAN 2.0 — CUSTOMIZED WEBSITE

A website based on an existing compatible template with additional customization.

Includes:

- Multiple pages according to approved scope
- Template customization
- Color customization
- Typography customization
- Layout adjustments
- Section rearrangement
- Custom banners
- Additional sections
- Approved integrations
- Enhanced technical SEO
- Enhanced on-page SEO
- AEO content optimization
- GEO content optimization
- Multiple CTA placements

All customization must remain within approved project scope.

### PLAN 3.0 — FULLY CUSTOM WEBSITE

A fully customized website based on approved client requirements.

Includes:

- Custom UI/UX design
- Custom layouts
- Custom page structures
- Custom functionality
- Advanced integrations
- Custom business workflows
- Advanced animations
- Performance optimization
- Advanced technical SEO
- Complete on-page SEO
- Advanced AEO
- Advanced GEO
- Structured data
- Conversion-focused CTA strategy

Plan 3.0 supports custom development but does not mean unlimited development.

Every custom requirement must be technically feasible, estimated, documented, and approved.

### Technology compatibility

All three plans may support WordPress, HTML, React, and Next.js when compatible with the required functionality.

Super Admin can manage plan-to-technology compatibility.

A plan cannot override technology limitations or prohibited development practices.

For WordPress, Elementor and other prohibited page builders remain prohibited in all three plans.

---

## 18. MANDATORY SEO, AEO, GEO, AND CTA

SEO, AEO, GEO, and CTA services are mandatory for ALL THREE plans.

Clients cannot remove, uncheck, disable, or exclude these services.

Display them as included and locked.

### SEO

Implement applicable:

- Technical SEO
- On-page SEO
- Meta titles
- Meta descriptions
- Semantic HTML
- Heading hierarchy
- Image alt text
- Internal links
- Canonical URLs
- XML sitemap
- Robots.txt
- Mobile optimization
- Open Graph metadata
- Structured data
- Performance optimization

### AEO

Implement applicable:

- Direct-answer content
- Question-and-answer structure
- FAQ sections
- Clear headings
- Search-intent-focused content
- Relevant structured data
- Concise service explanations

### GEO

Implement applicable:

- Clear business entity information
- Consistent brand information
- Accurate and verifiable content
- Context-rich service descriptions
- Relevant source references
- Machine-readable content
- Structured business information

### CTA

Support:

- Contact us
- Call now
- WhatsApp
- Request quotation
- Book appointment
- Get directions
- Request callback
- Purchase
- Order now
- Custom approved CTA

CTA selection must depend on the website category and business objective.

The depth of optimization must increase across Plan 1.0, Plan 2.0, and Plan 3.0.

Do not guarantee search rankings, AI citations, featured snippets, or inclusion in AI-generated answers.

---

## 19. TEMPLATE LIBRARY

Create a technology-aware template management system.

Each template must include:

- Template ID
- Template name
- Slug
- Description
- Website technology
- Website categories
- Supported plans
- Thumbnail
- Preview images
- Live demonstration URL
- Desktop preview
- Tablet preview
- Mobile preview
- Available pages
- Available sections
- Supported features
- Template version
- Source package reference
- License information
- Required dependencies
- Hosting requirements
- Active status
- Created date
- Updated date

### WordPress-specific template metadata

Include:

- Required WordPress version
- Required PHP version
- Custom theme package
- ACF or SCF provider
- Required field configuration
- Required plugins
- Custom post types
- Supported content fields
- Page-builder-free validation status

Reject WordPress templates that require Elementor or another prohibited page builder.

### Template filtering

Filter templates using:

- Selected category
- Selected technology
- Selected plan
- Active status
- Compatibility status
- Template features

All selected compatibility conditions must be satisfied.

Example:

Category: Restaurant.

Technology: WordPress.

Plan: Plan 2.0.

Display only active restaurant templates built for WordPress that support Plan 2.0 and comply with the ACF/SCF custom-theme standard.

Do not display HTML, React, or Next.js templates in those results.

Enforce template compatibility on the backend.

### Template management actions

Super Admin can:

- Add template
- Edit template
- Upload template package
- Create template version
- Assign category
- Assign technology
- Assign supported plans
- Publish demonstration
- Archive template
- Validate compatibility

### Template isolation

Never modify the original master template during client website development.

Create an isolated project-specific copy.

Record the exact source template version.

Updating a master template must not automatically modify existing client websites.

Do not execute untrusted uploaded template code inside the main management application.

Validate archives against path traversal, malicious files, and unsafe extraction.

Use isolated preview environments.

---

## 20. QUOTATION AND PRICING MANAGEMENT

Pricing must not appear on plan cards.

Super Admin manages internal pricing rules.

Pricing can depend on:

- Website technology
- Website category
- Website plan
- Number of pages
- Additional features
- Custom functionality
- Required integrations
- Content management requirements
- Domain
- Hosting
- Maintenance
- Applicable taxes
- Approved discounts

Quotation fields:

- Quotation ID
- Client
- Employee
- Website category
- Website technology
- Website plan
- Preferred template
- Project scope
- Included services
- Additional services
- Total amount
- Advance amount
- Remaining amount
- Currency
- Tax details
- Terms and conditions
- Expiration date
- Quotation version

Statuses:

- Draft
- Pending approval
- Approved
- Sent
- Accepted
- Rejected
- Expired
- Cancelled

Employees cannot override protected pricing rules.

Accepted quotations must be immutable snapshots.

Any subsequent change must create a revised quotation.

Do not permit a technology change after quotation acceptance without reviewing compatibility, scope, and pricing.

---

## 21. PAYMENT SYSTEM

Create a secure payment module.

Support:

- Razorpay
- Stripe
- Provider-independent adapters
- Advance payments
- Remaining payments
- Payment history
- Receipts
- Invoices
- Failed payments
- Retries
- Refund tracking
- Reconciliation

Initial proposed advance amount: USD 150.

Make the advance amount configurable by Super Admin.

Allow different advance rules in the future.

The advance payment must be deducted from the total accepted quotation.

It must not be an additional charge.

Validate currency and payable amounts.

### Advance payment workflow

1. Client browses categories, technologies, plans, and demonstrations.
2. Quotation is generated.
3. Client accepts quotation.
4. Client initiates advance payment.
5. Backend verifies payment.
6. Final template selection is unlocked.
7. Detailed requirements submission is unlocked.
8. Internal approval workflow begins.

### Final payment workflow

1. Developer completes website.
2. Client receives preview.
3. Approved revisions are completed.
4. Client approves the exact final website version.
5. Remaining balance becomes payable.
6. Backend verifies remaining payment.
7. Deployment becomes eligible for authorization.

### Payment statuses

- Pending
- Processing
- Paid
- Failed
- Cancelled
- Partially refunded
- Refunded

### Payment security

- Verify signatures on the backend.
- Verify webhook signatures.
- Implement idempotency.
- Prevent duplicate transactions.
- Store money in integer minor units.
- Never trust frontend payment success alone.
- Never store raw card details.
- Use provider-hosted checkout where appropriate.
- Separate test and production credentials.
- Record financial audit history.

Do not enable live payments until provider eligibility, currency support, tax requirements, and refund policies are confirmed.

---

## 22. DYNAMIC REQUIREMENTS FORM ENGINE

Requirements must depend on:

- Website category
- Website technology
- Website plan
- Approved quotation scope
- Required features

### Business information

- Business name
- Tagline
- Business description
- Industry
- Address
- Email
- Phone
- WhatsApp
- Opening hours
- Social media links

### Website information

- Website name
- Website objective
- Target audience
- Target location
- Design preferences
- Brand colors
- Preferred typography
- Reference websites
- Required pages
- Required functionality

### Website assets

- Logo
- Business photographs
- Product images
- Service images
- Cover images
- Videos
- Documents
- Brochures

### Website pages

- Home
- About
- Services
- Products
- Menu
- Gallery
- Portfolio
- Blog
- Testimonials
- FAQ
- Contact
- Privacy policy
- Terms and conditions
- Custom pages

Enforce approved page scope.

### Website functionality

- Contact form
- WhatsApp
- Google Maps
- Booking
- Appointments
- Product catalog
- Online ordering
- Payment integration
- Newsletter
- Testimonials
- FAQ
- Custom integrations

### WordPress-specific requirements

Display when WordPress is selected:

- Existing WordPress installation
- Existing website URL
- Existing hosting
- Content migration requirements
- Blog requirements
- Custom post type requirements
- Editable content requirements
- Existing approved plugin requirements
- WooCommerce requirements where applicable

The agency selects ACF or SCF according to technical compatibility.

Do not offer Elementor as a client option.

### HTML-specific requirements

- Static page requirements
- Form processing requirements
- Content update frequency
- Static hosting information

### React-specific requirements

- Interactive functionality
- API integration requirements
- Routing requirements
- Dynamic content requirements
- Authentication requirements where approved

### Next.js-specific requirements

- Dynamic content requirements
- Rendering requirements
- CMS requirements
- API integrations
- Server functionality
- Hosting compatibility

Technical fields may be completed by employees or developers instead of requiring nontechnical clients to answer them.

### SEO information

- Target keywords
- Target audience
- Business location
- Competitor websites
- Existing website
- Existing analytics
- Google Business Profile information

Technical SEO fields may remain empty for agency research.

### Portfolio requirements

- Full name
- Professional title
- Profile photo
- About me
- Skills
- Experience
- Education
- Projects
- Certifications
- Resume
- LinkedIn
- GitHub
- Contact information

### Domain and hosting

- Existing domain
- Domain provider
- Hosting availability
- Hosting provider
- Hosting type
- DNS access status
- Deployment access status

Never collect hosting passwords through ordinary requirements fields.

### Form functionality

- Multi-step forms
- Conditional fields
- Auto-save
- Save as draft
- Resume later
- File uploads
- Validation
- Progress indicator
- Review before submission
- Version history

---

## 23. REQUIREMENT APPROVAL WORKFLOW

Employee actions:

- Review requirements
- Approve and forward
- Request clarification
- Return to client
- Add internal notes

Super Admin actions:

- Approve requirements
- Request clarification
- Return to employee
- Request revised quotation
- Approve project
- Assign developer
- Set estimated delivery date

Maintain approval history containing:

- User
- Role
- Action
- Previous status
- New status
- Comments
- Timestamp
- Requirement version

Do not allow development to begin until required payment and approval conditions are satisfied.

---

## 24. PROJECT MANAGEMENT

Each project must include:

- Project ID
- Client
- Assigned employee
- Assigned developer
- Website category
- Website technology
- Website plan
- Accepted quotation version
- Selected template version
- Approved requirements version
- Start date
- Estimated delivery date
- Project status
- Payment status
- Approval status
- Deployment status
- Development progress
- Internal notes
- Client-visible notes

Support:

- List view
- Kanban board
- Project details
- Task management
- Timeline
- Developer assignments
- Priorities
- Deadlines
- Comments
- Attachments
- Search
- Filters
- Activity history

### Project stages

- Draft
- Quotation pending
- Quotation accepted
- Advance payment pending
- Advance payment verified
- Requirements pending
- Requirements submitted
- Employee review
- Super Admin review
- Approved
- Developer assigned
- In development
- Internal testing
- Preview available
- Revision requested
- Final approval pending
- Final approval completed
- Remaining payment pending
- Ready for deployment
- Deployment in progress
- Live
- Maintenance
- Cancelled

Use separate payment, approval, and deployment state machines.

Prevent unauthorized transitions.

---

## 25. DEVELOPER PORTAL

Create:

- Developer dashboard
- Assigned projects
- Development tasks
- Approved requirements
- Technology workspace
- Template workspace
- Content manager
- Media manager
- Page manager
- SEO manager
- AEO manager
- GEO manager
- CTA manager
- Website preview
- Testing checklist
- Deployment preparation
- Notifications

### Technology-aware workspace

When the assigned project uses WordPress, display:

- Custom theme information
- Selected ACF/SCF provider
- Field group configuration
- Custom post types
- Approved plugins
- Page templates
- Content migration tasks
- WordPress testing checklist

When the assigned project uses HTML, display:

- Page structure
- HTML files
- CSS assets
- JavaScript assets
- Form integration tasks
- Static build information

When the assigned project uses React, display:

- Components
- Routes
- API integrations
- Build configuration
- Rendering and SEO tasks

When the assigned project uses Next.js, display:

- App Router structure
- Routes
- Metadata
- Rendering strategy
- Server functionality
- Hosting compatibility

The management platform does not need to become a browser-based IDE.

Allow developers to use approved local repositories and development tools.

Integrate project repositories, build artifacts, and preview links through secure workflows.

---

## 26. WEBSITE ENGINE ARCHITECTURE

Create a common website engine interface.

Each technology engine should support applicable operations:

- Validate template
- Validate compatibility
- Initialize project
- Prepare content
- Validate project configuration
- Generate or register preview
- Build website where applicable
- Run technology-specific checks
- Prepare deployment
- Publish approved content
- Verify deployment
- Create backup where supported
- Roll back where supported

Implement separate engines:

- WordPress engine
- HTML engine
- React engine
- Next.js engine

Do not mix technology-specific logic into the main project controller.

Use provider adapters and capability checks.

Not every engine supports every operation in the same way.

For example, WordPress deployment may require database migration, while HTML deployment may only require static files.

Start with a tested reference implementation before enabling additional automated engines.

---

## 27. WEBSITE PREVIEW

Create a secure client-specific preview system.

Support:

- Desktop preview
- Tablet preview
- Mobile preview
- Full-screen preview
- Preview version history
- Secure preview access
- Page-specific comments
- Revision requests
- Final approval

Separate:

- Master template demonstration
- Internal development preview
- Client website preview
- Production website

Prevent private preview websites from being indexed.

Use access control, not only robots directives.

Final approval must reference an exact website version.

If the approved version changes materially, require reapproval.

---

## 28. CHANGE REQUEST MANAGEMENT

Each change request must include:

- Project
- Website version
- Page
- Section
- Description
- Attachment
- Priority
- Requested date
- Status

Statuses:

- Submitted
- Under review
- Approved
- Additional quotation required
- In progress
- Completed
- Rejected

Separate included revisions from additional paid work.

Require client approval of revised pricing before implementing chargeable scope changes.

Maintain complete revision history.

---

## 29. CLIENT LIMITED CONTENT EDITING

After deployment, allow clients to edit only authorized content.

Examples:

- Business phone
- Email
- Address
- Opening hours
- Approved text
- Approved images
- Services
- Products
- Social media links

Do not allow clients to modify:

- Source code
- Layout structure
- Global design system
- Protected sections
- Technical SEO settings
- Deployment settings
- Hosting credentials
- Security settings

### WordPress content editing

Use restricted WordPress roles and approved ACF/SCF fields.

The agency portal may integrate with WordPress through a secure, authenticated, narrowly scoped API.

Do not expose WordPress administrator credentials.

### HTML content editing

Use a secure content publishing and rebuild workflow.

### React content editing

Use an approved content API, CMS, or rebuild workflow.

### Next.js content editing

Use an approved CMS, content API, or publishing workflow compatible with the selected rendering strategy.

Maintain:

- Field-level permissions
- Content version history
- Validation
- Publishing status
- Rollback support
- Audit history

---

## 30. DOMAIN AND HOSTING MANAGEMENT

Support:

- Client-owned domains
- Agency-managed domains
- Existing hosting
- New hosting
- Shared hosting
- Static hosting
- VPS
- Managed WordPress hosting
- Node.js hosting
- Compatible Next.js hosting

### Hosting compatibility

WordPress:

- Compatible PHP
- MySQL or compatible database
- Required WordPress environment

HTML:

- Static hosting
- Shared hosting
- Compatible web server

React:

- Static hosting for compatible builds
- Appropriate application hosting where required

Next.js:

- Static hosting only for compatible static exports
- Node.js or supported managed runtime for server-dependent functionality

Prevent incompatible deployment configurations.

Store:

- Domain name
- Domain provider
- Hosting provider
- Hosting type
- Domain ownership status
- DNS verification
- SSL status
- Deployment method
- Connection status

Use encrypted secret storage.

Never expose credentials in API responses, logs, frontend state, or emails.

---

## 31. DEPLOYMENT MANAGEMENT

Deployment prerequisites:

- Approved requirements
- Completed development
- Passed testing checklist
- Final client approval
- Verified full payment
- Verified domain access
- Compatible hosting
- Authorized deployment approval

Deployment workflow:

1. Validate prerequisites.
2. Validate technology and hosting compatibility.
3. Create backup where applicable.
4. Prepare approved website version.
5. Validate build artifacts or WordPress package.
6. Configure environment.
7. Deploy using the selected technology adapter.
8. Configure DNS where authorized.
9. Configure or verify SSL.
10. Perform smoke tests.
11. Verify website accessibility.
12. Record deployment result.
13. Notify client and employee.

Statuses:

- Not started
- Awaiting prerequisites
- Ready
- In progress
- Verification
- Successful
- Failed
- Rolled back

Maintain:

- Deployment version
- Deployment logs
- Deployment timestamp
- Hosting information
- Error details
- Backup reference
- Rollback information

Do not claim successful deployment without actual verification.

Never perform destructive deployment operations without authorization.

---

## 32. WEBSITE MAINTENANCE

Create a live website management section.

Support:

- Website URL
- Technology
- Current version
- Website status
- Domain information
- Hosting information
- SSL status
- Maintenance requests
- Content updates
- Backup history
- Renewal tracking
- Additional development requests

For WordPress, support authorized tracking of:

- WordPress core version
- Theme version
- ACF/SCF version
- Approved plugin versions
- Available updates
- Backup status

Do not automatically apply potentially breaking updates to live websites without an approved update and testing policy.

Maintenance plans are configurable and optional unless included in the accepted quotation.

---

## 33. NOTIFICATION SYSTEM

Implement:

- In-app notifications
- Email notifications
- Notification preferences
- Read and unread status
- Notification history

Events:

- Account created
- Quotation generated
- Quotation accepted
- Payment successful
- Payment failed
- Requirements submitted
- Clarification requested
- Project approved
- Developer assigned
- Development started
- Preview available
- Revision requested
- Final approval
- Remaining payment received
- Deployment started
- Website live
- Support ticket updated

Use reusable white-label notification templates.

Prevent duplicate notifications during retries.

---

## 34. SUPPORT TICKET SYSTEM

Support:

- Ticket creation
- Ticket categories
- Project association
- Website association
- Priority
- Assigned support user
- Client messages
- Internal notes
- Attachments
- Status history

Statuses:

- Open
- Assigned
- In progress
- Waiting for client
- Resolved
- Closed

Clients can access only their own support tickets.

---

## 35. REPORTS AND ANALYTICS

Super Admin reports:

- Revenue
- Payments
- Outstanding balances
- Employee performance
- Lead conversion
- Client acquisition
- Website technology popularity
- Plan popularity
- Template popularity
- Project completion
- Average delivery time
- Developer workload
- Deployment success rate
- Support performance

Employee reports:

- Personal leads
- Converted clients
- Assigned projects
- Sales performance
- Follow-up performance

Support date-range filters and authorized CSV exports.

Use verified transaction records for financial reports.

Clearly distinguish demonstration data from real business data.

---

## 36. WHITE-LABEL BRANDING

Super Admin can configure:

- Agency name
- Agency logo
- Favicon
- Primary color
- Secondary color
- Login branding
- Dashboard branding
- Email branding
- Invoice branding
- Support email
- Support phone
- Footer text
- Portal domain configuration

Apply branding consistently across all four portals.

The deployed client website must use the client's own business branding.

Do not automatically add agency branding to client websites unless explicitly approved.

---

