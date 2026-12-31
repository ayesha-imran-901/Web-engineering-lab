# Security Notes

## 1. What is IDOR?
IDOR (Insecure Direct Object Reference) occurs when a user can access another user's data by changing an ID in the URL.

## 2. How was IDOR fixed?
We added a condition to check both booking ID and logged-in user's ID using Drizzle ORM.

## 3. What is RBAC?
RBAC (Role-Based Access Control) gives permissions to users according to their roles, such as student and instructor.

## 4. Why is textContent safer than innerHTML?
innerHTML interprets assigned content as HTML, which can create XSS risks. textContent treats the content as plain text.

# Security Notes

### (a) Why did a single quote break the unsafe search but not the safe one?

In the unsafe query, the quote changed the SQL string structure and caused a syntax error. In the safe query, the input was treated as a parameter rather than SQL code.

### (b) Why is removing quotes a poor fix?

Attackers can use other characters and techniques to bypass input filtering. Parameterised queries are a much safer solution.

### (c) What can the server reach that the attacker's browser cannot?

The server may access localhost, private network services and internal resources that are not directly accessible from the attacker's browser.

### (d) Why redirect: "manual" and an exact hostname match?

Manual redirects prevent an allowed website from redirecting the server to an internal address. Exact hostname matching prevents fake domains such as example.com.evil.test from being accepted.