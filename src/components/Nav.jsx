import { NavLink, useNavigate } from "react-router-dom";
import { isAuthenticated, logout } from "../auth";

export default function Nav() {
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav>
      <NavLink to="/" end>Home</NavLink>
      {" | "}
      <NavLink to="/team">Team</NavLink>
      {" | "}
      <NavLink to="/about">About</NavLink>
      {" | "}
      <NavLink to="/dashboard">Dashboard</NavLink>
      {" | "}

      {!isAuthenticated ? (
        <NavLink to="/login">Login</NavLink>
      ) : (
        <button
          onClick={handleLogout}
          
        >
          Logout
        </button>
      )}
    </nav>
  );
}