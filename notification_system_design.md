# Stage 1

# Mobile Notification System API Design

## Overview

The mobile notification system is designed to help users receive important real-time updates such as:

- Delivery notifications
- Meeting reminders
- Messages
- App notifications

The system supports viewing, filtering, reading, and managing notifications efficiently.

---

# Base URL

```text
http://localhost:5000
```

---

# Headers

All API requests use JSON.

## Common Headers

```http
Content-Type: application/json
Authorization: Bearer <token>
```

Authentication is assumed to be pre-authorized.

---

# Notification Object Structure

```json
{
  "id": 1,
  "type": "Delivery",
  "message": "Amazon package arriving today",
  "isRead": false
}
```

---

# Supported Notification Types

| Type     |
| -------- |
| Delivery |
| Meeting  |
| Message  |
| App      |

---

# REST API Endpoints

---

# 1. Get All Notifications

## Endpoint

```http
GET /notifications
```

## Query Parameters

| Parameter | Description                      |
| --------- | -------------------------------- |
| page      | Current page number              |
| limit     | Number of notifications per page |
| type      | Filter notifications by type     |

## Example Request

```http
GET /notifications?page=1&limit=10&type=Delivery
```

## Success Response

```json
{
  "notifications": [
    {
      "id": 1,
      "type": "Delivery",
      "message": "Amazon package arriving today",
      "isRead": false
    }
  ]
}
```

---

# 2. Get Notification By ID

## Endpoint

```http
GET /notifications/:id
```

## Example Request

```http
GET /notifications/1
```

## Success Response

```json
{
  "id": 1,
  "type": "Delivery",
  "message": "Amazon package arriving today",
  "isRead": false
}
```

---

# 3. Create Notification

## Endpoint

```http
POST /notifications
```

## Request Body

```json
{
  "type": "Meeting",
  "message": "Google Meet starts at 3 PM"
}
```

## Success Response

```json
{
  "message": "Notification created successfully"
}
```

---

# 4. Mark Notification As Read

## Endpoint

```http
PUT /notifications/:id/read
```

## Example Request

```http
PUT /notifications/1/read
```

## Success Response

```json
{
  "message": "Notification marked as read"
}
```

---

# 5. Delete Notification

## Endpoint

```http
DELETE /notifications/:id
```

## Example Request

```http
DELETE /notifications/1
```

## Success Response

```json
{
  "message": "Notification deleted successfully"
}
```

---

# Error Response Format

## Example Error Response

```json
{
  "error": true,
  "message": "Notification not found"
}
```

---

# Real-Time Notification Mechanism

The system uses WebSockets for real-time notification delivery.

## Workflow

1. User opens the mobile/web application
2. Frontend establishes WebSocket connection with server
3. When a new notification is created:
   - notification is stored
   - notification is instantly pushed to connected users

## Advantages

- Instant updates
- Reduced repeated API calls
- Better user experience
- Lower server load

---

# API Naming Conventions

The APIs follow REST principles.

| Method | Purpose             |
| ------ | ------------------- |
| GET    | Fetch notifications |
| POST   | Create notification |
| PUT    | Update notification |
| DELETE | Remove notification |

Plural naming convention is used:

```text
/notifications
```

for consistency and scalability.

---

# Logging Middleware Usage

Reusable logging middleware is integrated across all backend routes for:

- request tracking
- debugging
- monitoring
- error tracing

## Example Log

```text
INFO: GET /notifications called
```
---

# Stage 2

# Database Design

## Recommended Database

I would use PostgreSQL as the primary database for the notification system.

## Why PostgreSQL?

- Reliable relational database
- Good support for structured notification data
- Supports indexing for faster queries
- Scales well for medium to large applications
- Strong support for filtering and pagination
- Easy integration with Node.js backend

---

# Database Schema

## Notifications Table

| Column Name | Data Type | Description |
|-------------|------------|-------------|
| id | SERIAL PRIMARY KEY | Unique notification ID |
| type | VARCHAR(50) | Notification type |
| message | TEXT | Notification message |
| isRead | BOOLEAN | Read status |
| createdAt | TIMESTAMP | Notification creation time |

---

# Example SQL Schema

