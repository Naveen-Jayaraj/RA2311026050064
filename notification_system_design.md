# Stage 1: Notification System Design & Approach

Our campus notification system is built to provide students with real-time, relevant updates about Placements, Results, and Events. We have prioritized showing the most important information first, while keeping the application secure, observable, and easy to maintain.

Here is a simple breakdown of the approach taken:

## 1. Priority Inbox (Sorting Logic)
Not all notifications are equally important. We built a priority system to ensure critical updates are seen first:
- **Placement** notifications are the highest priority (Priority Level 3).
- **Result** notifications are medium priority (Priority Level 2).
- **Event** notifications are standard priority (Priority Level 1).

When notifications are fetched, they are automatically sorted based on this priority. If two notifications have the same priority, the newest one (based on the timestamp) is shown first.

## 2. Dynamic Notification Limits
Users or frontend interfaces might want to see a different number of top notifications. Instead of hardcoding a limit of 10, the API endpoint is dynamic.
- The endpoint `/notifications?n=15` fetches the top 15 notifications.
- If no number is provided, it safely defaults to showing the top 10.

## 3. Secure Token Management
Instead of leaving sensitive API keys and Bearer tokens scattered or hardcoded throughout the code, we use a `.env` file. This means:
- The token is stored securely in one central place.
- Updating the token when it expires is as simple as changing one line in the `.env` file, and both the notification service and the logger will automatically use the new token.

## 4. Comprehensive Logging Middleware
To ensure the application is highly observable and easy to debug, we implemented a custom, reusable `Log` function.
- It tracks the entire lifecycle of the application, including when the server starts up, every incoming HTTP request, and whenever data is successfully fetched or fails.
- Logs are categorized strictly by `stack` (backend), `level` (info/error), and `package` (config, middleware, utils) to keep tracking structured and easy to search.

## 5. Efficiently Maintaining Top 'N' Notifications (Streaming Data)
As new notifications continuously come in, re-sorting the entire list of notifications (`O(K log K)` time) every time a new one arrives is extremely inefficient. 

To maintain the top `N` notifications efficiently, the optimal approach is to use a **Min-Heap (Priority Queue)** data structure of size `N`:
1. **Initialize**: Insert the first `N` notifications into a Min-Heap. The heap is ordered by priority and timestamp, so the *least* important notification of the top `N` sits at the root (the "minimum").
2. **Process Incoming**: When a new notification arrives, compare it to the root of the Min-Heap.
3. **Update**: If the new notification is more important or newer than the root, we remove the root and insert the new notification. If it's less important, we simply discard it.
4. **Performance**: Since the heap size is capped at `N` (e.g., 10), inserting a new element takes `O(log N)` time. For `N=10`, `log(10)` is essentially a constant `O(1)` time complexity. This makes processing continuous incoming streams incredibly fast and memory-efficient compared to storing and sorting everything.

---

# Stage 2: Frontend Implementation

For the second stage, we focused on building a clean, modern, and highly responsive user interface to consume the backend API. We used **Next.js (React)** paired with **Material UI** to create a premium experience. 

Here is how we approached the frontend features:

## 1. Premium Dark Mode Interface
We designed the app with a sleek Dark Mode by default. Instead of a flat, plain look, we added subtle "glassmorphism" effects to the navigation bar (meaning it blurs the content behind it as you scroll) and used color-coded badges to make it instantly clear what type of notification you're looking at (e.g., orange for placements, green for results).

## 2. Dedicated Priority Inbox
We built a separate page specifically for the most important updates. On this page, users aren't just stuck with the top 10 notifications. We added:
- A smooth **slider** that lets users dynamically choose exactly how many top notifications they want to see (from 5 up to 50).
- A **dropdown filter** that lets users instantly narrow down the list to only show "Placement", "Result", or "Event" updates. 

## 3. Smart "New vs. Read" Tracking
To avoid cluttering the screen and to help users keep track of what they haven't seen yet, we implemented a tracking system directly in the browser. 
- When a new notification arrives, it has a bright blue border and a gently pulsing **"New"** badge to grab attention. 
- Once a user clicks on it, the app remembers that it has been viewed. The "New" badge disappears, and the notification card gently dims itself. This naturally guides the user's eyes toward the unread items without removing the old ones completely. 

## 4. Smooth Animations and Layout
Whenever notifications load, they fade in sequentially rather than appearing all at once, creating a polished feel. While data is being fetched from the server, we show structural "skeleton" loaders instead of a basic spinning circle, so the user knows exactly what kind of content is about to appear. The entire layout seamlessly adapts to mobile screens.