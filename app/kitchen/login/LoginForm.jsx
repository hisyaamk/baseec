"use client";

import { useState } from "react";
import { Button } from "../_markas/Button";
import { Input } from "../_markas/Input";

export default function LoginForm() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(null);

  async function signIn(event) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const password = new FormData(form).get("password");
    setPending(true);
    setError(null);

    try {
      const response = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (response.ok) {
        window.location.replace("/kitchen/project");
        return;
      }
      const data = await response.json().catch(() => null);
      setError({
        message: data?.error || "Could not sign in. Try again.",
        field: response.status === 401,
      });
      if (response.status === 401) form.elements.namedItem("password").focus();
    } catch {
      setError({ message: "Could not connect. Try again." });
    }
    setPending(false);
  }

  return (
    <form method="post" onSubmit={signIn} className="grid gap-4 rounded-[28px] bg-surface p-5 sm:p-6">
      <Input
        id="admin-password"
        name="password"
        label="Admin password"
        type="password"
        autoComplete="current-password"
        enterKeyHint="go"
        className="h-12! border-faint! text-base! aria-invalid:border-danger!"
        error={error?.field ? error.message : undefined}
        onChange={() => {
          if (error?.field) setError(null);
        }}
        required
      />
      {error && !error.field && (
        <p className="text-sm text-danger" role="alert">{error.message}</p>
      )}
      <Button type="submit" size="lg" className="rounded-full!" disabled={pending}>
        {pending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
