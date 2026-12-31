import { NextResponse } from "next/server";
import { fallbackDashboard, getDashboard } from "@/lib/dashboard";

// Homepage polls this on every visit — cache so crawlers/users don't burn Fluid CPU.
export const revalidate = 300;

export async function GET() {
  try {
    const data = await getDashboard();
    return NextResponse.json(
      { success: true, data },
      {
        headers: {
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600",
        },
      },
    );
  } catch {
    return NextResponse.json(
      { success: true, data: fallbackDashboard },
      {
        status: 200,
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=600",
        },
      },
    );
  }
}
