import { timingSafeEqual } from "crypto";
import { createAdminToken, ADMIN_COOKIE } from "@/lib/admin-auth";

/** In-memory brute-force guard: 5 attempts per IP per 15 minutes.
 * Resets on cold start — acceptable since Fluid Compute reuses warm instances
 * for the bursts that matter (a scripted brute-force loop). */
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;
const attempts = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = attempts.get(ip);
  if (!entry || now > entry.resetAt) {
    attempts.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_ATTEMPTS;
}

function safeCompare(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) {
    // still run a comparison of equal length to avoid leaking length via timing
    timingSafeEqual(bufA, bufA);
    return false;
  }
  return timingSafeEqual(bufA, bufB);
}

/** POST { password } → sets httpOnly session cookie on success. */
export async function POST(request: Request) {
  if (!process.env.ADMIN_PASSWORD) {
    return new Response(
      JSON.stringify({ error: "ADMIN_PASSWORD env var not set on server" }),
      { status: 503, headers: { "Content-Type": "application/json" } }
    );
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (isRateLimited(ip)) {
    return new Response(JSON.stringify({ error: "Too many attempts. Try again later." }), {
      status: 429,
      headers: { "Content-Type": "application/json" },
    });
  }

  const { password } = (await request.json()) as { password?: string };
  if (!password || !safeCompare(password, process.env.ADMIN_PASSWORD)) {
    return new Response(JSON.stringify({ error: "Invalid password" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  const token = createAdminToken();
  const cookieValue = `${ADMIN_COOKIE}=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=86400`;

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Set-Cookie": cookieValue,
    },
  });
}
