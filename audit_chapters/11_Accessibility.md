# 🏥 The Engineering Dissertation: Chapter 11 - Accessibility

**Date:** January 1, 2026
**Version:** 5.1 (Expanded Edition)
**Context:** Part 11 of 12

---

## 11. ♿ Accessibility (A11y) & Inclusion

### 11.1 The "Div Soup" Problem
React developers love `<div>`.
*   *Your Code*: `<div onClick={login} className="btn">Login</div>`.
*   *The Problem*:
    1.  **Keyboard**: You cannot Tab to a div. A blind user pressing "Tab" skips your button entirely.
    2.  **Screen Reader**: It announces "Group". It does not say "Button". The user doesn't know it's clickable.
    3.  **Enter Key**: Pressing Enter on a focused div does nothing.

**The Fix**: Semantic HTML.
Use `<button>`, `<a href>`, `<input>`. They have built-in keyboard support.

### 11.2 WCAG 2.1 AA Checklist (The Legal Standard)

#### 1. Color Contrast
Text must differ from the background by a ratio of **4.5:1**.
*   *Fail*: Light Gray text (`#999`) on White (`#FFF`). Ratio 2.8:1.
*   *Pass*: Dark Gray text (`#666`) on White. Ratio 4.6:1.
*   **Tool**: Chrome DevTools > CSS Overview > Contrast Issues.

#### 2. Focus Indicators
**NEVER** do this in CSS: `*:focus { outline: none; }`.
*   This hides the blue ring. It looks "cleaner" to designers, but it makes the site *impossible* for keyboard users.
*   *Fix*: `*:focus-visible { outline: 2px solid blue; }`. (Only shows when using keyboard).

#### 3. Alt Text for AI Images
Since your site is *about* images, this is crucial.
*   You have the prompt text! Use it.
*   `<img src="..." alt={`AI generation: ${promptText}`} />`.
*   If the image is purely decorative (a gradient background), use `alt=""` to tell Screen Readers to ignore it.

### 11.3 Automated Testing Tools
Don't guess. Measure.

**1. ESLint A11y Plugin**
Install `eslint-plugin-jsx-a11y`.
It will scream at you in VS Code:
> "Visible, non-interactive elements with click handlers must have at least one keyboard listener."

**2. Axe DevTools**
A Chrome Extension. Open it, click "Scan Page".
It gives you a score (e.g., "8 Critical Issues"). Fix them until it says 0.

### 11.4 Reduced Motion
Some users get vertigo from parallax animations.
Respect their OS settings.

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---
*End of Chapter 11.*