```sql
CREATE TABLE notifications (
    id SERIAL PRIMARY KEY,
    type VARCHAR(50) NOT NULL,
    message TEXT NOT NULL,
    isRead BOOLEAN DEFAULT false,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

# Example Notification Record

```json
{
  "id": 1,
  "type": "Delivery",
  "message": "Amazon package arriving today",
  "isRead": false
}
```

---

# Queries Based On APIs

## 1. Get All Notifications

```sql
SELECT * FROM notifications
ORDER BY createdAt DESC;
```

---

## 2. Get Notification By ID

```sql
SELECT * FROM notifications
WHERE id = 1;
```

---

## 3. Create Notification

```sql
INSERT INTO notifications(type, message)
VALUES ('Meeting', 'Google Meet starts at 3 PM');
```

---

## 4. Mark Notification As Read

```sql
UPDATE notifications
SET isRead = true
WHERE id = 1;
```

---

## 5. Delete Notification

```sql
DELETE FROM notifications
WHERE id = 1;
```

---

# Problems As Data Increases

As the number of notifications grows, the following problems may occur:

- Slow query performance
- Increased database load
- High memory usage
- Delayed notification fetching
- Poor user experience

For example:
- millions of notifications
- thousands of active users

can increase database response time.

---

# Solutions To Improve Performance

## 1. Database Indexing

Indexes can be added on:

- id
- type
- createdAt
- isRead

to improve query speed.

Example:

```sql
CREATE INDEX idx_notifications_type
ON notifications(type);
```

---

## 2. Pagination

Instead of loading all notifications at once:

```http
GET /notifications?page=1&limit=10
```

Pagination reduces database load and improves frontend performance.

---

## 3. Caching

Frequently accessed notifications can be cached using Redis.

Benefits:
- Faster response time
- Reduced database queries
- Better scalability

---

## 4. Archiving Old Notifications

Old notifications can be moved to archive tables after a certain time period.

This reduces the size of active tables.

---

# Conclusion

PostgreSQL is a suitable choice for the notification system because it provides:

- reliability
- scalability
- strong query support
- efficient filtering and pagination
- good performance for structured notification data
  ---

# Stage 3

# Query Optimization

## Given Query

```sql
SELECT * FROM notifications
WHERE studentID = 1042 AND isRead = false
ORDER BY createdAt ASC;
```

---

# Is The Query Accurate?

Yes, the query is logically correct.

It fetches all unread notifications of a student and sorts them by creation time in ascending order.

---

# Why Is The Query Slow?

The database currently contains:

- 50,000 students
- 5,000,000 notifications

Without proper indexing, the database performs a full table scan to find matching rows.

This becomes expensive because the database checks millions of records before returning results.

Sorting using:

```sql
ORDER BY createdAt
```

also increases computation cost when many rows are involved.

---

# Problems In The Query

## 1. Missing Indexes

If indexes are not present on:

- studentID
- isRead
- createdAt

the query performance becomes slow.

---

## 2. SELECT *

Using:

```sql
SELECT *
```

fetches all columns even if only a few are needed.

This increases memory usage and response size.

---

# Improved Query

```sql
SELECT id, type, message, createdAt
FROM notifications
WHERE studentID = 1042
AND isRead = false
ORDER BY createdAt DESC;
```

This reduces unnecessary data transfer.

---

# Recommended Index

A composite index improves filtering and sorting performance.

```sql
CREATE INDEX idx_notifications_student_read_created
ON notifications(studentID, isRead, createdAt);
```

---

# Why Composite Index Helps

The index allows the database to:

- quickly find notifications of a student
- filter unread notifications efficiently
- sort results faster

without scanning the entire table.

---

# Likely Computation Cost

## Without Index

Approximate complexity:

```text
O(n)
```

because the database scans all rows.

---

## With Proper Index

Approximate complexity:

```text
O(log n)
```

because indexed search is significantly faster.

---

# Should We Add Indexes On Every Column?

No.

Adding indexes on every column is not effective.

---

# Problems With Too Many Indexes

## 1. Increased Storage Usage

Indexes consume additional memory and storage.

---

## 2. Slower INSERT and UPDATE Operations

Every insert or update must also update indexes.

Too many indexes reduce write performance.

---

## 3. Unnecessary Complexity

Indexes should only be created for:

- frequently searched columns
- filtering columns
- sorting columns

---

# Query To Find Students With Placement Notifications In Last 7 Days

```sql
SELECT DISTINCT studentID
FROM notifications
WHERE notificationType = 'Placement'
AND createdAt >= NOW() - INTERVAL '7 days';
```

---

# Conclusion

The main reasons for slow performance are:

- full table scans
- missing indexes
- sorting large datasets

Performance can be improved using:

- composite indexes
- optimized queries
- selective column fetching
- efficient filtering
---

# Stage 4

# Improving Notification Performance

## Problem

Currently, notifications are fetched from the database every time the user opens or refreshes the page.

This causes:

- high database load
- slow response times
- increased server usage
- poor user experience

As the number of users increases, the database becomes overwhelmed because repeated requests continuously hit the database.

---

# Proposed Solutions

## 1. Caching Using Redis

Frequently accessed notifications can be temporarily stored in Redis cache.

Instead of querying the database every time:

```text
Frontend → Redis Cache → Database (only if cache miss)
```

---

# Advantages

- faster response time
- reduced database load
- improved scalability
- better user experience

---

# Tradeoffs

- additional infrastructure required
- cache invalidation complexity
- increased memory usage

---

# Example Flow

## First Request

```text
User → Database → Cache Result
```

## Next Requests

```text
User → Redis Cache
```

without querying the database again.

---

# 2. Pagination

Instead of loading all notifications at once:

```http
GET /notifications?page=1&limit=10
```

only a limited number of notifications are fetched.

---

# Advantages

- reduced response size
- faster loading
- lower memory usage
- reduced database stress

---

# Tradeoffs

- additional frontend logic required
- users must navigate between pages

---

# 3. Real-Time Notifications Using WebSockets

Instead of repeatedly polling the server:

```text
GET /notifications
GET /notifications
GET /notifications
```

the server pushes notifications instantly using WebSockets.

---

# Advantages

- real-time updates
- fewer unnecessary requests
- improved responsiveness
- lower API traffic

---

# Tradeoffs

- more complex backend implementation
- maintaining socket connections requires memory

---

# 4. Lazy Loading

Notifications are loaded only when required.

Example:

- load first 10 notifications initially
- load more when user scrolls

---

# Advantages

- faster initial page load
- reduced API requests
- better frontend performance

---

# Tradeoffs

- slightly more frontend complexity

---

# 5. Database Indexing

Indexes on frequently searched columns improve query performance.

Recommended indexed columns:

- studentID
- createdAt
- isRead
- type

---

# Advantages

- faster searching
- reduced query execution time

---

# Tradeoffs

- increased storage usage
- slower insert/update operations

---

# Best Combined Approach

The best solution is a combination of:

- Redis caching
- pagination
- WebSockets
- indexing

This provides:

- fast notification delivery
- reduced database load
- improved scalability
- better user experience

---

# Conclusion

Fetching notifications directly from the database on every page load is inefficient at scale.

Performance can be significantly improved using:

- caching
- pagination
- real-time communication
- optimized database queries

These strategies help the system remain responsive even with large numbers of users and notifications.
---

# Stage 5

# Reliable Notification Delivery System

## Given Pseudocode

```text
function notify_all(student_ids, message):

    for student_id in student_ids:

        send_email(student_id, message)

        save_to_db(student_id, message)

        push_to_app(student_id, message)
