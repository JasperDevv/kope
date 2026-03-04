import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const host = request.headers.get("host");

  if (host === "kope.ai") {
    const url = request.nextUrl.clone();
    url.hostname = "www.kope.ai";
    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|webflow/).*)"],
};
