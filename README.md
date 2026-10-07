# 🚀 Project Development Roadmap

This project will be built as a **LeetCode-like Coding Practice Platform**.

We will not build the entire project at once.  
We will divide the project into small **Targets** and move forward only after completing each Target.

---

# 🎯 TARGET 0 — Research & Scope

First, we should not start coding.

The goal of this stage is:

> **Clearly understand what we are building, why we are building it, and what we will not build initially.**

## Final Output

By the end of Target 0, we should have:

1. Final Product Scope
2. Pages
3. Features
4. Data Requirements
5. MVP Boundaries
6. User Flow
7. Basic Architecture

### Basic Product Flow

```text
User
 ↓
Problems
 ↓
Search / Filters
 ↓
Problem Details
 ↓
Solve / Track Progress
 ↓
Profile
 ↓
Stats / Streak / Activity
```

### Initial MVP

In the first version:

- Problems Page
- Search
- Topic Filter
- Difficulty Filter
- Status Filter
- Problem Details
- User Authentication
- Solved / Unsolved Status
- Profile
- Solved Problems
- Basic Statistics
- Topic Analysis
- Activity
- Streak

### We Will Not Build These Yet

- Contests
- Global Leaderboard
- Rating System
- Discussion
- Friends / Follow
- AI Assistant
- AI Hints
- Company-wise Preparation
- Recommendation System
- Advanced Notifications

First, we need to properly build the **core product**.

---

# 🎯 TARGET 1 — Project Foundation

Now actual coding will begin.

## Goal

Properly connect Frontend + Backend + Database.

## Architecture

```text
React
 ↓
Express API
 ↓
MongoDB
```

## Project Structure

```text
project/
│
├── frontend/
│
└── backend/
```

## Backend

Use:

- Node.js
- Express
- MongoDB
- Mongoose
- dotenv
- cors

## Frontend

Use:

- React
- Vite
- Tailwind CSS
- Axios
- React Router

## First Test

From the frontend:

```text
GET /api/health
```

Backend response:

```json
{
  "status": "ok"
}
```

After this, we need to test the MongoDB connection.

## When Will Target Be Complete?

When:

```text
React
 ↓
Express
 ↓
MongoDB
```

all three are successfully communicating with each other.

### Important Suggestion

At this stage, **do not build Authentication**.

First, understand the architecture connection.

---

# 🎯 TARGET 2 — Problem Data System

Now the most important data of the project will be added:

> **Problems**

Create a `Problem` model in MongoDB.

## Basic Problem Model

```text
Problem
├── number
├── title
├── description
├── difficulty
├── topics[]
├── examples[]
├── constraints
└── createdAt
```

Example:

```json
{
  "number": 1,
  "title": "Two Sum",
  "difficulty": "Easy",
  "topics": ["Array", "Hash Table"]
}
```

## Initial Data

Initially:

```text
20–30 Problems
```

First, manually insert the data using a JSON seed file.

```text
problems.json
      ↓
seed script
      ↓
MongoDB
```

### Suggestion

Do not build an Admin Panel yet.

Keep a simple and controlled **seed system** first.

---

# 🎯 TARGET 3 — Problems Page

Now the first real frontend page will be built.

```text
/problems
```

## UI

```text
Problems

Search

Topic     Difficulty     Status

#1 Two Sum                    Easy
#2 Add Two Numbers            Medium
#3 Longest Substring          Medium
...
```

## Backend

```text
GET /api/problems
```

## Data Flow

```text
MongoDB
   ↓
API
   ↓
React
   ↓
React State
   ↓
Problems List
```

## Target

There are 30 problems in the database:

```text
MongoDB
   ↓
API
   ↓
Frontend
```

The same 30 problems should be displayed on the frontend.

### Suggestion

Do not try to make a beautiful UI first.

First:

> **Data correctly fetch → display**

Then polish the UI.

---

# 🎯 TARGET 4 — Search + Filters

Now the Problems Page will become intelligent.

## Search

First:

```text
Search: 42
     ↓
Problem #42
```

In the future:

```text
Search: two
     ↓
Two Sum
```

## Filters

```text
Topic
Difficulty
Status
```

Example:

```text
Topic = Array
Difficulty = Medium
Status = Unsolved
```

Result:

```text
Array + Medium + Unsolved
```

## Filtering Approach

### Option A — Frontend Filtering

