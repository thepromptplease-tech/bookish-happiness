# Backend Integration Roadmap

**Total Pages:** 32

## Batch 1: Core & Discovery
1.  [x] **Landing Page** (`/`)
    *   **Status:** � Complete
    *   **Action:** Connected to Supabase `posts` (Trending).
2.  [x] **Auth Page** (`/auth/*`)
    *   **Status:** 🟢 Complete
    *   **Notes:** Login, Signup, Google Auth, and Error Handling works.
3.  [x] **Home Feed** (`/home`)
    *   **Status:** � Complete
    *   **Action:** Connected 'For You' and 'Following' to real data.
4.  [x] **Explore** (`/explore`)
    *   **Status:** � Complete
    *   **Action:** Implemented server-side Sorting & Filtering.
5.  [x] **Search** (`/search`)
    *   **Status:** � Complete
    *   **Action:** Implemented real-time Supabase text search & filters.

## Batch 2: Content & Profiles
6.  [ ] **PostDetail** (`/post/:id`)
    *   **Status:** 🟡 Proxy Integrated (Uses `mockDb` wrapper)
    *   **Action:** Direct Supabase call. Implement "Save" and "Copy" tracking.
7.  [ ] **CreatePost** (`/create`)
    *   **Status:** 🟡 Mixed (Storage is Real, DB is Proxy)
    *   **Action:** Verify explicit RLS for creation. Implement Scheduling (requires backend) or hide it.
8.  [ ] **Profile** (`/profile`)
    *   **Status:** 🟡 Mixed (Auth is Real, Data is Proxy)
    *   **Action:** Fetch real 'Saved' posts (needs `saved_posts` table join). Fetch real published posts.
9.  [ ] **CreatorProfile** (`/creator/:handle`)
    *   **Status:** 🟡 Proxy Integrated
    *   **Action:** Fetch public profile by handle. Implement 'Follow' logic.
10. [ ] **CreatorStudio** (`/creator/studio`)
    *   **Status:** 🔴 Mocked (Fake Analytics)
    *   **Action:** Connect to real analytics (View/Copy counts). Create `analytics` view/table if needed.

## Batch 3: Account & Settings
11. [ ] **Settings** (`/settings`)
    *   **Status:** 🟡 UI Only (Sessions/Delete Account are mocks)
    *   **Action:** Implement `auth.admin` list sessions (if possible) or just show current. Implement `deleteUser` RPC.
12. [ ] **EditProfile** (`/settings/profile`)
    *   **Status:** 🟡 UI Wrapper (Simulated Save)
    *   **Action:** implement `supabase.from('profiles').update()`.
13. [ ] **NotificationSettings** (`/settings/notifications`)
    *   **Status:** 🔴 Local State Only
    *   **Action:** Add `notification_settings` JSON column to `profiles` or new table.
14. [ ] **PrivacySettings** (`/settings/privacy`)
    *   **Status:** 🔴 Local State Only
    *   **Action:** Add `privacy_settings` JSON column to `profiles`.
15. [ ] **BecomeCreator** (`/become-creator`)
    *   **Status:** 🟡 Partial (Calculator is client-side)
    *   **Action:** Connect "Start Earning" to `updateProfile` (role='creator') for existing users.

## Batch 4: Monetization & Admin
16. [ ] **Admin** (`/admin`)
    *   **Status:** 🔴 Mocked (Hardcoded Data)
    *   **Action:** Secure with RLS (admin only). Create `reports` table for moderation.
17. [ ] **Earnings** (`/earnings`)
    *   **Status:** 🟡 Mocked Connection
    *   **Action:** Create `payouts` table. Implement earnings logic (e.g. per-copy).
18. [ ] **FriendsWithBenefits** (`/fwb`)
    *   **Status:** 🟢 Static (Content only)
    *   **Action:** None for now (future: application form).
19. [ ] **NoStringsAttached** (`/nsa`)
    *   **Status:** 🟢 Static (Content only)
    *   **Action:** None for now.
20. [ ] **Blog** (`/blog`)
    *   **Status:** 🟢 Placeholder
    *   **Action:** Connect to a headless CMS or `articles` table eventually.

## Batch 5: Static & Info Pages
21. [ ] **About** (`/about`)
    *   **Status:** 🟢 Static
    *   **Action:** None.
22. [ ] **Careers** (`/careers`, `/open-roles`)
    *   **Status:** 🟢 Static
    *   **Action:** None.
23. [ ] **Contact** (`/contact`)
    *   **Status:** 🟡 UI Only
    *   **Action:** Wire up form to `contact_messages` table or email service.
24. [ ] **Help** (`/help`)
    *   **Status:** 🟢 Static
    *   **Action:** Connect search to `help_articles` table (optional).
25. [ ] **Terms / Privacy** (`/terms`, `/privacy`)
    *   **Status:** 🟢 Static
    *   **Action:** None.

## Batch 6: Utilities & Misc
26. [ ] **ComingSoon** (`/roadmap`)
    *   **Status:** 🔴 Local State (Voting mock)
    *   **Action:** Connect "Votes" to real DB counters.
27. [ ] **GetTheApp** (`/app`)
    *   **Status:** 🟢 Static
    *   **Action:** None.
28. [ ] **OpenRoles** (`/careers/roles`)
    *   **Status:** 🟢 Static
    *   **Action:** None.
29. [ ] **otherTools** (`/tools`)
    *   **Status:** 🟢 Static
    *   **Action:** None.
30. [ ] **Maintenance**
    *   **Status:** 🟢 Static
    *   **Action:** None.
31. [ ] **NotFound** (`*`)
    *   **Status:** 🟢 Static
    *   **Action:** None.
32. [ ] **Privacy** (`/privacy`)
    *   **Status:** 🟢 Static
    *   **Action:** None.
