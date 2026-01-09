# Backend Development Roadmap

This document outlines the plan for building the backend services for the PromptPlease application.

## High-Level Feature Overview

Before detailing the database schema, here is a list of all features present in the frontend that require a backend for storage, security, and processing.

1.  **Authentication:** Secure user sign-up, login (including Google OAuth), and session management.
2.  **User Profiles:** Storing and retrieving user data like handles, bios, and follower relationships.
3.  **Post Management:** The complete CRUD (Create, Read, Update, Delete) functionality for posts, including saving drafts.
4.  **Image Handling:** Processing image uploads and interfacing with a cloud storage service.
5.  **Monetization & Analytics:** Securely tracking every "copy" event to calculate creator earnings. This is a critical security function.
6.  **Social Interactions:** Persistently storing likes, saves/bookmarks, and follows in the database.
7.  **Search & Discovery:** Providing a robust API to query and filter posts.
8.  **Recommendations Engine:** Logic to find and suggest similar posts to users.
9.  **Post Scheduling:** A server-side job to automatically publish posts at a set time.
10. **Admin & Moderation:** Secure endpoints for platform administration and content moderation.
11. **Job Postings:** A system to manage and display job openings.
12. **Contact Form:** A mechanism to process and store contact form submissions.
13. **Creator Studio:** A comprehensive dashboard for creators with analytics, content management, and notifications.

---

## Page-by-Page Backend Requirements

### `pages/About.tsx`
*   **Verdict: No Backend Required**

### `pages/Admin.tsx`
*   **Authorization:** The backend must secure this page and only allow users with an `admin` role to access it.
*   **Moderation Data:** An API endpoint is needed to fetch a list of all posts that have been flagged for review.
*   **Moderation Actions:** Backend endpoints are required to handle the "Ignore" and "Remove" actions, updating the status of a post in the database.
*   **User Management:** The backend must provide an API to search for users and perform administrative actions on them.
*   **Payouts Data:** An API is needed to fetch aggregated earnings data to display pending payouts to creators.
*   **Payouts Actions:** A secure endpoint is needed to mark payouts as "Paid" in the database.

### `pages/Auth.tsx`
*   **Email & Password:** The backend must handle user registration (hashing and storing passwords) and login (comparing hashed passwords).
*   **Google OAuth:** A backend process is required to manage the entire OAuth 2.0 flow with Google, from redirect to callback and user verification.
*   **Magic Links:** The backend needs to generate, email, and validate single-use login tokens.
*   **Session Management:** The backend must issue and validate session tokens (e.g., JWTs) to manage the authenticated state of a user across the application.

### `pages/BecomeCreator.tsx`
*   **Creator Signup:** The backend needs to handle a specific signup flow that sets the `is_creator` flag to `true` in the `users` table.
*   **Verification/Integration:** The mentioned "IG Integration" feature requires a backend to handle the OAuth flow with the Instagram/Facebook API.
*   **Dynamic Testimonials (Optional):** To show real data, the backend could provide an API to fetch the top-earning creators or most-copied posts to display as social proof.

### `pages/Careers.tsx`
*   **Verdict: Requires Backend (for real-world use)**
*   **Job Listings:** A backend API is needed to fetch and manage job postings from a `job_postings` table.
*   **Application Handling:** The backend would need to process job applications, likely by integrating with an ATS or email service.

### `pages/ComingSoon.tsx`
*   **Feature Voting:** The backend must provide an API to record votes for new features and another API to retrieve the current vote counts.
*   **Referral System:** The backend needs to generate unique referral codes for users, track sign-ups using these codes, and store the referral relationships in the database.

### `pages/Contact.tsx`
*   **Verdict: Requires Backend**
*   **Form Submission:** A backend API is needed to process contact form submissions, send emails, and store messages in a `contact_messages` table.

### `pages/CreatePost.tsx`
*   **Post Storage:** A backend API endpoint is the primary need, to receive all the form data and create a new record in the `posts` table.
*   **Image Handling:** A dedicated endpoint is needed to receive the uploaded image file, process it, and upload it to a separate cloud storage service.
*   **Drafts & Scheduling:** The backend must be able to handle requests to save a post with a `draft` status or a future `published_at` date.

### `pages/CreatorProfile.tsx`
*   **User & Post Data:** The backend must provide API endpoints to fetch a specific user's profile data and all the posts created by that user, based on the URL handle.
*   **Social Actions:** APIs are critical for handling the "Follow" action by creating/deleting records in a `followers` table.
*   **Saved Content:** A backend API is needed to fetch the posts that the *currently logged-in* user has bookmarked.
*   **Tipping:** Future tipping functionality would require a secure backend integration with a payment processor.

