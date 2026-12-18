# TESTING_STRATEGY
Unit test catalog predicates and money arithmetic. Exercise transitions and stale versions against disposable MySQL. Replay webhook fixtures twice and assert one ledger entry. Playwright per role at 390, 768 and 1440 widths. Block release on authorization bypass or failed rollback.

## 43. ACCEPTANCE TESTS

The completed system must pass the following scenarios.

### Scenario A — WordPress website

1. Employee creates a restaurant client.
2. Client selects Restaurant category.
3. Client selects WordPress technology.
4. Client selects Plan 2.0.
5. System displays only compatible WordPress restaurant templates.
6. No Elementor-dependent templates are displayed.
7. Quotation is generated.
8. Client accepts quotation.
9. Advance payment is verified.
10. Client finalizes template.
11. Client submits requirements.
12. Employee reviews requirements.
13. Super Admin approves project.
14. Developer creates a custom WordPress theme.
15. Developer configures ACF or SCF fields.
16. Developer implements dynamic content.
17. Developer completes SEO, AEO, GEO, and CTA tasks.
18. Client receives preview.
19. Client approves final website.
20. Remaining payment is verified.
21. Website is deployed to compatible WordPress hosting.
22. Client receives restricted content editing access.
23. Client edits an authorized field.
24. Website displays the updated content.

### Scenario B — HTML website

Verify category selection, HTML template filtering, quotation, payment, development, preview, approval, static deployment, and secure content publishing.

### Scenario C — React website

Verify React template filtering, approved functionality, build process, preview, deployment compatibility, routing, and SEO implementation.

### Scenario D — Next.js website

Verify Next.js template filtering, metadata, rendering strategy, build process, hosting compatibility, preview, deployment, and content publishing.

### Negative scenarios

Test:

- Client accesses another client's project.
- Employee accesses an unassigned client.
- Developer accesses protected financial records.
- Client removes mandatory SEO services.
- Client bypasses advance payment.
- Client selects incompatible technology and template.
- Client selects unsupported hosting.
- WordPress template requires Elementor.
- WordPress project activates conflicting field providers.
- Required premium field type is unavailable.
- Duplicate payment webhook arrives.
- Payment verification fails.
- Client changes technology after quotation acceptance.
- Client exceeds approved scope.
- Website changes after final approval.
- Deployment starts before full payment.
- Hosting connection fails.
- Deployment fails.
- Unauthorized user accesses hosting secrets.
- Malicious template archive is uploaded.

All negative scenarios must be handled securely.

---
