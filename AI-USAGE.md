
# AI Usage

## Lab Tasks

- Used ChatGPT to understand the lab instructions and generate initial code examples.
- Used AI assistance to create React components and rendering notes.
- Reviewed the code and tested the application.
- Learned how React useState manages booking information.
- Rejected storing the booking count separately because it can be calculated using booked.length.
## Lab 07 – Next.js Server Components, Routing and Server Actions

- Used ChatGPT for guidance in setting up the Next.js project.
- Used AI assistance to understand Server Components, Client Components, routing, and Server Actions.
- Implemented Office Hours and Feedback pages.
- Tested the production build using npm run build and npm start.

## Lab 08 - Task 1

### AI Assistance
AI helped generate API-NOTES.md and explain
the feedback resource and pagination methods.

### Reviewed
The existing feedback files, HTTP methods,
status codes and pagination concepts.

### Rejected
None.


## Lab 08 - Tasks 2 to 6

### AI Assistance
- Used ChatGPT to create the GET and POST API Route Handlers.
- Used AI assistance for offset pagination and cursor pagination.
- Used AI assistance to implement input validation and idempotency.
- Used AI assistance to prepare API testing commands and documentation.

### Reviewed
- Reviewed the GET and POST handler code.
- Tested feedback creation and pagination.
- Tested idempotency replay and conflict responses.
- Tested invalid input, missing key and malformed JSON.
- Reviewed the existing feedback storage to keep Lab 7 data readable.

### Rejected
None.

## Lab 09 – Database and Performance Optimization

- Used ChatGPT for guidance on Drizzle ORM and PGlite setup.
- Used AI assistance to understand database transactions.
- Learned how indexing improves query performance.
- Used ChatGPT to understand and resolve the N+1 query problem.
- Tested the application and verified the results.

## Final Project – Study Group Finder

### AI Assistance
- Used ChatGPT for guidance in developing the Study Group Finder application.
- Used AI assistance to create the study groups database schema using Drizzle ORM and PGlite.
- Used AI assistance to generate database migrations and seed scripts.
- Used AI assistance to implement the study group listing and dynamic detail pages.
- Used AI assistance to implement the Add Study Group form and Server Action.
- Used AI assistance to implement server-side form validation and error messages.

### Reviewed and Tested
- Reviewed the database schema and constraints.
- Verified that at least five study groups were inserted.
- Tested the study group listing and detail pages.
- Tested adding a new study group.
- Tested invalid form submissions.
- Successfully tested the production build using npm run build.

### Rejected
- No major AI-generated implementation was rejected.

## Lab 11 – Web Security: IDOR, RBAC, XSS and Trusted Types

### AI Assistance
- Used ChatGPT to understand IDOR vulnerabilities and their prevention.
- Used AI assistance to implement user roles and role-based access control.
- Used AI assistance to implement booking ownership checks.
- Used AI assistance to understand stored XSS and safe rendering.
- Used AI assistance to configure a Trusted Types report-only Content Security Policy.
- Used AI assistance to create the LivePreview component.

### Reviewed and Tested
- Tested booking access using different booking IDs.
- Reviewed booking ownership verification using the logged-in user's ID.
- Reviewed instructor role checks.
- Tested feedback rendering.
- Observed Trusted Types warnings in the browser console.
- Replaced innerHTML with textContent to treat content as plain text.
- Created SECURITY-NOTES.md documenting security concepts.

### Rejected
- No major AI-generated implementation was rejected.

## Lab 12 – SQL Injection and SSRF

### AI Assistance
- Used ChatGPT to understand SQL injection and parameterised queries.
- Used AI assistance to implement room searching using Drizzle ORM and ilike().
- Used AI assistance to understand Server-Side Request Forgery (SSRF).
- Used AI assistance to implement an HTTPS-only URL allowlist.
- Used AI assistance to configure exact hostname validation, manual redirects and request timeouts.

### Reviewed and Tested
- Tested normal room searches.
- Tested single quotes and SQL injection-style input.
- Verified that parameterised queries treat user input as data.
- Tested the link preview API with allowed and disallowed URLs.
- Verified HTTPS restrictions and exact hostname matching.
- Created SECURITY-NOTES.md explaining SQL injection and SSRF prevention.

### Rejected
- Unsafe SQL query construction and unrestricted URL fetching were not retained in the final implementation.