```text
GET /problems
      ↓
All Problems
      ↓
Frontend Filtering
```

For a small dataset, this is easier.

### Option B — Backend Filtering

```text
GET /problems?topic=Array&difficulty=Medium
```

```text
Request
   ↓
Express
   ↓
MongoDB Query
   ↓
Filtered Problems
   ↓
Frontend
```

### Recommendation

First, you can understand the concept using frontend filtering.

After that, implement backend filtering.

Eventually, backend filtering will be better because in the future there may be thousands of problems.

---

# 🎯 TARGET 5 — Authentication

Now the system will introduce the **User** concept.

## Features

```text
Register
Login
Logout
```

## User Model

```text
User
├── username
├── email
├── passwordHash
└── createdAt
```

## APIs

```text
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
GET  /api/auth/me
```

## Register Flow

```text
Register
   ↓
Validate
   ↓
Hash Password
   ↓
MongoDB
```

## Login Flow

```text
Email + Password
       ↓
Compare Hash
       ↓
Authentication
       ↓
Logged-in User
```

### Important Questions

While implementing Authentication, you need to understand:

- Why password hashing?
- Why Session/JWT?
- What is Authentication?
- What is Authorization?
- What is the difference between both?

Do not just copy the code.

---

# 🎯 TARGET 6 — User Problem Status

Now the actual progress system of the platform begins.

For every user:

```text
Problem #1 → Solved
Problem #2 → Unsolved
Problem #3 → Solved
```

## Important Database Question

Should we store status inside the `Problem` document?

**No.**

Because:

```text
Vishnu → #1 Solved
Rahul  → #1 Unsolved
```

Status is user-specific.

Therefore, we need a separate collection/model.

## Concept

```text
User
 +
Problem
 ↓
UserProblemProgress
```

## Basic Data

```text
userId
problemId
status
solvedAt
```

In the future:

```text
attempts
lastAttempt
```

and other information can also be added.

---

# 🎯 TARGET 7 — Profile Page

Now build:

```text
/profile
```

## Basic Profile

```text
Vishnu

Solved: 25

Easy: 15
Medium: 8
Hard: 2
```

## Solved Problems

```text
Solved Problems

#1 Two Sum
#3 ...
#7 ...
```

## Possible APIs

```text
GET /api/users/me
GET /api/users/me/problems
GET /api/users/me/stats
```

But initially, do not create 3 APIs unnecessarily.

We can start with a simple endpoint:

```text
GET /api/profile
```

Response:

```json
{
  "user": {},
  "stats": {},
  "solvedProblems": []
}
```

As the system grows, we can separate the APIs.

---

# 🎯 TARGET 8 — Analytics + Streak

Now the Profile will become more useful.

## Stats

```text
Total Solved
Easy
Medium
Hard
```

## Topic Analysis

```text
Array: 10
Tree: 5
Graph: 3
DP: 2
```

## Activity

```text
Date       Solved

Oct 1         2
Oct 2         0
Oct 3         1
Oct 4         3
```

Then:

```text
Activity
   ↓
Streak Calculation
```

## Streak Example

```text
Oct 1 → Solved
Oct 2 → Solved
Oct 3 → Solved
```

```text
Current Streak = 3
```

### Important Suggestion

Do not keep streak calculation in the frontend.

Get activity data from the backend/database and perform the calculation in the backend/service layer.

The frontend's job will be:

```text
API Response
     ↓
Chart
```

to render it.

---

# 🎯 TARGET 9 — Problem Detail

Now the user will click on a problem.

```text
/problems/1
```

## Page

```text
Two Sum

Description

Examples

Constraints

[Start Solving]
```

There will be no code execution yet.

Only display the problem properly.

## Target Flow

```text
Problems List
      ↓
Click Problem
      ↓
Problem Detail
```

---

# 🚀 V1 COMPLETE

By Target 9, your platform will become a complete usable **V1 Product**.

```text
                ┌───────────────┐
                │    Problems   │
                └───────┬───────┘
                        │
                Search / Filters
                        │
                        ↓
                Problem Details
                        │
                        │
User ─────────────→ Profile
                        │
                        ↓
                Solved Problems
                        │
                        ↓
                Stats / Streak
                        │
                        ↓
                     Chart
```

At this point, the core product will be working.

---

# 🎯 TARGET 10 — Code Editor

