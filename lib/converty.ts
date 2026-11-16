import { load, save } from "./store.ts";
import type { ConvertyOrder, Store } from "./label.ts";

const PARTNER = "https://partner.converty.shop"; // /oauth2/*
const API = "https://api.converty.shop"; // /api/v1/*
export const SCOPES = "read-orders read-stores read-hooks create-hooks";
export const redirectUri = () => `${process.env.APP_URL}/api/auth/callback`;

export function authorizeUrl(state: string) {
  const q = new URLSearchParams({
    response_type: "code",
    client_id: process.env.CONVERTY_CLIENT_ID ?? "",
    redirect_uri: redirectUri(),
    scope: SCOPES,
    state,
  });
  return `${PARTNER}/oauth2/authorize?${q}`;
}

export interface Tokens {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
  obtainedAt: number;
}

export interface ConvertyApiOrder {
  _id: string;
  reference: string | number;
  createdAt: string;
  status?: string | null;
  printed?: boolean | null;
  currencyCode?: string | null;
  barcode?: string | null;
  isOnline?: boolean | null;
  paidAmount?: number | null;
  exchange?: boolean | null;
  customer?: ConvertyOrder["customer"];
  total?: ConvertyOrder["total"];
  cart?: ConvertyOrder["cart"];
}

interface ConvertyOrdersResponse {
  count: number;
  data: ConvertyApiOrder[];
}

interface ConvertyStoreResponse {
  data: Store;
}

async function tokenCall(body: Record<string, string>) {
  const params: Record<string, string> = {
    client_id: process.env.CONVERTY_CLIENT_ID ?? "",
    client_secret: process.env.CONVERTY_CLIENT_SECRET ?? "",
    ...body,
  };
  const r = await fetch(`${PARTNER}/oauth2/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(params),
  });
  if (!r.ok) throw new Error(`token ${r.status}: ${await r.text()}`);
  return (await r.json()) as Tokens;
}

export async function exchangeCode(code: string) {
  // RFC 6749 §4.1.3: redirect_uri must be echoed exactly as sent to /authorize,
  // otherwise the server treats the code as invalid.
  const t = await tokenCall({
    grant_type: "authorization_code",
    code,
    redirect_uri: redirectUri(),
  });
  await save("tokens", { ...t, obtainedAt: Date.now() });
}

async function refresh(old: Tokens) {
  const t = await tokenCall({
    grant_type: "refresh_token",
    refresh_token: old.refresh_token,
  });
  // the refresh token stays the same; keep the stored one
  const next: Tokens = {
    ...old,
    ...t,
    refresh_token: old.refresh_token,
    obtainedAt: Date.now(),
  };
  await save("tokens", next);
  return next;
}

export const isConnected = async () => !!(await load("tokens", null));

export async function api(path: string, init: RequestInit = {}): Promise<any> {
  let tokens = await load<Tokens | null>("tokens", null);
  if (!tokens) throw new Error("Not connected to Converty");
  const expiresAt = tokens.obtainedAt + (tokens.expires_in || 0) * 1000;
  if (Date.now() > expiresAt - 3600_000) tokens = await refresh(tokens);

  const call = (t: Tokens) =>
    fetch(API + path, {
      ...init,
      headers: {
        ...init.headers,
        Authorization: `Bearer ${t.access_token}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });
  let r = await call(tokens);
  if (r.status === 401) r = await call(await refresh(tokens));
  if (!r.ok) throw new Error(`${path} -> ${r.status}: ${await r.text()}`);
  return r.json();
}

export const getStore = async (): Promise<Store> => {
  const cached = await load<Store | null>("store", null);
  if (cached) return cached;
  const res = (await api("/api/v1/stores/me")) as ConvertyStoreResponse;
  await save("store", res.data);
  return res.data;
};

// GET /orders is limited to 20 calls/hour/store: fetch big pages, cache on disk,
// and keep the cache fresh through the order.create / order.update webhooks.
export async function syncOrders(maxPages = 5) {
  const byId: Record<string, ConvertyApiOrder> = {}; // fresh cache — stale orders not in the API response are dropped
  let page = 1,
    total = Infinity;
  while (page <= maxPages && (page - 1) * 200 < total) {
    const res = (await api(
      `/api/v1/orders?page=${page}&limit=200`,
    )) as ConvertyOrdersResponse;
    total = res.count;
    for (const o of res.data) byId[o._id] = o;
    page++;
  }
  await save("orders", byId);
  await save("meta", { syncedAt: Date.now() });
  return Object.keys(byId).length;
}

export async function upsertOrder(order: ConvertyApiOrder) {
  const byId = await load<Record<string, ConvertyApiOrder>>("orders", {});
  byId[order._id] = order;
  await save("orders", byId);
}

// Fresh copy for printing (60 req/min). Unpaid orders are not returned individually -> fall back to cache.
export async function freshOrder(id: string, cached: ConvertyApiOrder | null) {
  try {
    const res = await api(`/api/v1/orders/${id}`) as { data: ConvertyApiOrder };
    return res.data;
  } catch {
    return cached;
  }
}

export async function subscribeHooks() {
  const base = process.env.APP_URL;
  if (!base || base.includes("localhost")) return; // webhooks need a public URL
  for (const event of ["order.create", "order.update"]) {
    try {
      await api("/api/v1/hooks/subscribe", {
        method: "POST",
        body: JSON.stringify({ targetUrl: `${base}/api/webhooks`, event }),
      });
    } catch (e) {
      console.error("subscribe", event, e instanceof Error ? e.message : String(e));
    }
  }
}