```

---

# Problems In The Current Implementation

The current implementation has several issues.

---

# 1. Sequential Processing Is Slow

Notifications are processed one student at a time.

For 50,000 students:

- email sending becomes very slow
- database operations become delayed
- users receive notifications late

---

# 2. Failure Handling Problem

Logs show that:

```text
send_email failed for 200 students
```

If the process crashes midway:

- some students receive notifications
- some students do not
- system becomes inconsistent

There is no retry mechanism.

---

# 3. Blocking Operations

The system waits for:

```text
send_email()
```

to complete before moving to the next step.

External email APIs are slow and unreliable.

This blocks the entire process.

---

# 4. No Retry Mechanism

Temporary email failures are not retried.

This may cause permanent notification loss.

---

# 5. Poor Scalability

As the number of users grows:

- server load increases
- processing time increases
- user experience becomes poor

---

# Improved Design

The notification system should use:

- message queues
- asynchronous workers
- retry mechanisms

---

# Proposed Architecture

```text
HR Action
    ↓
Notification Service
    ↓
Message Queue
    ↓
Worker Processes
    ↓
Email Service + Database + Real-Time Push
```

---

# Why Message Queues?

Queues help process tasks independently.

Examples:

- RabbitMQ
- Kafka
- BullMQ

---

# Advantages

- faster processing
- better scalability
- retry support
- failure isolation
- non-blocking execution

---

# Revised Pseudocode

```text
function notify_all(student_ids, message):

    for student_id in student_ids:

        add_to_queue(student_id, message)



worker_process():

    while queue is not empty:

        task = get_next_task()

        try:

            save_to_db(task.student_id, task.message)

            send_email(task.student_id, task.message)

            push_to_app(task.student_id, task.message)

        catch error:

            retry_task(task)
```

---

# Why This Design Is Better

## 1. Faster Processing

The queue allows multiple workers to process notifications simultaneously.

---

# 2. Reliable Delivery

Failed tasks can be retried automatically.

This prevents notification loss.

---

# 3. Better User Experience

Users receive notifications faster because processing is asynchronous.

---

# 4. Fault Isolation

If email service fails:

- database can still work
- app notifications can still work

The entire system does not stop.

---

# Should Database Save And Email Sending Happen Together?

No.

They should not be tightly coupled.

---

# Reason

Database storage is critical because notifications must always be saved.

Email delivery is an external operation that may fail temporarily.

If both operations are tightly linked:

- email failure may prevent database storage
- notifications may be lost

---

# Better Approach

## Step 1

Save notification to database first.

---

# Step 2

Process email sending asynchronously using workers.

---

# Advantages

- notifications are safely stored
- retries become easier
- external service failures do not affect database consistency

---

# Logging Strategy

Logging middleware should track:

- queue processing
- email failures
- retry attempts
- successful deliveries
- worker errors

Example logs:

```text
INFO: Notification queued for student 1042

WARN: Email API timeout for student 2088

INFO: Retry attempt started for student 2088
```

---

# Conclusion

The original implementation is slow and unreliable because it processes notifications sequentially without retries.

Using asynchronous queues and worker-based processing improves:

- scalability
- reliability
- fault tolerance
- performance
- user experience
