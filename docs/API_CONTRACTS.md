# API_CONTRACTS
Version /api/v1. GET collection accepts cursor, limit, status and returns items,nextCursor. POST creates (201). PATCH /{id} requires If-Match. POST /quotations/{id}/accept takes versionId and confirmation, locks snapshot and checks expiry. POST /projects/{id}/deployments requires approved artifactId,targetId and Idempotency-Key (202). Error body code,message,fields,requestId. 401 unauthenticated, 403 denied, 409 conflict, 422 validation.

## 38. API ARCHITECTURE

Create versioned REST APIs:

    /api/v1/

API groups:

- /auth
- /users
- /employees
- /developers
- /clients
- /leads
- /technologies
- /categories
- /plans
- /pricing
- /templates
- /quotations
- /payments
- /requirements
- /approvals
- /projects
- /tasks
- /websites
- /previews
- /change-requests
- /seo
- /aeo
- /geo
- /cta
- /domains
- /hosting
- /deployments
- /maintenance
- /notifications
- /support
- /reports
- /settings

Implement:

- Authentication
- Authorization
- Resource ownership checks
- Request validation
- Pagination
- Search
- Filtering
- Sorting
- Centralized error handling
- Rate limiting
- Consistent response structure
- OpenAPI documentation

Never expose internal stack traces in production.

---

## 39. SECURITY REQUIREMENTS

Implement:

- Argon2id or bcrypt password hashing
- Secure authentication
- Secure account invitations
- Password reset
- HTTP-only cookies
- Secure cookie configuration
- Refresh token rotation
- CSRF protection where applicable
- Rate limiting
- Login attempt protection
- Role-based access control
- Resource-level authorization
- Server-side validation
- SQL injection prevention
- XSS prevention
- Secure file uploads
- File size limits
- Malware scanning where appropriate
- Safe archive extraction
- Payment signature verification
- Webhook idempotency
- Secret encryption
- Audit logs
- Environment variable validation
- Secure HTTP headers
- Restricted CORS
- Dependency security checks
- Isolated template execution
- Isolated build environments

Never:

- Hardcode credentials
- Commit API keys
- Expose database passwords
- Store raw payment card details
- Trust frontend permissions
- Allow cross-client access
- Execute arbitrary uploaded code in the main application
- Expose hosting credentials
- Disable security checks to bypass errors

Create automated authorization tests.

---

