# Security Notes

## 1. What is IDOR?
IDOR (Insecure Direct Object Reference) occurs when a user can access another user's data by changing an ID in the URL.

## 2. How was IDOR fixed?
We added a condition to check both booking ID and logged-in user's ID using Drizzle ORM.

## 3. What is RBAC?
RBAC (Role-Based Access Control) gives permissions to users according to their roles, such as student and instructor.

## 4. Why is textContent safer than innerHTML?
innerHTML interprets assigned content as HTML, which can create XSS risks. textContent treats the content as plain text.
