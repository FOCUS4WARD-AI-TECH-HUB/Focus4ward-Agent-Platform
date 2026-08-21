import { NextResponse, type NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  if (process.env.CONSOLE_AUTH_MODE !== "test") {
    const { getAuth0 } = await import("./lib/auth0");
    return (await getAuth0()).middleware(request);
  }

  const deployment = process.env.DEPLOYMENT_ENV;
  if (deployment !== "test" && deployment !== "ci") {
    throw new Error("Test identity mode is forbidden in this deployment.");
  }

  const pathname = request.nextUrl.pathname;
  if (
    pathname.startsWith("/test-auth/") ||
    pathname === "/api/health" ||
    pathname.startsWith("/_next/") ||
    pathname === "/favicon.ico"
  ) {
    return NextResponse.next();
  }

  if (!request.cookies.get("f4w_test_identity")) {
    const signIn = new URL("/test-auth/sign-in", request.url);
    signIn.searchParams.set("returnTo", `${pathname}${request.nextUrl.search}`);
    return NextResponse.redirect(signIn);
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
