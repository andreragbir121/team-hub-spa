# Team Hub SPA

Team Hub SPA is a React single‑page application built as a capstone project for the **Apulia Solutions Tech Programme**. The application demonstrates modern React development practices including routing, hooks, component composition, authentication flows, database integration, and live deployment.

---

## 🚀 Features

- **React Router v6** navigation using `createBrowserRouter` and `RouterProvider`
- Persistent root layout with navigation
- Dynamic routes for individual team member profiles
- URL‑based searching using query parameters
- Nested dashboard routes with protected access
- Simulated authentication with login and logout
- Reusable certificate cards with visual status indicators
- Custom React hook to calculate certificate validity
- Supabase integration for real database reads and writes
- Live deployment with environment variable configuration

---

## 🧠 Key Concepts Demonstrated

- Dynamic routing with URL parameters
- Nested layouts with `<Outlet />`
- Protected routes and redirect handling
- Custom hooks with `useMemo`
- State management with `useState` and `useEffect`
- Async data fetching and error handling
- Separation of concerns between UI, logic, and data
- Environment‑based configuration for production

---

## 🗄 Database Integration

The app connects to a **Supabase Postgres database** to fetch and manage team members and their certifications. Data previously hardcoded is replaced with live queries, including relational joins. Authenticated users can add new team members through a protected dashboard form, demonstrating both read and write operations.

---

## 🛠 Tech Stack

- React
- React Router DOM v6
- Vite
- Supabase
- JavaScript (ES6+)
- CSS

---

## 📦 Setup Instructions

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
