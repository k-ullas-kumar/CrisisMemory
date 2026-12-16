# CrisisMemory - Institutional Knowledge Preservation System

A web-based knowledge management platform designed to prevent the loss of valuable institutional knowledge due to employee turnover, student graduation, team changes and unexpected organizational disruptions.

## Screenshots

### Login Page
![Login Page](Loginpage.png)

### Dashboard
![Dashboard](Dashboard.png)

## Problem Statement

Institutions lose critical knowledge when people leave — project experiences, technical solutions, emergency procedures, and operational know-how walk out the door. CrisisMemory solves this by providing a centralized platform to record, organize, preserve, and retrieve institutional knowledge.

## Features

### Core Modules
- **Dashboard** — Overview of institutional knowledge with stats, alerts, and recent activity
- **Knowledge Vault** — Centralized repository to store and organize knowledge articles with categories, tags, and version history
- **Incident Management** — Record problems, root causes, solutions, prevention steps, and full incident timelines
- **Smart Search (Ask Institutional Memory)** — Natural-language search across all knowledge, incidents, and handovers
- **Smart Handover** — Digital handover system for transferring responsibilities, tasks, and knowledge
- **Knowledge Connection Map** — Interactive visualization of relationships between knowledge, incidents, and handovers
- **Analytics Dashboard** — Charts and metrics for knowledge gaps, contributions, and incident trends
- **Admin Panel** — User management, content moderation, and role-based access control

### Key Highlights
- **Ask Institutional Memory** — Search using natural-language questions
- **Crisis Timeline** — Understand how previous problems were handled
- **Smart Handover** — Preserve knowledge when members leave
- **Knowledge Connection Map** — Visually connect related information
- **Outdated Knowledge Detection** — Identify information that needs updating
- **Contribution Scoring** — Gamification to encourage knowledge sharing

## Tech Stack

| Technology | Usage |
|---|---|
| ReactJS 19 | Frontend framework |
| Vite | Build tool |
| Tailwind CSS v4 | Styling |
| React Router v7 | Client-side routing |
| Recharts | Data visualization / charts |
| Lucide React | Icon library |
| LocalStorage | Data persistence |

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/k-ullas-kumar/CrisisMemory.git

# Navigate to the project
cd CrisisMemory

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Demo Accounts

| Name | Email | Role |
|---|---|---|
| Arjun Mehta | arjun@college.edu | Admin |
| Priya Sharma | priya@college.edu | Team Lead |
| Rahul Verma | rahul@college.edu | Member |
| Sneha Patel | sneha@college.edu | Member |
| Vikram Singh | vikram@college.edu | Team Lead |

**Password:** Any 4+ characters (e.g., `admin`)

## Project Structure

```
CrisisMemory/
├── public/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── Badge.jsx      # Status/category badges
│   │   ├── Layout.jsx     # App layout with sidebar
│   │   ├── Modal.jsx      # Reusable modal dialog
│   │   ├── Sidebar.jsx    # Navigation sidebar
│   │   └── StatCard.jsx   # Dashboard stat cards
│   ├── context/
│   │   └── AppContext.jsx  # Global state management
│   ├── data/
│   │   └── seedData.js     # Sample data and constants
│   ├── pages/
│   │   ├── AdminPanel.jsx     # Admin management panel
│   │   ├── Analytics.jsx      # Analytics dashboard
│   │   ├── Dashboard.jsx      # Main dashboard
│   │   ├── Handover.jsx       # Handover management
│   │   ├── Incidents.jsx      # Incident tracking
│   │   ├── KnowledgeMap.jsx   # Knowledge connection map
│   │   ├── KnowledgeVault.jsx # Knowledge articles
│   │   ├── Login.jsx          # Authentication page
│   │   └── SmartSearch.jsx    # Institutional memory search
│   ├── App.jsx            # App routes
│   ├── index.css          # Global styles
│   └── main.jsx           # Entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Real-World Use Case

**Scenario:** College website crashes during admission registration.

1. IT team documents the incident — cause, troubleshooting steps, and solution
2. CrisisMemory stores the incident with tags, timeline, and responsible members
3. When the team graduates, their knowledge remains accessible
4. The next team searches "College website registration failure"
5. They find the previous incident report and follow the documented process

**Knowledge successfully transferred!**

## Build for Production

```bash
npm run build
```

Output will be in the `dist/` directory.

## License

This project is created for educational purposes as a ReactJS mini project.
