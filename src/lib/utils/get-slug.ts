import { headers } from "next/headers";

/**
 * Reads the store slug set by middleware from the x-store-slug header.
 * Falls back to NEXT_PUBLIC_STORE_SLUG for local dev.
 */
export async function getSlug(): Promise<string> {
  const headersList = await headers();
  return (
    headersList.get("x-store-slug") ??
    process.env.NEXT_PUBLIC_STORE_SLUG ??
    "demo"
  );
}
