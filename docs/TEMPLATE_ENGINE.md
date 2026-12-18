# TEMPLATE_ENGINE
validate(manifest, digest, target) returns violations. materialize(versionId, projectId) copies immutable source into isolated storage. build(workspace, approvedInputs) returns artifact digest and QA report. deploy(digest, target, idempotencyKey) returns release ID. Reject traversal, symlinks, decompression bombs and unapproved dependencies before extraction.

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

