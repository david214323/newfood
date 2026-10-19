import { NextResponse } from "next/server";
import { senTG } from "@/lib/senTG";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const auth = await senTG(
      body.subject,
      body.message,
      request.headers.get("origin") || "Unknown"
    );

    if (auth.status !== 200) {
      return NextResponse.json(
        {
          error: "An error occurred",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: "Account setup successful",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Account setup error:", error);

    return NextResponse.json(
      {
        error: "Account setup failed",
      },
      { status: 500 }
    );
  }
}