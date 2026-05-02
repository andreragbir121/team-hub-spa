import { redirect } from "react-router-dom";

export let isAuthenticated = false;
export let userRole = "user";

export function login(role = "user") {
  isAuthenticated = true;
  userRole = role;
}

export function logout() {
  isAuthenticated = false;
  userRole = "user";
}

export function requireAuth({ request }) {
  if (!isAuthenticated) {
    const url = new URL(request.url);
    throw redirect(`/login?from=${url.pathname}`);
  }
  return null;
}

/**
 * Admin-only guard
 */
export function requireAdmin() {
  if (!isAuthenticated) {
    throw redirect("/login");
  }

  if (userRole !== "admin") {
    throw redirect("/unauthorized");
  }

  return null;
}