### `pages/CreatorStudio.tsx`
*   **Verdict: Requires Backend (Critically)**
*   **Comprehensive Analytics:** Backend APIs are needed to provide detailed analytics data, including daily stats, traffic sources, audience demographics, and post performance.
*   **Content Management:** The backend needs to provide APIs to manage the creator's content (published, drafts, scheduled) and support actions like deleting drafts and viewing post insights.
*   **Notifications:** A backend system is needed to generate and store user notifications in a `notifications` table.
*   **Goal Tracking:** The backend needs to store and update creator goals and track their progress.

### `pages/Earnings.tsx`
*   **Secure Data Fetching:** The backend must provide a secure endpoint that, for the logged-in user, calculates and returns their available balance, lifetime earnings, and next payout date.
*   **Payout History:** An API is needed to fetch a list of all historical payout records for the authenticated user.
*   **Withdrawal Processing:** A highly secure backend endpoint is required to interface with a payment processor (e.g., Stripe, PayPal) to initiate a withdrawal.
*   **CSV Export:** The backend needs an endpoint to generate and return a CSV file of the user's earnings history.

### `pages/EditProfile.tsx`
*   **Data Fetching:** The backend must provide an API to get the current profile data for the authenticated user to pre-populate the form.
*   **Data Updating:** A secure API endpoint is needed to receive the updated profile information, validate it, and save it to the `users` table.
*   **Profile Photo Upload:** The backend requires an endpoint to handle the upload of a new profile picture.

### `pages/Explore.tsx`
*   **Data Fetching API:** The backend is required to provide a primary endpoint to fetch and display all published posts.
*   **Sorting & Filtering:** This fetch endpoint must support parameters for sorting (by creation date, copy count, etc.) and filtering (by category/tag).
*   **Category Data:** A backend API is needed to supply the list of available categories for the filter chips.

### `pages/Help.tsx`
*   **Search:** A backend API is needed to search and return relevant help articles from a database.
*   **Dynamic Content:** The FAQs should be fetched from a `help_articles` table to be easily updatable.

### `pages/Home.tsx`
*   **"For You" Feed:** Requires a backend recommendation algorithm to generate a personalized feed.
*   **"Following" Feed:** The backend needs to fetch posts from users that the current user follows.

### `pages/Landing.tsx`
*   **"Trending Now" Section:** A backend API is needed to fetch the most popular or trending posts.

### `pages/NotFound.tsx`
*   **Search:** Requires a backend search API to help users find content.
*   **"Popular Staff Picks" Section:** A backend API is needed to fetch curated posts to re-engage the user.

### `pages/NotificationSettings.tsx`
*   **Data Fetching:** The backend must fetch the user's current notification preferences.
*   **Data Updating:** The backend must provide an API to update notification settings in the database.

### `pages/Settings.tsx`
*   **Authentication and User Data:** The backend must provide user data and handle logout.
*   **Active Sessions:** The backend needs to track active user sessions and provide an API to revoke them.
*   **Account Deletion:** A secure backend API is required to handle permanent account deletion.

### `pages/PostDetail.tsx`
*   **Data Fetching:** The backend must provide an API to fetch the full details of a single post and its creator.
*   **Core Monetization Event:** A secure API is needed to record the "copy" action, which is essential for calculating creator earnings.
*   **Social Actions:** Backend APIs are needed to handle saving and liking posts.
*   **Recommendations:** The backend needs to provide an API that returns a list of similar posts based on the current post's tags or category.

### `pages/Search.tsx`
*   **Core Search API:** A backend API is needed to perform a full-text search across `posts` and `users` tables.
*   **Advanced Filtering and Sorting:** The API must support filtering by AI model, category, and aspect ratio, as well as sorting by relevance, copy count, like count, and creation date.
*   **Search History:** The backend needs to store and retrieve user search history, requiring a new `search_history` table.
*   **Category Data:** An API is needed to fetch the list of available categories for filter options.

### `pages/PrivacySettings.tsx`
*   **Data Fetching:** The backend must provide an API to fetch the user's current privacy settings.
*   **Data Updating:** An API is needed to update the user's privacy settings in the database.

### `pages/Profile.tsx`
*   **User Data:** The backend must provide the data for the authenticated user, including profile information and follower/following counts.
*   **User's Posts:** An API is needed to fetch all posts created by the user.
*   **Saved Posts:** An API is needed to fetch all posts saved by the user.
*   **Authentication:** The page relies on the backend for access control and logout functionality.

---

