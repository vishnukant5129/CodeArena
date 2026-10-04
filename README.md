# 🚀 Project Development Roadmap

यह project एक **LeetCode-like Coding Practice Platform** के रूप में बनाया जाएगा।

हम project को एक साथ पूरा नहीं बनाएँगे।  
हम इसे छोटे-छोटे **Targets** में divide करेंगे और हर Target को complete करके आगे बढ़ेंगे।

---

# 🎯 TARGET 0 — Research & Scope

सबसे पहले coding शुरू नहीं करनी है।

इस stage का goal है:

> **हम क्या बना रहे हैं, क्यों बना रहे हैं और शुरुआत में क्या नहीं बनाएँगे — यह clear करना।**

## Final Output

Target 0 complete होने तक हमारे पास होना चाहिए:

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

पहले version में:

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

### अभी नहीं बनाएँगे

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

पहले **core product** को properly बनाना है।

---

# 🎯 TARGET 1 — Project Foundation

अब actual coding शुरू होगी।

## Goal

Frontend + Backend + Database properly connect करना।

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

Frontend से:

```text
GET /api/health
```

Backend response:

```json
{
  "status": "ok"
}
```

इसके बाद MongoDB connection test करना है।

## Target Complete कब होगा?

जब:

```text
React
  ↓
Express
  ↓
MongoDB
```

तीनों successfully communicate कर रहे हों।

### Important Suggestion

इस stage पर **Authentication मत बनाना।**

पहले architecture connection समझो।

---

# 🎯 TARGET 2 — Problem Data System

अब project का सबसे important data आएगा:

> **Problems**

MongoDB में `Problem` model बनाओ।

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

शुरुआत में:

```text
20–30 Problems
```

पहले manually JSON seed file से data डालो।

```text
problems.json
      ↓
seed script
      ↓
MongoDB
```

### Suggestion

अभी Admin Panel मत बनाओ।

पहले simple और controlled **seed system** रखो।

---

# 🎯 TARGET 3 — Problems Page

अब frontend का पहला real page बनेगा।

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

Database में 30 problems हैं:

```text
MongoDB
   ↓
API
   ↓
Frontend
```

और वही 30 problems frontend पर दिखाई देने चाहिए।

### Suggestion

पहले beautiful UI बनाने की कोशिश मत करो।

पहले:

> **Data correctly fetch → display**

फिर UI polish करो।

---

# 🎯 TARGET 4 — Search + Filters

अब Problems Page intelligent बनेगा।

## Search

पहले:

```text
Search: 42
      ↓
Problem #42
```

Future में:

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

Small dataset के लिए यह आसान है।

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

पहले frontend filtering से concept समझ सकते हो।

उसके बाद backend filtering implement करो।

Eventually backend filtering बेहतर रहेगा क्योंकि future में problems हजारों हो सकती हैं।

---

# 🎯 TARGET 5 — Authentication

अब system में **User** concept आएगा।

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

Authentication implement करते समय समझना है:

- Password hash क्यों?
- Session/JWT क्यों?
- Authentication क्या है?
- Authorization क्या है?
- दोनों में difference क्या है?

सिर्फ code copy नहीं करना है।

---

# 🎯 TARGET 6 — User Problem Status

अब platform का actual progress system शुरू होगा।

हर user के लिए:

```text
Problem #1 → Solved
Problem #2 → Unsolved
Problem #3 → Solved
```

## Important Database Question

क्या `Problem` document में status रखेंगे?

**नहीं।**

क्योंकि:

```text
Vishnu → #1 Solved
Rahul  → #1 Unsolved
```

Status user-specific है।

इसलिए अलग collection/model चाहिए।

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

Future में:

```text
attempts
lastAttempt
```

जैसी information भी add कर सकते हैं।

---

# 🎯 TARGET 7 — Profile Page

अब:

```text
/profile
```

बनाओ।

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

लेकिन शुरुआत में unnecessarily 3 APIs मत बनाओ।

