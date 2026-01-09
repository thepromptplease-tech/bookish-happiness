# 🏥 The Engineering Dissertation: Chapter 2 - Frontend Architecture

**Date:** January 1, 2026
**Version:** 5.1 (Expanded Edition)
**Context:** Part 2 of 12

---

## 2. 🧠 Frontend Architecture

### 2.1 The Crisis of "Flat Structure"
Your current architecture follows a **Horizontal Layering** pattern, commonly taught in "Intro to React" tutorials.
*   `src/components/` (All UI widgets)
*   `src/pages/` (All Routes)
*   `src/services/` (All API logic)

**Why this fails at scale:**
Imagine you are building a **"Creator Studio"** feature.
1.  You create `pages/CreatorStudio.tsx`.
2.  You need a complex image cropper. You put it in `components/ImageCropper.tsx`.
3.  You need an API call to save the image. You put it in `services/api.ts`.
4.  You need a Typescript interface. You put it in `types.ts`.

Six months later, you decide to delete the "Creator Studio".
*   You delete the page.
*   *Do you delete the Image Cropper?* You aren't sure if the "Profile Picture" feature uses it. You leave it.
*   *Do you delete the API call?* You aren't sure. You leave it.
*   **Result**: Your codebase becomes a "Graveyard" of dead code. `types.ts` grows to 5,000 lines. Development slows to a crawl because no one knows what is safe to touch.

### 2.2 The Solution: Feature-Sliced Design (FSD)
We will adopt a strict **Vertical Slice** architecture. The core rule is: **"Co-locate code that changes together."**

#### The New Directory Structure (Detailed)
```text
src/
├── app/                          # The "Shell" of the application
│   ├── App.tsx                   # Main Entry point
│   ├── providers/                # Global Providers wrapper
│   │   ├── AuthProvider.tsx      # Supabase Session Context
│   │   ├── ThemeProvider.tsx     # Dark/Light Mode
│   │   └── QueryProvider.tsx     # React Query Client
│   ├── router/
│   │   └── AppRouter.tsx         # The URL -> Page mapping
│   └── styles/                   # Global CSS (Tailwind directives)
│
├── features/                     # BUSINESS DOMAINS (Vertical Slices)
│   ├── auth/                     # "Everything related to logging in"
│   │   ├── api/                  # authService.ts (login, logout)
│   │   ├── components/           # LoginForm.tsx, SocialAuth.tsx
│   │   ├── hooks/                # useCurrentUser.ts, usePermission.ts
│   │   └── routes/               # Login.tsx, Register.tsx, ResetPassword.tsx
│   │
│   ├── feed/                     # "Everything related to the Home Feed"
│   │   ├── api/                  # feedService.ts (fetchPosts, likePost)
│   │   ├── components/           # PostCard.tsx, FeedGrid.tsx, FilterBar.tsx
│   │   ├── utils/                # rankingAlgorithm.ts
│   │   └── routes/               # Home.tsx, Explore.tsx
│   │
│   └── creation/                 # "Everything related to making content"
│       ├── api/                  # uploadService.ts (Supabase storage logic)
│       ├── components/           # CanvasEditor.tsx, TagSelector.tsx
│       ├── hooks/                # useDraftAutoSave.ts
│       └── routes/               # CreatePost.tsx, EditPost.tsx
│
├── shared/                       # GENERIC UTILITIES (Horizontal Layer)
│   ├── ui/                       # Design System (Dumb components)
│   │   ├── Button/
│   │   │   ├── Button.tsx
│   │   │   └── Button.variants.ts
│   │   ├── Form/
│   │   │   ├── Input.tsx
│   │   │   └── Select.tsx
│   │   └── Feedback/
│   │       ├── Spinner.tsx
│   │       └── Toast.tsx
│   └── lib/                      # Framework Adapters
│       ├── supabase.ts           # The Singleton Client
│       └── axios.ts              # Configured HTTP client
```

**The Rule of Imports:**
*   **Features can import from Shared.** (`features/auth` -> `shared/ui`)
*   **Features CANNOT import from other Features.** (`features/auth` CANNOT import `features/feed`).
    *   *Why?* If Auth depends on Feed, you can never delete Feed without breaking Login.
*   **If Features need to talk:** Use the **App Layer** (Router) or **Global State**.

### 2.3 State Management Strategy
The modern React ecosystem has moved away from "One Global Store" (Redux). We separate state by **Type**.

#### A. Server State (Data from API)
**Bad Pattern (Current):**
```tsx
const [posts, setPosts] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
   fetchPosts().then(data => {
       setPosts(data);
       setLoading(false);
   });
}, []);
```
*Why this is bad:*
1.  **Waterfall**: Component mounts -> Effect runs -> Fetch starts.
2.  **No Cache**: If I click "Profile" and then "Back", I fetch the feed *again*.
3.  **Race Conditions**: No cancellation of old requests.

**Good Pattern (Proposed):**
Use **TanStack Query (React Query)**.
```tsx
import { useQuery } from '@tanstack/react-query';

export const useFeed = (filter: string) => {
    return useQuery({
        queryKey: ['feed', filter],
        queryFn: () => api.getPosts(filter),
        staleTime: 1000 * 60 * 5, // Data is fresh for 5 minutes
        retry: 2, // If it fails, try 2 more times automatically
    });
};
```

#### B. Client State (UI Preferences)
For things like "Sidebar Open", "Dark Mode", "Form Step", use **Zustand**.
*   **Why**: Redux is 2kb + 100 lines of boilerplate. Zustand is 1kb + 5 lines.

`src/app/store/uiStore.ts`:
```tsx
import { create } from 'zustand';

interface UIState {
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  isSidebarOpen: false,
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
}));
```

### 2.4 Component Implementation Principles

**1. Presentational vs. Container Components**
*   **Container (`FeedContainer.tsx`)**: Handles logic.
    *   Fetches data (`useFeed`).
    *   Checks permissions (`useAuth`).
    *   Handles errors.
    *   Renders the View.
*   **Presentational (`FeedView.tsx`)**: Handles UI.
    *   Receives `posts` as a prop.
    *   Renders the HTML.
    *   *Has ZERO API logic.*

**Why?**
*   You can test `FeedView` in Storybook easily with mock data.
*   Designers can edit `FeedView` without breaking API logic.

**Example Code:**
```tsx
// FeedView.tsx (Dumb)
export const FeedView = ({ posts, onLike }) => (
  <div className="grid grid-cols-3">
    {posts.map(post => (
      <PostCard data={post} onClick={() => onLike(post.id)} />
    ))}
  </div>
);

// FeedContainer.tsx (Smart)
export const FeedContainer = () => {
    const { data, isError } = useFeed();
    const { mutate } = useLikePost();

    if (isError) return <ErrorPage />;
    return <FeedView posts={data} onLike={mutate} />;
}
```

---
*End of Chapter 2.*
