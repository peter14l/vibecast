# VibeCast 🎙️✨

VibeCast is a modern developer tool that automatically drafts engaging, platform-tailored social media updates (such as Twitter/X or LinkedIn posts) from your git commits and developer "vibes." 

Through the VibeCast Developer Console, you can review, live-edit, and approve generated drafts to share your building journey seamlessly with your audience.

---

## Features

- **Automatic Draft Generation:** Connects git commits and manual developer vibes to write tailored updates.
- **Developer Draft Console:** A sleek, interactive web interface to view, edit, and publish queued posts.
- **Status Filtering:** Keep track of your draft pipeline under three main states: *Queued Drafts*, *Published*, and *Failed*.
- **Vibe Integration:** Provide context to the AI (e.g., "excited about performance gains" or "frustrated but got it working") to dictate the tone of your posts.

---

## Tech Stack

- **Frontend:** React (v19) powered by Vite
- **Styling:** Custom Vanilla CSS for rich, responsive, and lightweight layout
- **Development Tooling:** ESLint, npm packages

---

## Getting Started

### 1. Installation

Clone this repository and install the dependencies:

```bash
git clone https://github.com/peter14l/vibecast.git
cd vibecast
npm install
```

### 2. Run the Development Server

Start the local Vite development server:

```bash
npm run dev
```

Open your browser and navigate to the local address displayed (typically `http://localhost:5173`).

### 3. Setup API Server and Key

1. Go to the **Settings** view in the application.
2. Enter your VibeCast API Key to connect your account.
3. Configure the local server URL (defaults to `http://localhost:3000` where the VibeCast daemon/server runs).

---

## Architecture & Code Structure

- [src/App.jsx](file:///C:/Users/peter/vibecast/src/App.jsx): Main layout router handling view state (`landing`, `dashboard`, `settings`).
- [src/layouts/Dashboard.jsx](file:///C:/Users/peter/vibecast/src/layouts/Dashboard.jsx): The Developer Draft Console UI, handling fetch request to the server, draft editing, and approval submissions.
- [src/layouts/FeatureGrid.jsx](file:///C:/Users/peter/vibecast/src/layouts/FeatureGrid.jsx): Landing page features highlight.
- [src/layouts/PricingTable.jsx](file:///C:/Users/peter/vibecast/src/layouts/PricingTable.jsx): Subscription and tier options.
- [src/styles/](file:///C:/Users/peter/vibecast/src/styles/): Contains CSS files styling the main layout, landing page, console, and utility tokens.
