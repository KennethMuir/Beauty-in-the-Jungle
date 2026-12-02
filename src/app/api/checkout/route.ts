import { NextResponse } from "next/server";

// Checkout is intentionally a safe integration boundary.
// Connect and verify a payment provider server-side before accepting live orders.
export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json({ error: "Your basket is empty." }, { status: 400 });
    }
    return NextResponse.json({
      status: "not_configured",
      message: "Checkout is not live yet. Configure a payment provider and order database before launch."
    }, { status: 501 });
  } catch {
    return NextResponse.json({ error: "Invalid checkout request." }, { status: 400 });
  }
}
