# 🏥 The Engineering Dissertation: Chapter 5 - Performance & Web Vitals

**Date:** January 1, 2026
**Version:** 5.1 (Expanded Edition)
**Context:** Part 5 of 12

---

## 5. ⚡ Performance & Web Vitals

### 5.1 The "Loading Budget" Standards
Google uses **Core Web Vitals (CWV)** as a ranking factor.
*   **Ranking Impact**: If your site fails CWV, Google actively demotes it below competitors.
*   **User Psychology**: Amazon found that every 100ms of latency cost them 1% in sales.

#### The Big Three Metrics
1.  **LCP (Largest Contentful Paint)**: *Target < 2.5s*.
    *   *What it is*: The time it takes for the "Hero Element" (usually the main image of the prompt) to fully render.
    *   *Current State*: Your LCP is likely **4.0s+** because you are fetching full-resolution images from Supabase without resizing.
2.  **FID (First Input Delay) / INP (Interaction to Next Paint)**: *Target < 200ms*.
    *   *What it is*: The "Click Rage" metric. When I click "Like", how long until the heart turns red?
    *   *Current State*: Generally good (React is fast), but heavy processing on the main thread will kill this.
3.  **CLS (Cumulative Layout Shift)**: *Target < 0.1*.
    *   *What it is*: The "Janky Layout" metric. Does the text jump down when an image loads?
    *   *Current State*: **Poor**. Check `PostCard.tsx`. You likely aren't setting explicit aspect ratios on images, so the browser reflows the grid when the image download finishes.

### 5.2 Optimizations: The Implementation Guide

#### 5.2.1 Image Optimization Pipeline
**The Problem**: Users upload 4K PNGs (15MB).
**The Fix**: Supabase Image Transformations.

**Code Change (`src/utils/image.ts`):**
```typescript
export const getOptimizedImageUrl = (path: string, width: number = 800) => {
    // OLD: return `${CDN_URL}/${path}`;
    // NEW: Use the transformation API
    return `${CDN_URL}/render/image/public/post_images/${path}?width=${width}&format=webp&quality=80&resize=contain`;
};
```
*   **Impact**: 15MB PNG -> 80KB WebP. (99.5% reduction in bandwidth).

#### 5.2.2 The "BlurHash" Placeholder
**The Problem**: When the user scrolls fast, they see gray boxes.
**The Fix**: Store a "BlurHash" (a 20-character string representing the blurry colors) in the database when uploading.
1.  **Upload Time**: Calculate hash. Save to `posts.blurhash_string`.
2.  **Render Time**: Show the colorful blur immediately (~0ms). Fade in the real image when loaded.

#### 5.2.3 Code Splitting (Lazy Loading)
**The Problem**: `main.js` bundle size.
Currently, your `App.tsx` imports everything:
```tsx
import Dashboard from './pages/Dashboard'; // Heavy Chart.js library
import Settings from './pages/Settings';   // Heavy Form libraries
```
Even if a user only looks at the Feed, they download Chart.js.

**The Fix**:
```tsx
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Settings = lazy(() => import('./pages/Settings'));

const AppRoutes = () => (
  <Suspense fallback={<Spinner />}>
    <Routes>
       <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  </Suspense>
);
```

### 5.3 React specific optimizations
**Memoization Hell**:
Don't wrap everything in `useMemo`. Optimized React code is often slower than unoptimized code if done wrong.
*   **Do**: `memo()` big lists (`FeedGrid`).
*   **Don't**: `memo()` simple buttons. The check costs more than the render.

**Virtualization**:
If you have 1000 posts in the feed, dragging the DOM nodes kills the browser.
**Use**: `react-window` or `virtuoso`.
*   It only renders the 10 posts currently on screen.
*   As you scroll, it recycles the DOM nodes.

---
*End of Chapter 5.*
