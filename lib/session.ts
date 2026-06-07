import { SignJWT, jwtVerify } from "jose";

/**
 * Session helpers built on `jose` (Edge-runtime safe, so they work in
 * middleware.ts as well as server components/actions).
 */

const COOKIE_NAME = "rr_session";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

export type SessionPayload = {
  userId: number;
  email: string;
  name: string;
  role: string;
};

function getSecretKey(): Uint8Array {
  let secret = process.env.AUTH_SECRET;
  if (!secret && process.env.LOCAL_DB === "1") {
    // Fixed dev-only secret so offline local testing needs zero config.
    secret = "rang-ravish-local-dev-secret-do-not-use-in-production";
  }
  if (!secret) {
    throw new Error("AUTH_SECRET is not set. Add it to .env.local.");
  }
  return new TextEncoder().encode(secret);
}

export async function createSessionToken(payload: SessionPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE_SECONDS}s`)
    .sign(getSecretKey());
}

export async function verifySessionToken(
  token: string | undefined,
): Promise<SessionPayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    return {
      userId: payload.userId as number,
      email: payload.email as string,
      name: payload.name as string,
      role: payload.role as string,
    };
  } catch {
    return null;
  }
}

export const sessionCookie = {
  name: COOKIE_NAME,
  maxAge: MAX_AGE_SECONDS,
  options: {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
  },
};
