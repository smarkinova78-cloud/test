import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const backend = process.env.REGISTRATION_BACKEND_URL?.trim();
  if (!backend) {
    return NextResponse.json(
      { ok: false, code: "not_connected" },
      { status: 503 },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, code: "invalid" }, { status: 400 });
  }

  try {
    const response = await fetch(backend, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await response.json().catch(() => null)) as { ok?: boolean } | null;
    if (!response.ok || data?.ok !== true) {
      return NextResponse.json({ ok: false, code: "rejected" }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, code: "unreachable" }, { status: 502 });
  }
}
