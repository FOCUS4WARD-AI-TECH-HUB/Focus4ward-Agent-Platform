import { NextResponse, type NextRequest } from "next/server";

export function GET(request: NextRequest) {
  if (
    process.env.CONSOLE_AUTH_MODE !== "test" ||
    !["test", "ci"].includes(process.env.DEPLOYMENT_ENV ?? "")
  ) {
    return new NextResponse(null, { status: 404 });
  }
  const response = NextResponse.redirect(
    new URL("/test-auth/sign-in", request.url),
  );
  response.cookies.delete("f4w_test_identity");
  return response;
}
