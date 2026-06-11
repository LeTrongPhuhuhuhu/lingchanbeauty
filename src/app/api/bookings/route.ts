import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const bookings = await prisma.booking.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ success: true, bookings });
  } catch (error) {
    console.error("[BOOKINGS_FETCH_ERROR]", error);
    return NextResponse.json(
      { success: false, message: "Không thể lấy dữ liệu đặt lịch." },
      { status: 500 }
    );
  }
}