Simple endpoint से शुरू कर सकते हो:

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

जब system grow करे, तब APIs अलग कर सकते हो।

---

# 🎯 TARGET 8 — Analytics + Streak

अब Profile ज्यादा useful बनेगा।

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

फिर:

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

Streak calculation frontend में मत रखो।

Backend/database से activity data निकालो और calculation backend/service layer में करो।

Frontend का काम:

```text
API Response
     ↓
Chart
```

render करना होगा।

---

# 🎯 TARGET 9 — Problem Detail

अब user problem पर click करेगा।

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

अभी code execution नहीं होगा।

सिर्फ problem को properly display करना है।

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

Target 9 तक तुम्हारा platform एक complete usable **V1 Product** बन जाएगा।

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

इस point पर core product काम कर रहा होगा।

---

# 🎯 TARGET 10 — Code Editor

अब actual coding functionality शुरू होगी।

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

पहले सिर्फ editor बनाओ।

Code execution अभी नहीं।

---

# 🎯 TARGET 11 — Code Execution

अब तुम्हारी previous CodeBox learning काम आएगी।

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

लेकिन पहले simple version:

```text
Python
```

के साथ शुरू करो।

फिर:

```text
C++
JavaScript
```

add कर सकते हो।

### Important

अपने Node server पर arbitrary user code directly execute मत करना।

यहीं से:

- Sandboxing
- CodeBox
- Judge0
- Resource Limits
- Process Isolation

जैसी concepts important होंगी।

---

# 🎯 TARGET 12 — Submission + Judge

अब:

```text
Run
```

और:

```text
Submit
```

अलग होंगे।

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

इस stage पर तुम्हारा platform genuinely एक **coding judge** बनना शुरू करेगा।

## Backend Audit Snapshot — 4 October 2026

यह snapshot backend source code की समीक्षा पर आधारित है। इसे successful runtime test या production-readiness प्रमाण न समझें।

### अभी क्या मौजूद है

- Express API में authentication, problem और submission routes mounted हैं।
- MongoDB के लिए `User`, `Problem` और `Submission` Mongoose models मौजूद हैं।
- Login JWT को HTTP-only cookie में रखता है; protected routes token verify करके user लोड करते हैं।
- Problem create/update/delete routes पर authentication और admin-role check है।
- Submission endpoint केवल C++ स्वीकार करता है, submission को पहले `Pending` के रूप में save करता है और judge पूरा होने पर उसका result save करके response देता है।
- Judge हर test case के लिए C++ wrapper बनाता है, `g++` से C++17 program compile करता है और output को expected output से compare करता है।
- Code में Accepted, Wrong Answer, Compilation Error, Runtime Error और Time Limit Exceeded के result paths हैं।
- Runner temporary directory में source और executable रखकर cleanup करने की कोशिश करता है।

### अभी की वास्तविक सीमा

- Judging request के अंदर synchronous रूप से होता है; Redis/BullMQ queue और worker flow में connected नहीं हैं।
- हर test case के लिए पूरा program अलग से compile होता है।
- Native C++ server host पर sandbox के बिना चलता है। Timeout अकेले इस जोखिम को सुरक्षित नहीं बनाता; memory, process, filesystem, network और output-size limits भी लागू नहीं हैं।
- Public problem-detail API पूरा problem document लौटाती है, जिसमें hidden test cases और expected outputs शामिल हो सकते हैं।
- Password-reset endpoint raw reset token response में लौटा सकता है; production में token को सुरक्षित delivery channel से भेजना चाहिए, API response में नहीं।
- Problem create/update controller function signature वाले जरूरी fields (`functionName`, `parameters`, `returnType`) को पूरा manage नहीं करता।
- Submission controller problem के missing होने की जांच से पहले उसके fields पढ़ता है; इससे invalid problem ID पर अपेक्षित 404 के बजाय 500 हो सकता है।
- `memoryUsed`, user submission statistics और solved-problem fields judge flow में update नहीं होते।
- Rate-limit, validation और central error-middleware files खाली हैं; tests के लिए package test script भी नहीं है।

