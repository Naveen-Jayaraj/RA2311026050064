# System Design and Implementation Approach

This document outlines the design decisions and technical steps we took to build the campus notification system. The project was split into two main phases: building the backend architecture and developing the frontend interface.

## Stage 1: Backend Architecture

We needed to build a system that provides students with real-time updates about placements, results, and events. The priority was to make sure the most important information surfaces first, while keeping the application secure and easy to maintain.

Here is how we approached the backend:

### 1. Priority Sorting
Not all notifications have the same urgency. We set up a priority system so critical updates are prioritized:
- Placement updates get the highest priority.
- Result updates get medium priority.
- Standard event announcements get the lowest priority.

When we fetch notifications, they are sorted based on these rules. If two notifications share the same priority, the newer one is shown first.

### 2. Dynamic Limits
Instead of hardcoding the number of notifications sent to the frontend, we made the API endpoint flexible. The client can request `/notifications?n=15` to get the top 15 items. If they do not specify a number, the API safely defaults to returning the top 10.

### 3. Environment Variables
We kept API keys and tokens out of the source code. Instead, we use a central `.env` file. This means if a token expires, we only have to update it in one place, and both the notification service and logging middleware will pick up the change immediately.

### 4. Structured Logging
To make debugging easier, we built a custom logging function. It tracks when the server starts, incoming requests, and whether data fetches succeed or fail. The logs are categorized by level and package, which makes it much easier to search through them if something goes wrong.

### 5. Efficient Data Processing
As notifications come in, resorting the entire list every time is inefficient. To fix this, we used a Min-Heap (Priority Queue) to maintain the top N notifications. 

We insert the first N notifications into the heap. The least important of those sits at the root. When a new notification arrives, we just compare it to the root. If it is more important or newer, we drop the root and add the new one. This keeps the processing time for new incoming data extremely fast and uses very little memory.

---

## Stage 2: Frontend Implementation

For the second phase, we focused on building the user interface. We chose Next.js and React, using Material UI for styling. The goal was to build a clean, functional interface that handles real-time updates efficiently.

Here is a breakdown of the frontend steps:

### 1. Moving to Next.js
We initially started with a standard React setup but moved the project over to Next.js using the App Router. This gave us a better foundation for routing and performance. By separating the client and server components, we could keep the initial page load fast and handle data fetching more cleanly.

### 2. Custom Theming
We set up a custom dark mode theme in Material UI instead of using the default components out of the box. We added features like blurred navigation bars and chose custom fonts. We also used specific colors and layouts so users can instantly tell the difference between a high-priority placement update and a standard event notification.

### 3. Dashboard and Priority Inbox
To keep the screen from getting cluttered, we split the application into two main views. The main dashboard shows everything as a general feed. 

The priority inbox is a separate page just for top-tier updates. On this page, we added a slider so users can choose exactly how many priority notifications they want to see, and a dropdown menu to filter them by category.

### 4. Read Status Tracking
We needed a way to track which notifications a user has already clicked. Instead of sending requests back to the server for read receipts, we used the browser's local storage. 

When a user clicks a notification, its ID is saved locally. The frontend checks incoming data against this local list. Unread notifications get a bright border and a visual indicator. Once clicked, the indicator disappears and the card fades slightly, drawing the user's attention to the newer updates.

### 5. Loading States and UI Polish
To make the application feel more complete, we added skeleton loaders. These show the general shape of the notification cards while data is loading, which looks much better than a standard spinning circle. We also added slight hover effects on the cards so users get immediate visual feedback when interacting with them.