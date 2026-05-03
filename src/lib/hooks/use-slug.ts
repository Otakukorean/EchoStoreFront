"use client";

/**
 * Returns the store slug from the subdomain.
 * In production: extracted from window.location.hostname (e.g. "my-store.echo.com" → "my-store")
 * In local dev: falls back to NEXT_PUBLIC_STORE_SLUG env var.
 */
export function useSlug(): string {
  if (typeof window !== "undefined") {
    const hostname = window.location.hostname;
    const parts = hostname.split(".");

    // slug.echo.com  → 3+ parts
    // chads.localhost → 2 parts, last is "localhost"
    if (parts.length >= 3) {
      return parts[0];
    }
    if (parts.length === 2 && parts[1] === "localhost") {
      return parts[0];
    }
  }
  // Local dev fallback
  return process.env.NEXT_PUBLIC_STORE_SLUG ?? "demo";
}
