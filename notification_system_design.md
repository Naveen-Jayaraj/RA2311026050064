# Notification System Design & Approach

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