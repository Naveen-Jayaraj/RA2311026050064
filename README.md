# Campus Notification System

This repository contains the complete implementation of the campus notification system, including both the backend services and the frontend user interface. The system is designed to deliver real-time updates regarding placements, results, and campus events, prioritizing the most critical information.

## Project Structure

The project is divided into several main components:

- **frontend/**: The user interface, built with Next.js and Material UI. It features a dark mode design, a main notification feed, and a priority inbox with filtering capabilities.
- **notification_service/**: The backend service that processes incoming notifications and serves them to the frontend.
- **logging_middleware/**: A custom logging setup used across the backend to track application state and errors cleanly.

## Backend Architecture

The backend handles incoming data streams and sorts notifications based on priority. 

Key technical decisions:
- **Min-Heap Priority Queue**: We use a min-heap to efficiently maintain the top notifications. This avoids the performance overhead of sorting the entire dataset every time a new notification arrives.
- **Dynamic Endpoints**: The API allows the client to request a specific number of top notifications, defaulting to a safe limit if none is provided.
- **Environment Configuration**: Sensitive data like API tokens are managed through a central environment file to keep the codebase secure.

## Frontend Architecture

The frontend is a React application built using the Next.js App Router.

Key features include:
- **Local State Tracking**: We use local storage to keep track of which notifications a user has read. This reduces the load on the backend API while still providing a clear visual distinction between read and unread items.
- **Priority Inbox**: Users can filter the highest-priority notifications and adjust how many they want to see using a slider control.
- **Skeleton Loading**: To improve the perceived performance, the app displays skeleton placeholders while data is fetching instead of a blank screen.

## Getting Started

### Prerequisites
- Node.js installed on your machine.
- Environment variables configured. Create a `.env` file in the root directory based on your specific requirements.

### Running the Application

1. **Install backend dependencies**:
   Run `npm install` in the root directory.

2. **Start the backend server**:
   Run `npx ts-node app.ts` or your configured start script to launch the notification service.

3. **Install frontend dependencies**:
   Navigate to the `frontend/` directory and run `npm install`.

4. **Start the frontend application**:
   Inside the `frontend/` directory, run `npm run dev` to start the Next.js development server. The application will be available in your browser.

## Documentation

For a more detailed breakdown of the design choices and implementation steps, please review the `notification_system_design.md` file included in this repository.
