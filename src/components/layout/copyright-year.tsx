import { cacheLife } from "next/cache";

/** Current year, computed in a cached scope so it works with Cache Components prerendering. */
export async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
