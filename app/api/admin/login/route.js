import { createHmac } from "node:crypto";
import { NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  isAdminConfigured,
  isValidAdminCredentials,
} from "../../../../lib/admin-auth";

export const runtime = "nodejs";

const sessionDurationSeconds = 8 * 60 * 60;

export async function GET() {
  return NextResponse.json({ configured: isAdminConfigured() }, {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      { error: "Admin access is not configured. Set ADMIN_USERNAME and ADMIN_PASSWORD, then restart the app." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  let credentials;
  try {
    credentials = await request.json();
  } catch {
    return NextResponse.json({ error: "Enter your admin username and password." }, { status: 400 });
  }

  const username = String(credentials?.username ?? "");
  const password = String(credentials?.password ?? "");
  if (!isValidAdminCredentials(username, password)) {
    return NextResponse.json(
      { error: "The username or password is incorrect." },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }

  const expiresAt = Date.now() + sessionDurationSeconds * 1000;
  const payload = Buffer.from(JSON.stringify({ username, expiresAt })).toString("base64url");
  const signature = createHmac("sha256", process.env.ADMIN_PASSWORD)
    .update(payload)
    .digest("base64url");
  const response = NextResponse.json({ message: "Signed in successfully." }, {
    headers: { "Cache-Control": "no-store" },
  });

  response.cookies.set(ADMIN_SESSION_COOKIE, `${payload}.${signature}`, {
    httpOnly: true,
    secure: request.nextUrl.protocol === "https:",
    sameSite: "strict",
    path: "/",
    maxAge: sessionDurationSeconds,
  });

  return response;
}
