import fs from "fs/promises";
import path from "path";
import { Redis } from "@upstash/redis";

// Vercel functions have a read-only filesystem (only /tmp is writable), so when the
// Upstash integration is present we keep state in Redis; local dev keeps the JSON
// files in ./data. Same load/save interface either way.
const dir = path.join(process.cwd(), "data");
const useRedis = !!(process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL);
let kv: ReturnType<typeof Redis.fromEnv> | null = null;
const redis = () => (kv ??= Redis.fromEnv());

export async function load<T>(name: string, fallback: T): Promise<T> {
  if (useRedis) {
    try {
      const raw = await redis().get(name);
      if (raw === null || raw === undefined) return fallback;
      // Upstash Redis client auto-deserializes JSON responses (parseResponse ->
      // JSON.parse). If raw is already an object/array/number, return it directly.
      // Only JSON.parse when raw is still a string (e.g. a plain string value).
      if (typeof raw !== "string") return raw as T;
      try {
        return JSON.parse(raw);
      } catch {
        return fallback;
      }
    } catch (e) {
      console.error(`load ${name} failed:`, e instanceof Error ? e.message : String(e));
      return fallback;
    }
  }
  try {
    return JSON.parse(await fs.readFile(path.join(dir, name + ".json"), "utf8"));
  } catch {
    return fallback;
  }
}

export async function save<T>(name: string, value: T): Promise<void> {
  if (useRedis) {
    await redis().set(name, value);
    return;
  }
  try {
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(dir, name + ".json"), JSON.stringify(value));
  } catch (e) {
    console.error(
      `save ${name} failed (${(e as NodeJS.ErrnoException).code ?? (e as Error).message}): ./data is read-only on Vercel — ` +
      "install the Upstash integration so UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN are set"
    );
    throw e;
  }
}
