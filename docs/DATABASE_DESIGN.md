# DATABASE_DESIGN
Use bigint PKs, unique public UUID, tenant-scoped unique slugs and composite foreign keys. UTC timestamps, optimistic revision, archived_at. Store money as integer minor units with ISO currency. Unique provider/event and payment/order references. Index tenant,status,created_at and assignment keys. Restrict deletes on historical records.
~~~mermaid
erDiagram
 users ||--o{ user_roles : has
 roles ||--o{ user_roles : grants
 employees ||--o{ leads : owns
 clients ||--o{ quotations : receives
 quotations ||--|{ quotation_versions : snapshots
 quotation_versions ||--|{ quotation_items : prices
 quotation_versions ||--o{ payments : funds
 quotation_versions ||--o| projects : authorizes
 website_technologies ||--o{ templates : targets
 templates ||--|{ template_versions : publishes
 template_versions ||--o{ projects : pins
 website_categories ||--o{ category_technology_mappings : allows
 website_technologies ||--o{ category_technology_mappings : supports
 projects ||--o{ project_assignments : delegates
 developers ||--o{ project_assignments : receives
 projects ||--o{ deployments : releases
~~~

## 37. DATABASE ARCHITECTURE

Use MySQL and Prisma ORM.

Create normalized database models.

### Identity and access

- users
- roles
- permissions
- role_permissions
- user_roles
- sessions
- employees
- developers
- clients
- client_businesses

### Sales

- leads
- lead_activities
- follow_ups
- quotations
- quotation_versions
- quotation_items

### Technology and website catalog

- website_technologies
- technology_versions
- technology_capabilities
- website_categories
- category_technology_mappings
- website_plans
- plan_features
- plan_technology_mappings
- pricing_rules
- templates
- template_versions
- template_categories
- template_plan_mappings
- template_dependencies
- template_field_definitions

### Project management

- projects
- project_assignments
- project_pages
- project_tasks
- project_assets
- project_comments
- requirement_schemas
- requirement_fields
- project_requirements
- requirement_versions
- requirement_answers
- approvals
- project_status_history

### Technology-specific configuration

- project_technology_configs
- wordpress_project_configs
- wordpress_field_provider_configs
- wordpress_plugin_requirements
- html_project_configs
- react_project_configs
- nextjs_project_configs

### Financial management

- payments
- payment_transactions
- payment_webhook_events
- invoices
- refunds

### Website management

- websites
- website_content
- website_sections
- website_versions
- website_previews
- website_edit_permissions
- website_content_versions
- change_requests
- seo_settings
- page_seo
- aeo_settings
- geo_settings
- cta_settings

### Deployment

- hosting_providers
- hosting_connections
- hosting_capabilities
- domains
- secret_references
- deployments
- deployment_logs
- website_backups

### Administration

- notifications
- notification_preferences
- support_tickets
- support_messages
- branding_settings
- system_settings
- activity_logs
- audit_logs

Use:

- Foreign keys
- Unique constraints
- Appropriate indexes
- Transaction-safe updates
- Created timestamps
- Updated timestamps
- Archive policies
- Soft deletion where appropriate

One client can have multiple projects.

One client can have multiple websites.

Each project must have one approved website technology.

Each template version must reference its technology.

Each project must reference the exact accepted quotation, approved requirements, and selected template version where applicable.

Use flexible JSON configuration only when appropriate.

Do not create unnecessary tables without evaluating the actual relationships and access patterns.

Create an ERD before implementing migrations.

---

