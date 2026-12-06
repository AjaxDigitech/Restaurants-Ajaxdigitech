import crypto from "node:crypto";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

export type SubmissionStatus = "new" | "called";

export interface CallSubmission {
  id: string;
  name: string;
  phone: string;
  restaurantName: string;
  location: string;
  preferredTime: string;
  notes: string;
  status: SubmissionStatus;
  createdAt: string;
}

const REDIS_LIST_KEY = "ajax:restaurants:call_submissions";

function getRedisConfig(): { url: string; token: string } | null {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    return { url: url.replace(/\/$/, ""), token };
  }
  return null;
}

export function getStorageMode(): "redis" | "local" {
  return getRedisConfig() ? "redis" : "local";
}

function getLocalFilePath(): string {
  if (process.env.VERCEL) {
    return path.join(os.tmpdir(), "ajax-restaurants-submissions.json");
  }
  return path.join(process.cwd(), ".data", "submissions.json");
}

async function readLocalSubmissions(): Promise<CallSubmission[]> {
  const filePath = getLocalFilePath();
  try {
    const raw = await fs.readFile(filePath, "utf8");
    const parsed = JSON.parse(raw) as CallSubmission[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeLocalSubmissions(items: CallSubmission[]): Promise<void> {
  const filePath = getLocalFilePath();
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(items, null, 2), "utf8");
}

async function redisCommand(
  config: { url: string; token: string },
  command: (string | number)[],
): Promise<unknown> {
  const res = await fetch(config.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Redis REST error: ${res.status}`);
  }
  const data = (await res.json()) as { result?: unknown };
  return data.result;
}

export async function listSubmissions(): Promise<CallSubmission[]> {
  const redis = getRedisConfig();
  if (redis) {
    const result = await redisCommand(redis, ["LRANGE", REDIS_LIST_KEY, 0, -1]);
    if (!Array.isArray(result)) return [];
    return result
      .map((entry) => {
        try {
          return JSON.parse(String(entry)) as CallSubmission;
        } catch {
          return null;
        }
      })
      .filter((item): item is CallSubmission => item !== null);
  }

  return readLocalSubmissions();
}

export async function saveSubmission(
  input: Omit<CallSubmission, "id" | "status" | "createdAt">,
): Promise<CallSubmission> {
  const record: CallSubmission = {
    id: crypto.randomUUID(),
    ...input,
    status: "new",
    createdAt: new Date().toISOString(),
  };

  const redis = getRedisConfig();
  if (redis) {
    await redisCommand(redis, ["LPUSH", REDIS_LIST_KEY, JSON.stringify(record)]);
    return record;
  }

  const existing = await readLocalSubmissions();
  await writeLocalSubmissions([record, ...existing]);
  return record;
}

export async function updateSubmissionStatus(
  id: string,
  status: SubmissionStatus,
): Promise<CallSubmission | null> {
  const redis = getRedisConfig();
  if (redis) {
    const items = await listSubmissions();
    const index = items.findIndex((item) => item.id === id);
    if (index === -1) return null;
    const updated: CallSubmission = { ...items[index], status };
    await redisCommand(redis, ["LSET", REDIS_LIST_KEY, index, JSON.stringify(updated)]);
    return updated;
  }

  const items = await readLocalSubmissions();
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) return null;
  const updated: CallSubmission = { ...items[index], status };
  items[index] = updated;
  await writeLocalSubmissions(items);
  return updated;
}
