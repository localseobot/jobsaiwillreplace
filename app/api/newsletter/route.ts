import { NextRequest, NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";

// Postgres error code for a unique constraint violation.
const UNIQUE_VIOLATION = "23505";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    const { error } = await getSupabase()
      .from("newsletter_subscribers")
      .insert({ email });

    if (error) {
      if (error.code === UNIQUE_VIOLATION) {
        return NextResponse.json({ message: "Already subscribed" });
      }
      console.error("Newsletter insert error:", error);
      return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
    }

    return NextResponse.json({ message: "Subscribed" });
  } catch (error) {
    console.error("Newsletter signup error:", error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
