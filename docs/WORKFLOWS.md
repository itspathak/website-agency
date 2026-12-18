# WORKFLOWS
Payment order created → pending → verified paid or failed → partial/full refund. Only signed deduplicated events with matching amount and currency settle. Project gates enforce accepted snapshot → verified advance → approved requirements → assigned → development → QA → preview → revisions or client approval → balance cleared → launch. Deployment queued → compatibility check → backup → staging → approved production → health checks → live. Failure restores last healthy release and records incident.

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
