# 🏥 The Engineering Dissertation: Chapter 9 - Legal & Compliance

**Date:** January 1, 2026
**Version:** 5.1 (Expanded Edition)
**Context:** Part 9 of 12

---

## 9. ⚖️ Legal, Compliance & Content Safety

### 9.1 The "Platform Liability" Reality
You are building a User-Generated Content (UGC) platform.
**The Law**: In the US (DMCA Section 230) and EU (DSA), you are generally protected from what users post, **IF AND ONLY IF** you have a mechanism to remove it when notified.
**The Risk**: If Apple Review finds *one* piece of unmoderated hate speech/pornography during their audit, your app will be rejected globally.

### 9.2 Trust & Safety Architecture

#### 9.2.1 Automated Pre-Moderation (The "Bouncer")
We cannot rely on humans to review every image. We need AI.
**Strategy**: Use OpenAI's Moderation Endpoint *before* the database write.

**Implementation Logic (`src/features/creation/api/uploadService.ts`):**
```typescript
export const safeUpload = async (imageFile: File, promptText: string) => {
  // 1. Text Check
  const moderation = await openai.moderations.create({ input: promptText });
  if (moderation.results[0].flagged) {
    throw new Error("Text violates safety policy: " + moderation.results[0].categories);
  }

  // 2. Image Check (AWS Rekognition or similar)
  const imageSafety = await checkImageSafety(imageFile);
  if (!imageSafety.isSafe) {
     throw new Error("Image contains NSFW content.");
  }

  // 3. Only now do we upload to Supabase
  return supabase.storage.from('images').upload(path, imageFile);
}
```

#### 9.2.2 User Reporting System (The "Fire Alarm")
You legally must provide a way for users to report content.

1.  **Database**: Table `content_reports` (`reporter_id`, `post_id`, `reason`).
2.  **UI**: A "Flag" icon on every `PostCard`.
3.  **Admin Dashboard**: A page `/admin/reports` where you can see reported images and click "Ban User" or "Ignore".

### 9.3 Data Privacy (GDPR/CCPA)

#### 9.3.1 The "Right to be Forgotten" (Deletion)
When a user clicks "Delete Account", you cannot just delete the row in the `users` table. You have orphaned data (Posts, Comments, Likes) that points to a non-existent user.

**The Solution: Cascading Deletes**
Configure your Postgres Foreign Keys to `ON DELETE CASCADE`.

```sql
ALTER TABLE posts
ADD CONSTRAINT fk_creator
FOREIGN KEY (creator_id) 
REFERENCES auth.users(id)
ON DELETE CASCADE;
```
*   *Result*: Deleting the User automatically wipes their 5,000 posts, 20,000 likes, and 500 comments in < 10ms.

#### 9.3.2 The "Right to Access" (Data Export)
GDPR Article 15: Users can ask "What runs do you have on me?".
**Implementation**:
*   Create an Edge Function `getUserArchive`.
*   It runs a JSON dump of `posts`, `profiles`, `comments` where `user_id = X`.
*   It zips them and emails a link.

#### 9.3.3 Cookie Consent
If you use:
*   **Google Analytics**: You NEED a cookie banner in EU.
*   **Supabase Auth**: You do NOT need a banner (Strictly Necessary).
*   **PostHog**: You NEED a banner.

**Tech Stack**: use `vanilla-cookieconsent` (Lightweight, open source). Don't pay for expensive SaaS consent tools.

---
*End of Chapter 9.*
