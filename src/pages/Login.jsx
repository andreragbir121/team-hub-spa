import { useNavigate, useSearchParams } from "react-router-dom";
import { login } from "../auth";

export default function Login() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const from = searchParams.get("from") || "/";

  function handleLogin(role) {
    login(role);
    navigate(from, { replace: true });
  }

  return (
    <div>
      <h2>Login</h2>

      <button onClick={() => handleLogin("user")}>
        Login as User
      </button>

      <br />
      <br />

      <button onClick={() => handleLogin("admin")}>
        Login as Admin
      </button>
    </div>
  );
}
