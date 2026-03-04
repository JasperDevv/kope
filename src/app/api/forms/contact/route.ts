import { NextResponse } from "next/server";

import {
  checkContactRateLimit,
  normalizeContactPayload,
  sendContactEmail,
} from "@/lib/forms";

async function getRequestPayload(request: Request) {
  const contentType = request.headers.get("content-type") || "";

  if (contentType.includes("application/json")) {
    return (await request.json()) as Record<string, unknown>;
  }

  const formData = await request.formData();
  return Object.fromEntries(formData.entries());
}

export async function POST(request: Request) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for");
    const identifier = forwardedFor?.split(",")[0]?.trim() || "unknown";

    if (!checkContactRateLimit(identifier)) {
      return NextResponse.json(
        { ok: false, error: "Too many requests" },
        { status: 429 },
      );
    }

    const rawPayload = await getRequestPayload(request);
    const submission = normalizeContactPayload(rawPayload);

    if (submission.company) {
      return NextResponse.json({ ok: true });
    }

    await sendContactEmail(submission);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { ok: false, error: "Unable to submit the form" },
      { status: 400 },
    );
  }
}
