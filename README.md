# Pastebin Lite

A secure, ephemeral pastebin application built for sharing code snippets with expiration and view limits.

## Overview

This project is a modern implementation of a text sharing service. It focuses on privacy and ephemeral data, allowing users to share content that automatically destroys itself after a set time or number of views.

**Live Demo:**  https://pastebin-lite-ruby-pi.vercel.app/

## Tech Stack

-   **Framework:** Next.js 15 (App Router)
-   **Database:** MongoDB (via Mongoose)
-   **Styling:** Tailwind CSS + Framer Motion
-   **Language:** TypeScript

## Features

-   **Ephemeral Storage:** Set pastes to expire after a specific duration (TTL).
-   **View Limiting:** "Burn after reading" functionality (e.g., delete after 1 view).
-   **Secure Persistence:** Uses MongoDB to ensure data survives server restarts and cold starts.
-   **Responsive UI:** Clean, modern interface designed for all devices.

## Getting Started

Follow these steps to run the project locally:

1.  **Clone and Install**
    ```bash
    git clone <your-repo-url>
    cd pastebin-lite
    npm install
    ```

2.  **Environment Setup**
    Create a `.env.local` file in the root directory:
    ```env
    MONGODB_URI=your_mongodb_connection_string
    NEXT_PUBLIC_BASE_URL=http://localhost:3000
    TEST_MODE=0
    ```

3.  **Run Development Server**
    ```bash
    npm run dev
    ```
    The app will be available at [http://localhost:3000](http://localhost:3000).

## Persistence & Design

This application uses **MongoDB** as its persistence layer. We chose a document database to flexibly handle paste metadata (expiration, view counts) and scalable storage requirements.

The application is deployed on Vercel, ensuring high availability and global edge caching for static assets.
