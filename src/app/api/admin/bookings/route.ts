import { NextRequest, NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth/auth";
import { listBookingsPaginated } from "@/lib/google-sheets/repository";
import { toAdminView } from "@/types/booking";

export async function GET(req: NextRequest) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const page = Number(req.nextUrl.searchParams.get("page") || "1") || 1;
    const pageSize = Number(req.nextUrl.searchParams.get("pageSize") || "50") || 50;
    const status = req.nextUrl.searchParams.get("status") || undefined;
    const q = req.nextUrl.searchParams.get("q") || undefined;
    const result = await listBookingsPaginated(page, pageSize, { status, q });

    return NextResponse.json(
      {
        bookings: result.items.map(toAdminView),
        pagination: {
          total: result.total,
          page: result.page,
          pageSize: result.pageSize,
          totalPages: result.totalPages,
        },
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[GET /api/admin/bookings] error:", err instanceof Error ? err.message : "unknown");
    return NextResponse.json({ error: "Failed to load bookings" }, { status: 500 });
  }
}
