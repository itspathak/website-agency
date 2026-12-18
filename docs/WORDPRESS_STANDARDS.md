# WORDPRESS_STANDARDS
Release gate applies to every plan. Inspect dependency manifest and source in isolation before approving a version.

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

