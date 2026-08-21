import { NextResponse, type NextRequest } from "next/server";
import { CONSOLE_ROLES } from "@/lib/identity";

export function GET(request: NextRequest) {
  if (
    process.env.CONSOLE_AUTH_MODE !== "test" ||
    !["test", "ci"].includes(process.env.DEPLOYMENT_ENV ?? "")
  ) {
    return new NextResponse(null, { status: 404 });
  }
  const role = request.nextUrl.searchParams.get("role");
  if (!role || !(CONSOLE_ROLES as readonly string[]).includes(role)) {
    return new NextResponse("Invalid test role", { status: 400 });
  }
  const requestedReturnTo = request.nextUrl.searchParams.get("returnTo");
  const returnTo =
    requestedReturnTo?.startsWith("/") && !requestedReturnTo.startsWith("//")
      ? requestedReturnTo
      : "/overview";
  const response = NextResponse.redirect(new URL(returnTo, request.url));
  response.cookies.set("f4w_test_identity", role, {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    path: "/",
    maxAge: 60 * 60,
  });
  return response;
}
