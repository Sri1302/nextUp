import { NextResponse, type NextRequest } from "next/server";

// One canonical host: www.askfans.online -> askfans.online. Sign-in cookies are per host,
// so starting on www and returning to the bare domain would lose them.
export function middleware(req: NextRequest) {
  const host = req.headers.get("host") ?? "";
  if (!host.startsWith("www.")) return NextResponse.next();
  const url = req.nextUrl.clone();
  url.host = host.slice(4);
  url.port = "";
  return NextResponse.redirect(url, 308);
}

export const config = { matcher: "/((?!_next/static|_next/image|favicon.ico).*)" };
