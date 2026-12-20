# Lab 08 - API Notes

## 1. Resource Model

The feedback resource contains three fields:

- id: Unique integer ID.
- name: Name of the user.
- message: Feedback message.

Example:

```json
{
  "id": 123,
  "name": "Ava",
  "message": "Helpful session"
}
```

## 2. Collection URL

/api/feedback

## 3. Existing Feedback Flow

The feedback form sends data to the saveFeedback server action.

The server action removes extra spaces from the name and message.

If any field is empty, the function stops.

Otherwise, addFeedback() saves the feedback in the JSON file.

The revalidatePath() function refreshes the feedback page.

## 4. Existing Feedback Storage

Feedback is stored in data/feedback.json.

The getFeedback() function reads feedback from the JSON file.

The addFeedback() function creates an ID using Date.now()
and saves the new feedback.

The existing storage will be used for the API so that
previous feedback remains available.

## 5. HTTP Methods

GET:
Used to retrieve feedback records.
Supports offset and cursor pagination.

POST:
Used to create a new feedback record.
Requires an Idempotency-Key header.

## 6. Status Codes

200 - OK: Feedback retrieved successfully.

201 - Created: Feedback created successfully.

400 - Bad Request: Invalid query, JSON or key.

422 - Validation Error: Invalid name or message.

409 - Conflict: Same key used with different data.

## 7. Error Response

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Name is required."
  }
}
```

## 8. Why POST Is Used

POST is used to create a new feedback record because
it changes the stored data.

## 9. Why GET Should Not Change Data

GET is used only to retrieve data.
It should not create, update or delete records.

## 10. Offset Pagination

Example:

/api/feedback?limit=2&offset=0

Limit controls the number of records returned.

Offset controls the number of records skipped.

If a new record is inserted at the beginning,
the next page may contain duplicate or skipped records.

## 11. Cursor Pagination

Example:

/api/feedback?limit=2&after=123

It returns records with IDs greater than the
given cursor ID in ascending order.

The last returned ID is used as the next cursor
when another page exists.

## 12. Pagination Comparison

Offset pagination uses the position of records.

Cursor pagination uses the ID of records.

Offset pagination is simple but new records can
shift the position of existing records.

Cursor pagination is more stable because it uses IDs.

## Task 2: GET API Testing

### Test 1: Default Request
URL: /api/feedback
Status: 200 OK
Result: Returns feedback with default pagination.

### Test 2: Valid Limit and Offset
URL: /api/feedback?limit=1&offset=0
Status: 200 OK
Result: Returns one feedback record if available.

### Test 3: Invalid Limit
URL: /api/feedback?limit=abc
Status: 400 Bad Request
Result: Returns an error message.


## 13. Task 3: Cursor Pagination Testing

### First Page
URL: /api/feedback?limit=1&after=1
Status: 200 OK
Result: Returned one feedback record with nextCursor.

### Next Page
URL: /api/feedback?limit=1&after=1797086090722
Status: 200 OK
Result: Returned the next feedback record in ascending ID order.

### Cursor Comparison
A new feedback item was added between page requests.
Cursor pagination uses the last returned ID instead of record position.
This helps avoid duplicates caused by inserting new records before the current page.

## 14. Task 4: POST API Testing

### Successful Creation
Status: 201 Created
Name: Ayesha
Message: Helpful session
Result: Feedback created successfully.

### Idempotency Replay
Status: 200 OK
Header: Idempotency-Replayed: true
Result: Same item returned without creating another record.

### Different Input with Same Key
Status: 409 Conflict
Result: Same key cannot be used with different feedback data.

### Empty Name
Status: 422
Result: Request rejected because name was empty.

### Missing Idempotency Key
Status: 400 Bad Request
Result: Request rejected because the key was missing.

### Malformed JSON
Status: 400 Bad Request
Result: Request rejected because JSON was invalid.

### Message Longer Than 1000 Characters
Status: 422
Result: Request rejected because message exceeded the character limit.

## 15. Idempotency Storage Limitation

The idempotency keys are stored in a process-local Map.

The Map is temporary and is lost when the server restarts.
It is not shared between multiple application instances.

For a production application, a database or shared Redis store
would be needed. Transactions and unique constraints would help
prevent duplicate records during concurrent requests.

## 16. Checks

Command: PowerShell Invoke-RestMethod requests.

Outcome: Tested GET pagination, POST creation, replay,
conflict, empty name, missing key and malformed JSON.
