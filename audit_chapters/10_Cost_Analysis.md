# 🏥 The Engineering Dissertation: Chapter 10 - Cost Analysis

**Date:** January 1, 2026
**Version:** 5.1 (Expanded Edition)
**Context:** Part 10 of 12

---

## 10. 💰 Cost Analysis & Scaling Projections

### 10.1 The Unit Economics of a Prompt App
Your application is **Storage Heavy** (Images) and **Read Heavy** (Feed Browsing).
It is **Compute Light** (You aren't generating the AI images, user uploads them).

**Estimated Cost per 1,000 Daily Active Users (DAU):**
*   **Storage**: 1000 users * 1 upload/day * 5MB = 5GB/day = 150GB/month.
*   **Bandwidth**: 1000 users * 50 views/day * 100KB (Optimized) = 5GB/day = 150GB/month.
*   **Database**: Negligible (Text is cheap).

### 10.2 The Supabase Pricing "Cliffs"

#### Tier 1: Free Plan (Current)
*   **Database**: 500MB. (Safe for ~100k posts).
*   **Storage**: 1GB. **DANGER ZONE**.
    *   *Cliff*: You will hit 1GB of images in your first week if you launch.
*   **Bandwidth**: 2GB. **DANGER ZONE**.
    *   *Cliff*: Browsing the feed consumes bandwidth rapidly.

#### Tier 2: Pro Plan ($25/mo)
*   **Database**: 8GB. (Enough for millions of posts).
*   **Storage**: 100GB included. ($0.021/GB overage).
*   **Bandwidth**: 250GB included. ($0.09/GB overage).

**Recommendation**: Upgrade to Pro **immediately** upon launch. The $25 is insurance against your site going down due to quota limits.

### 10.3 Cost Optimization Strategies

#### Strategy A: "Aggressive Caching" (Free)
You pay for bandwidth every time a user downloads an image.
*   **Fix**: Set `Cache-Control: public, max-age=31536000, immutable`.
*   *Result*: The user's browser saves the image on their generic hard drive. If they view the post 100 times, you only pay for **1 download**.

#### Strategy B: "The WebP Transformation" (High ROI)
*   **PNG**: 5MB.
*   **WebP**: 50KB.
*   *Math*: Serving PNGs costs 100x more bandwidth than serving WebPs.
*   *Action*: Enforce `format=webp` on all image URLs.

#### Strategy C: "Offload Logs"
Do **NOT** store analytics logic in Postgres.
*   *Bad*: `INSERT INTO logs (user, action) VALUES ('faiz', 'viewed_post')`.
*   *Cost*: This fills your 8GB database with garbage text.
*   *Fix*: Use **Mixpanel** (Free tier: 20M events/month) or **Google Analytics 4**.

### 10.4 Scaling Projections (Scenario: Viral Launch)

| Metric | 1k Users | 10k Users | 100k Users |
| :--- | :--- | :--- | :--- |
| **Postgres CPU** | 1% | 15% | 80% (Need Read Replicas) |
| **Storage Cost** | $0 | $5/mo | $200/mo |
| **Bandwidth Cost** | $0 | $10/mo | $500/mo |
| **Tech Bottleneck** | None | Indexing | Connection Pooling |

**Conclusion**: The architecture handles 10k users easily on the $25 plan. The bottleneck at 100k will be **Database Connections** (Supabase allows ~500 concurrents). At that point, we enable **Supabase Supavisor** (Connection Pooler).

---
*End of Chapter 10.*
