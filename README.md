# DevDash: Team Velocity Dashboard

A modern, centralized dashboard designed to help engineering teams track their performance by integrating data from **Jira** and **GitHub**. It provides a real-time overview of active sprints, pull request status, and development velocity.

![Dashboard Preview](https://via.placeholder.com/1200x600?text=DevDash+Preview)

## 🚀 Features

- **KPI Overview**: Instant visibility into Active Sprints, Open PRs, Blockers, and Team Velocity.
- **Velocity Tracking**: Visual charts tracking commits and ticket completion over time.
- **Activity Feed**: Real-time stream of team actions (merged PRs, ticket transitions).
- **Responsive Design**: Built with a mobile-first approach using Tailwind CSS.
- **Modular Architecture**: Ready to connect with real Jira and GitHub APIs.

## 🛠 Tech Stack

- **Framework**: [SvelteKit](https://kit.svelte.dev/) (TypeScript)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Package Manager**: pnpm

## 📦 Getting Started

### Prerequisites
- Node.js (v18+)
- pnpm (`npm install -g pnpm`)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/ofebles/dashboard-jira-github.git
   cd dashboard-jira-github
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Start the development server:
   ```bash
   pnpm dev -- --open
   ```

## 🔮 Roadmap

- [ ] Connect to real Jira API (OAuth 2.0).
- [ ] Connect to GitHub API (Octokit).
- [ ] Add authentication (Auth.js).
- [ ] Dark mode toggle.

## 📄 License

This project is licensed under the MIT License.