## Phase 1: Core Content & Users

The first and most critical part of the backend is to manage the posts and the users who create them.

### `posts` Table Schema

This table will store all the information related to a post made by a creator.

**Note on Image Handling:** We will need a separate cloud storage solution (like Firebase Storage, AWS S3, etc.) to handle image uploads. The `posts` table will store a reference to the image's path in that storage service, not a direct URL.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `INTEGER` | Primary Key, Auto-Incrementing | Unique identifier for each post. |
| `creator_id`| `INTEGER` | Foreign Key (references `users.id`) | The user who created this post. |
| `title` | `TEXT` | Not Null | The main title of the post. |
| `description`| `TEXT` | | Optional longer description for the post. |
| `image_path` | `TEXT` | Not Null | The path to the uploaded image in cloud storage. |
| `prompt_text`| `TEXT` | Not Null | The secret prompt text to be revealed. |
| `tags` | `TEXT` | | Comma-separated list of tags for searching. |
| `model_tag` | `TEXT` | | The AI model used (e.g., "Midjourney v6"). |
| `status` | `TEXT` | Not Null, Default: 'draft' | The current state of the post (`draft`, `published`, `scheduled`). |
| `copies_count`| `INTEGER` | Not Null, Default: 0 | Tracks how many times the prompt has been copied. |
| `likes_count`| `INTEGER` | Not Null, Default: 0 | Tracks the number of likes on the post. |
| `published_at`| `DATETIME`| | The specific date and time a post is scheduled to go live. |
| `created_at` | `DATETIME`| Not Null, Default: CURRENT_TIMESTAMP | Timestamp for when the post was created. |
| `updated_at` | `DATETIME`| Not Null, Default: CURRENT_TIMESTAMP | Timestamp for the last time the post was updated. |

### `users` Table Schema

This table will store information about the users of the platform, both creators and consumers.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `INTEGER` | Primary Key, Auto-Incrementing | Unique identifier for each user. |
| `handle` | `TEXT` | Not Null, Unique | The user's public username (e.g., "@username"). |
| `email` | `TEXT` | Not Null, Unique | The user's email address, used for login and notifications. |
| `bio` | `TEXT` | | A short user biography. |
| `avatar_color` | `TEXT` | | The background color for the user's avatar. |
| `is_creator` | `BOOLEAN` | Not Null, Default: false | Flag to indicate if the user is part of the creator program. |
| `created_at` | `DATETIME`| Not Null, Default: CURRENT_TIMESTAMP | Timestamp for when the user account was created. |

## Phase 2: Monetization & Social Features

### `prompt_copies` Table Schema

This is a critical table for tracking the core monetization event of the application. An entry is created here every time a user copies a prompt.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `INTEGER` | Primary Key, Auto-Incrementing | Unique identifier for each copy event. |
| `user_id` | `INTEGER` | Foreign Key (references `users.id`) | The user who performed the copy action. |
| `post_id` | `INTEGER` | Foreign Key (references `posts.id`) | The post that was copied. |
| `creator_id`| `INTEGER` | Foreign Key (references `users.id`) | The creator of the post, for easier earnings calculation. |
| `revenue_generated` | `DECIMAL`| Not Null | The amount of ad revenue generated by this specific event. |
| `created_at` | `DATETIME`| Not Null, Default: CURRENT_TIMESTAMP | Timestamp for when the prompt was copied. |

### `likes` Table Schema

This table creates a many-to-many relationship between users and posts to track likes.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `user_id` | `INTEGER` | Foreign Key (references `users.id`) | The user who liked the post. |
| `post_id` | `INTEGER` | Foreign Key (references `posts.id`) | The post that was liked. |
| `created_at`| `DATETIME`| Not Null, Default: CURRENT_TIMESTAMP | Timestamp for when the like was created. |

### `saved_posts` Table Schema

This table tracks which posts a user has saved or bookmarked for later.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `user_id` | `INTEGER` | Foreign Key (references `users.id`) | The user who saved the post. |
| `post_id` | `INTEGER` | Foreign Key (references `posts.id`) | The post that was saved. |
| `created_at`| `DATETIME`| Not Null, Default: CURRENT_TIMESTAMP | Timestamp for when the post was saved. |

### `followers` Table Schema

This table creates a many-to-many relationship between users to track who is following whom.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `follower_id`| `INTEGER` | Foreign Key (references `users.id`) | The user who is initiating the follow. |
| `following_id`| `INTEGER` | Foreign Key (references `users.id`) | The user who is being followed. |
| `created_at`| `DATETIME`| Not Null, Default: CURRENT_TIMESTAMP | Timestamp for when the follow relationship was created. |

