# 🏥 The Engineering Dissertation: Chapter 7 - Quality Assurance

**Date:** January 1, 2026
**Version:** 5.1 (Expanded Edition)
**Context:** Part 7 of 12

---

## 7. 🧪 Quality Assurance: The Testing Pyramid

### 7.1 The "Fragility" Problem
Right now, your testing strategy is "Manual QA".
*   You make a change to `authContext.tsx`.
*   You *manually* click Login. It works.
*   **The Bug**: You forgot to check if "Logout" works.
*   **Result**: Users are stuck logged in forever.

**The Solution**: An automated suite that runs every time you save a file.

### 7.2 Level 1: Unit Tests (Vitest)
**Volume**: 70% of all tests.
**Target**: Pure Logic (Utils, Helpers, Hooks).
**Why**: They execute in milliseconds.

**Setup**:
`npm install -D vitest`

**Example Test (`src/utils/payout.test.ts`):**
```typescript
import { calculateEarnings } from './payout';
import { describe, it, expect } from 'vitest';

describe('calculateEarnings', () => {
  it('should pay $1.00 for 1000 views', () => {
    // 1. Arrange
    const views = 1000;
    const rate = 0.001;
    // 2. Act
    const result = calculateEarnings(views, rate);
    // 3. Assert
    expect(result).toBe(1.00);
  });

  it('should return 0 for negative views', () => {
    expect(calculateEarnings(-500)).toBe(0);
  });
});
```

### 7.3 Level 2: Component Tests (React Testing Library)
**Volume**: 20% of all tests.
**Target**: Reusable UI Components (Buttons, Modals, Cards).
**Why**: Ensures accessibility and rendering logic.

**Example Test (`PostCard.test.tsx`):**
```tsx
import { render, screen } from '@testing-library/react';
import { PostCard } from './PostCard';

test('renders premium badge if post is premium', () => {
  const fakePost = { id: 1, isPremium: true, title: 'Test' };
  render(<PostCard post={fakePost} />);
  
  // It should find the element with text "Premium"
  expect(screen.getByText(/premium/i)).toBeInTheDocument();
});
```

### 7.4 Level 3: End-to-End (E2E) Tests (Playwright)
**Volume**: 10% of all tests. (Expensive to run).
**Target**: Critical User Journeys (Login, Purchase, Create).
**Why**: This is the only test that verifies if the Frontend correctly talks to the Real Backend.

**Setup**: `npm init playwright@latest`

**Example Test (`tests/login.spec.ts`):**
```typescript
import { test, expect } from '@playwright/test';

test('user can log in', async ({ page }) => {
  // 1. Go to site
  await page.goto('http://localhost:5173/login');

  // 2. Type credentials
  await page.fill('input[name="email"]', 'test@user.com');
  await page.fill('input[name="password"]', 'password123');
  
  // 3. Click login
  await page.click('button[type="submit"]');

  // 4. Verify we are redirected to Home
  await expect(page).toHaveURL('http://localhost:5173/');
  
  // 5. Verify "Welcome" message
  await expect(page.locator('text=Welcome back')).toBeVisible();
});
```

### 7.5 Visual Regression Testing (Storybook + Chromatic)
**The Problem**: You change the CSS for "Button" to make it red. You accidentally break the "Navbar" because it used the Button too.
**The Fix**: Snapshot testing.
*   **Storybook**: A catalog of all your components in isolation.
*   **Chromatic**: A tool that takes a screenshot of every Story. On every Pull Request, it compares Pixel-by-Pixel.
    *   *Alert*: "Change detected in Navbar. Reference Image vs New Image."

---
*End of Chapter 7.*
