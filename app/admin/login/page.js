"use client";

import { useEffect, useState } from "react";

export default function AdminLoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [configured, setConfigured] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/admin/login", { cache: "no-store", signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Unable to check admin configuration.");
        const result = await response.json();
        setConfigured(result.configured);
      })
      .catch((requestError) => {
        if (requestError.name !== "AbortError") {
          setError(requestError.message);
        }
      });

    return () => controller.abort();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ username, password }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to sign in.");
      }

      const next = new URLSearchParams(window.location.search).get("next");
      const isAdminDestination = next === "/admin" || next?.startsWith("/admin/");
      const destination = isAdminDestination && !next.startsWith("/admin/login")
        ? next
        : "/admin";
      window.location.assign(destination);
    } catch (submitError) {
      setError(submitError.message || "Unable to sign in.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="admin-login-page">
      <section className="admin-login-card">
        <a className="admin-login-brand" href="/">First Choice <span>Gold</span></a>
        <span className="eyebrow">Admin portal</span>
        <h1>Sign in</h1>
        <p className="admin-login-intro">Sign in to view customer enquiries.</p>

        {configured === false && (
          <div className="admin-login-setup" role="status">
            Admin access needs to be configured on the server. Set <code>ADMIN_USERNAME</code> and <code>ADMIN_PASSWORD</code>, then restart the app.
          </div>
        )}
        {error && <div className="admin-error" role="alert">{error}</div>}

        <form className="admin-login-form" onSubmit={handleSubmit}>
          <label>
            Username
            <input
              type="text"
              name="username"
              autoComplete="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>
          <button
            type="submit"
            className="admin-primary-button"
            disabled={submitting || configured === false}
          >
            {submitting ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <a className="admin-login-back" href="/">← Back to website</a>
      </section>
    </main>
  );
}