Now actual coding functionality will begin.

Problem Page:

```text
┌────────────────────┬────────────────────┐
│ Problem            │ Code Editor        │
│                    │                    │
│ Two Sum            │ C++                │
│                    │                    │
│ Description        │ class Solution {}  │
│                    │                    │
│ Examples           │                    │
│                    │ [Run] [Submit]     │
└────────────────────┴────────────────────┘
```

## Use

**Monaco Editor**

First, only build the editor.

Code execution will not be implemented yet.

---

# 🎯 TARGET 11 — Code Execution

Now your previous CodeBox learning will be useful.

## Architecture

```text
React
 ↓
POST /run
 ↓
Backend
 ↓
Code Execution Service
 ↓
Output
 ↓
React
```

But first, use a simple version:

```text
Python
```

Then:

```text
C++
JavaScript
```

can be added.

### Important

Do not directly execute arbitrary user code on your Node server.

This is where concepts like:

- Sandboxing
- CodeBox
- Judge0
- Resource Limits
- Process Isolation

become important.

---

# 🎯 TARGET 12 — Submission + Judge

Now:

```text
Run
```

and:

```text
Submit
```

will be different.

## Submission Architecture

```text
Submit
   ↓
Submission DB
   ↓
Redis
   ↓
Worker
   ↓
Sandbox
   ↓
Test Cases
   ↓
Judge
   ↓
Result
```

## Possible Statuses

```text
Queued
Processing
Accepted
Wrong Answer
TLE
Runtime Error
Compilation Error
```

At this stage, your platform will genuinely start becoming a **coding judge**.

## Backend Audit Snapshot — 4 October 2026

This snapshot is based on a review of the backend source code. It should not be considered proof of successful runtime testing or production readiness.

### What Currently Exists

- Authentication, problem, and submission routes are mounted in the Express API.
- Mongoose models for `User`, `Problem`, and `Submission` exist for MongoDB.
- Login stores the JWT in an HTTP-only cookie; protected routes verify the token and load the user.
- Problem create/update/delete routes have authentication and admin-role checks.
- The submission endpoint currently accepts only C++, saves the submission first as `Pending`, and saves the result after judging is completed before returning the response.
- The judge creates a C++ wrapper for each test case, compiles the C++17 program using `g++`, and compares the output with the expected output.
- The code has result paths for Accepted, Wrong Answer, Compilation Error, Runtime Error, and Time Limit Exceeded.
- The runner stores the source and executable in a temporary directory and attempts cleanup.

### Current Real Limitations

- Judging happens synchronously inside the request; Redis/BullMQ queues and the worker flow are not connected.
- The complete program is compiled separately for every test case.
- Native C++ runs on the server host without sandboxing. Timeout alone does not make this safe; memory, process, filesystem, network, and output-size limits are also required.
- The public problem-detail API may return the complete problem document, which can include hidden test cases and expected outputs.
- The password-reset endpoint may return the raw reset token in the response; in production, the token should be delivered through a secure delivery channel instead of the API response.
- The problem create/update controller does not fully manage the required function-signature fields (`functionName`, `parameters`, `returnType`).
- The submission controller reads problem fields before checking whether the problem exists; this can cause an invalid problem ID to return a 500 instead of the expected 404.
- `memoryUsed`, user submission statistics, and solved-problem fields are not updated in the judge flow.
- Rate limiting, validation, and central error-middleware files are empty; there is also no test script in the package configuration.

### Next Backend Milestones

1. **C++ sandbox and resource limits:** Keep execution inside an isolated runner; limit CPU, memory, processes, filesystem, network, and output.
2. **Hidden test protection:** Remove hidden test cases and expected outputs from the public problem response.
3. **Password reset security:** Do not return the raw token in the response; add secure delivery and rate limiting.
4. **Problem/submission validation:** Manage judge metadata through the admin API, correctly handle invalid IDs, and reject empty test sets.
5. **Automated judge tests and worker design:** Add regression tests for the real submission flow; if asynchronous judging is required, connect Redis/BullMQ end-to-end.

> **Done means:** Having feature code is not enough. Integrate it from route to database/judge, verify it with tests, and separately prove production safety for untrusted code.

---

# 🎯 TARGET 13 — Production

Finally, we will work on production concerns.

## Security

- Sandbox
- Resource Limits
- Process Isolation
- Network Restrictions

