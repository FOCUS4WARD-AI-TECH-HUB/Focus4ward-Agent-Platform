import { NextResponse } from "next/server";
import { getConsoleIdentity } from "@/lib/identity";
import { requireServerEnvironment } from "@/lib/environment";

export async function GET(_request: Request, { params }: { params: Promise<{ provider: string }> }) {
  const { provider } = await params;
  if (!['google-drive', 'zoom'].includes(provider)) return NextResponse.json({ message: 'Unsupported connector provider' }, { status: 404 });
  const identity = await getConsoleIdentity();
  const response = await fetch(new URL(`/v1/connections/${provider}/authorize`, requireServerEnvironment('API_BASE_URL')), {
    headers: { authorization: `Bearer ${identity.accessToken}`, accept: 'application/json' }, cache: 'no-store',
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok || typeof body.authorizationUrl !== 'string') {
    return NextResponse.json({ message: typeof body.message === 'string' ? body.message : 'Unable to start connector authorization.' }, { status: response.status || 502 });
  }
  return NextResponse.redirect(body.authorizationUrl);
}
