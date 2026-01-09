# 🏥 The Engineering Dissertation: Chapter 8 - DevOps & Infrastructure

**Date:** January 1, 2026
**Version:** 5.1 (Expanded Edition)
**Context:** Part 8 of 12

---

## 8. 🏗️ DevOps, Infrastructure & CI/CD

### 8.1 The "Vercel Flow" (GitOps)
Modern DevOps is not about SSH-ing into a Linux server and restarting Nginx.
It is **GitOps**: The Code *is* the Source of Truth.

**The Pipeline**:
1.  **Local Dev**: You allow `localhost:5173`.
2.  **Pull Request**: You push to a branch. Vercel detects this commit.
    *   It builds a unique URL: `https://project-git-new-feature-faiz.vercel.app`
    *   This is the **Preview Environment**.
3.  **Review**: You send this link to your designer/PM. They test it. It works.
4.  **Merge**: You click "Merge" on GitHub.
5.  **Production**: Vercel detects the change to `main` branch.
    *   It releases to `https://promptplease.com`.

### 8.2 GitHub Actions (CI - Continuous Integration)
Before Vercel deploys, we want to ensure the code isn't broken.
We configure **GitHub Actions** to act as a Gatekeeper.

**File**: `.github/workflows/ci.yml`
```yaml
name: CI Quality Check

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Install Node
        uses: actions/setup-node@v3
        with:
          node-version: 18
      
      - name: Install Dependencies
        run: npm ci
        
      - name: Linting (Check for bad code)
        run: npm run lint
        
      - name: Type Checking (Check for TS errors)
        run: tsc --noEmit
        
      - name: Unit Tests
        run: npm run test
```
**Impact**: If `npm run test` fails, the GitHub "Merge" button turns gray. You physically CANNOT break production.

### 8.3 Environment Variables Strategy
Managing secrets is the #1 cause of leaks.

**Hierarchy of Truth:**
1.  `.env` (The default). **DO NOT USE**.
2.  `.env.local` (Your laptop). Contains strictly `SUPABASE_URL_DEV`. **Gitignored**.
3.  `.env.production` (Cloud). Set via Vercel Dashboard Settings -> Environment Variables.

**The "Context Splitting" Trick:**
*   You should have TWO Supabase projects:
    1.  `prompt-please-dev`: Sandbox. Break things here.
    2.  `prompt-please-prod`: Real data.
*   On Vercel, set `VITE_SUPABASE_URL` to the *Prod* one.
*   Locally, set it to the *Dev* one.
*   **Result**: You can develop fearlessly without accidentally deleting real user data.

### 8.4 Observability (The "Black Box" Problem)
Once deployed, the app enters a "Black Box". Users might be seeing white screens, and you won't know.

**Tool 1: Sentry (Error Tracking)**
*   Captures unhandled exceptions.
*   "Error: undefined is not a function in PostDetail.tsx:45. User Browser: iPhone 14."

**Tool 2: LogRocket / PostHog (Session Replay)**
*   Records a "video" of the user's DOM (not their actual screen, just the HTML changes).
*   You can watch the user click a button, see nothing happen, and rage quit.
*   *Debug Value*: Infinite.

---
*End of Chapter 8.*