## Performance

- Rate Limiting
- Redis
- Worker Scaling

## Reliability

- Error Handling
- Logging
- Monitoring

## Deployment

- Backend Deployment
- Frontend Deployment
- Database
- Execution Infrastructure

Final goal:

```text
Production-ready Coding Platform
```

---

# 🧭 Recommended Development Order

| Target | Work                      | Priority |
| ------ | ------------------------- | -------- |
| 0      | Research + Scope          | 🔴        |
| 1      | React + Express + MongoDB | 🔴        |
| 2      | Problem Model + Seed Data | 🔴        |
| 3      | Problems Page             | 🔴        |
| 4      | Search + Filters          | 🔴        |
| 5      | Authentication            | 🔴        |
| 6      | User Problem Status       | 🔴        |
| 7      | Profile                   | 🔴        |
| 8      | Analytics + Streak        | 🔴        |
| 9      | Problem Details           | 🟠        |
| 10     | Monaco Editor             | 🟠        |
| 11     | Code Execution            | 🟠        |
| 12     | Judge + Submission        | 🟠        |
| 13     | Security + Deployment     | 🟢        |

---

# ⭐ Important Development Rules

## 1. Do Not Build the Entire Project at Once

### ❌ Wrong

```text
React
+
Auth
+
Redis
+
Docker
+
Judge
+
AI
```

### ✅ Correct

```text
Target 1
   ↓
Complete
   ↓
Target 2
   ↓
Complete
   ↓
Target 3
   ↓
Complete
```

---

## 2. Keep a Definition of Done for Every Target

Example:

### Target 3 — Problems Page

Until:

```text
MongoDB
   ↓
API
   ↓
React
   ↓
Problems List
```

works properly,

**Target 3 is not considered complete.**

---

## 3. Explain Yourself After Every Target

Example:

> What happens when a `/api/problems` request arrives?

You should be able to explain:

```text
Request
   ↓
Express Route
   ↓
Controller
   ↓
MongoDB Query
   ↓
Response
   ↓
React
```

This process will strengthen your:

- Backend understanding
- System Design thinking
- Debugging ability
- Architecture understanding

---

## 4. Do Not Build Microservices Yet

First version:

```text
React
  +
Node / Express
  +
MongoDB
```

That's it.

Later, when needed:

```text
Redis
  +
Worker
  +
Code Execution Service
```

can be added.

---

## 5. Do Not Add 1000 Problems Yet

Start with:

```text
20–30 Problems
```

Then:

```text
100+
```

Then increase the dataset according to the requirements.

First:

> **Build the system correctly, not the data quantity.**

---

## 6. Create a Git Commit After Every Target

Examples:

```bash
feat: setup project architecture
```

```bash
feat: add problem model
```

```bash
feat: create problems API
```

```bash
feat: build problems page
```

```bash
feat: add problem filters
```

```bash
feat: add authentication
```

This will also make the development history of your GitHub repository professional and understandable.

---

# 🔥 How We Will Work

You have decided:

> **"I want to work by breaking the project into targets one by one."**

Therefore, we will follow exactly this approach.

We will not jump ahead without a need.

## Current Sequence

```text
TARGET 0
   ↓
Research + Scope
   ↓
Complete
   ↓
TARGET 1
   ↓
Project Foundation
   ↓
Complete
   ↓
TARGET 2
   ↓
Problem Data
   ↓
Complete
   ↓
TARGET 3
   ↓
Problems Page
   ↓
...
```

For every Target, we will work in this format:

```text
1. Goal
2. Concepts
3. Folder Structure
4. Dependencies
5. Implementation
6. Testing
7. Common Errors
8. Data Flow
9. Definition of Done
10. Git Commit
```

---

# 🎯 Final Vision

The final architecture of the entire project will evolve gradually.

### Starting Architecture

```text
React
 ↓
Express
 ↓
MongoDB
```

### Later Architecture

```text
                React
                  ↓
             Express API
                  ↓
        ┌─────────┴─────────┐
        ↓                   ↓
     MongoDB              Redis
                            ↓
                         Worker
                            ↓
                         Sandbox
                            ↓
                      Code Execution
                            ↓
                           Judge
                            ↓
                          Result
```

But we will **start with the starting architecture itself**.

> **Build → Understand → Test → Complete → Move to Next Target**

This will be the development principle of this project.