### अगले backend milestones

1. **C++ sandbox और resource limits:** execution को isolated runner में रखें; CPU, memory, process, filesystem, network और output सीमित करें।
2. **Hidden test protection:** public problem response से hidden cases और expected outputs हटाएँ।
3. **Password reset सुरक्षा:** raw token response में न दें; सुरक्षित delivery और rate limiting जोड़ें।
4. **Problem/submission validation:** judge metadata को admin API से manage करें, invalid IDs को सही status दें और empty test sets reject करें।
5. **Automated judge tests और worker design:** real submission flow के regression tests जोड़ें; asynchronous judging चाहिए तो Redis/BullMQ को end-to-end जोड़ें।

> **Done का अर्थ:** feature का code मौजूद होना पर्याप्त नहीं है। उसे route से database/judge तक integrate करें, tests से verify करें और untrusted code के लिए production safety अलग से साबित करें।

---

# 🎯 TARGET 13 — Production

सबसे आखिर में production concerns पर काम होगा।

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

| Target | काम | Priority |
|---|---|---|
| 0 | Research + Scope | 🔴 |
| 1 | React + Express + MongoDB | 🔴 |
| 2 | Problem Model + Seed Data | 🔴 |
| 3 | Problems Page | 🔴 |
| 4 | Search + Filters | 🔴 |
| 5 | Authentication | 🔴 |
| 6 | User Problem Status | 🔴 |
| 7 | Profile | 🔴 |
| 8 | Analytics + Streak | 🔴 |
| 9 | Problem Details | 🟠 |
| 10 | Monaco Editor | 🟠 |
| 11 | Code Execution | 🟠 |
| 12 | Judge + Submission | 🟠 |
| 13 | Security + Deployment | 🟢 |

---

# ⭐ Important Development Rules

## 1. एक साथ पूरा project मत बनाना

### ❌ गलत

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

### ✅ सही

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

## 2. हर Target का Definition of Done रखो

Example:

### Target 3 — Problems Page

जब तक:

```text
MongoDB
   ↓
API
   ↓
React
   ↓
Problems List
```

properly काम नहीं करता,

**Target 3 complete नहीं माना जाएगा।**

---

## 3. हर Target के बाद खुद को Explain करो

Example:

> `/api/problems` request आने पर क्या होता है?

तुम्हें explain करना चाहिए:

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

यही process तुम्हारी:

- Backend understanding
- System Design thinking
- Debugging ability
- Architecture understanding

strong करेगा।

---

## 4. अभी Microservices मत बनाना

पहला version:

```text
React
   +
Node / Express
   +
MongoDB
```

बस।

बाद में जरूरत आने पर:

```text
Redis
   +
Worker
   +
Code Execution Service
```

add करेंगे।

---

## 5. अभी 1000 Problems मत डालना

Start:

```text
20–30 Problems
```

फिर:

```text
100+
```

फिर जरूरत के हिसाब से बड़ा dataset।

पहले:

> **System सही बनाओ, data quantity नहीं।**

---

## 6. हर Target के साथ Git Commit करो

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

इससे GitHub repository का development history भी professional और understandable रहेगा।

---

# 🔥 How We Will Work

तुमने decide किया है:

> **"Main ek-ek karke target tod kar work karna chahta hoon."**

इसलिए हम भी exactly इसी approach से काम करेंगे।

हम बिना जरूरत के आगे jump नहीं करेंगे।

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

हर Target के लिए हम इस format में काम करेंगे:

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

पूरे project का final architecture धीरे-धीरे evolve होगा।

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

लेकिन हम **starting architecture से ही शुरुआत करेंगे**।

> **Build → Understand → Test → Complete → Move to Next Target**

यही इस project का development principle रहेगा।