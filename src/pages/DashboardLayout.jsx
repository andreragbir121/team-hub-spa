import { Link, Outlet } from "react-router-dom";

export default function DashboardLayout() {
  return (
    <div class="dash-layout">
      <div class = "dash-nav">
        <h3>Dashboard</h3>
        <Link to="/dashboard">Overview</Link><br />
        <Link to="/dashboard/team">Team Stats</Link><br />
        <Link to="/dashboard/settings">Settings</Link>
      </div>

      <section>
        <Outlet />
      </section>
    </div>
  );
}