### `payouts` Table Schema

This table tracks the history of payouts made to creators.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `INTEGER` | Primary Key, Auto-Incrementing | Unique identifier for each payout. |
| `creator_id`| `INTEGER` | Foreign Key (references `users.id`) | The creator who is receiving the payout. |
| `amount` | `DECIMAL`| Not Null | The total amount of the payout. |
| `status` | `TEXT` | Not Null | The current status of the payout (e.g., 'pending', 'paid', 'failed'). |
| `payout_date`| `DATETIME`| | The date the payout was processed. |
| `created_at` | `DATETIME`| Not Null, Default: CURRENT_TIMESTAMP | Timestamp for when the payout was initiated. |

## Phase 3: Settings & Support

### `sessions` Table Schema

This table tracks active user sessions for security purposes.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `INTEGER` | Primary Key, Auto-Incrementing | Unique identifier for each session. |
| `user_id` | `INTEGER` | Foreign Key (references `users.id`) | The user this session belongs to. |
| `token` | `TEXT` | Not Null, Unique | The session token. |
| `device_info`| `TEXT` | | Information about the device (e.g., browser, OS). |
| `ip_address` | `TEXT` | | The IP address where the session originated. |
| `last_activity`| `DATETIME`| Not Null, Default: CURRENT_TIMESTAMP | The last time the session was active. |

### `help_articles` Table Schema

This table stores the content for the Help Center and FAQ sections.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `INTEGER` | Primary Key, Auto-Incrementing | Unique identifier for each article. |
| `title` | `TEXT` | Not Null | The title of the help article. |
| `content` | `TEXT` | Not Null | The full content of the help article. |
| `category` | `TEXT` | | The category of the article (e.g., 'Account', 'Billing'). |
| `created_at` | `DATETIME`| Not Null, Default: CURRENT_TIMESTAMP | Timestamp for when the article was created. |
| `updated_at` | `DATETIME`| Not Null, Default: CURRENT_TIMESTAMP | Timestamp for the last time the article was updated. |

### `search_history` Table Schema

This table stores the search queries made by users.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `INTEGER` | Primary Key, Auto-Incrementing | Unique identifier for each search entry. |
| `user_id` | `INTEGER` | Foreign Key (references `users.id`) | The user who made the search. |
| `query` | `TEXT` | Not Null | The search query text. |
| `created_at`| `DATETIME`| Not Null, Default: CURRENT_TIMESTAMP | Timestamp for when the search was made. |

### `job_postings` Table Schema

This table stores job openings for the careers page.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `INTEGER` | Primary Key, Auto-Incrementing | Unique identifier for each job posting. |
| `title` | `TEXT` | Not Null | The title of the job. |
| `department` | `TEXT` | Not Null | The department for the job (e.g., 'Engineering', 'Design'). |
| `job_type` | `TEXT` | Not Null | The type of employment (e.g., 'Full-time', 'Contract'). |
| `location` | `TEXT` | Not Null | The location of the job. |
| `description`| `TEXT` | Not Null | The full job description. |
| `created_at` | `DATETIME`| Not Null, Default: CURRENT_TIMESTAMP | Timestamp for when the job posting was created. |

### `contact_messages` Table Schema

This table stores messages submitted through the contact form.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `INTEGER` | Primary Key, Auto-Incrementing | Unique identifier for each message. |
| `name` | `TEXT` | Not Null | The name of the person who submitted the message. |
| `email` | `TEXT` | Not Null | The email of the person who submitted the message. |
| `message` | `TEXT` | Not Null | The content of the message. |
| `created_at` | `DATETIME`| Not Null, Default: CURRENT_TIMESTAMP | Timestamp for when the message was submitted. |

### `notifications` Table Schema

This table stores notifications for users.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `INTEGER` | Primary Key, Auto-Incrementing | Unique identifier for each notification. |
| `user_id` | `INTEGER` | Foreign Key (references `users.id`) | The user who should receive the notification. |
| `type` | `TEXT` | Not Null | The type of notification (e.g., 'like', 'copy', 'follow', 'system'). |
| `actor_id` | `INTEGER` | Foreign Key (references `users.id`) | The user who triggered the notification (if applicable). |
| `post_id` | `INTEGER` | Foreign Key (references `posts.id`) | The post related to the notification (if applicable). |
| `is_read` | `BOOLEAN` | Not Null, Default: false | Whether the user has read the notification. |
| `created_at` | `DATETIME`| Not Null, Default: CURRENT_TIMESTAMP | Timestamp for when the notification was created. |
