import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json();
    const { name, phone, cccd, service, date, notes, facePhotoName } = payload;

    if (!name || !phone || !cccd || !service || !date || !facePhotoName) {
      return NextResponse.json(
        { success: false, message: "Vui lòng cung cấp đầy đủ thông tin đặt lịch." },
        { status: 400 }
      );
    }

    // Attempt to find serviceId by name
    const serviceRecord = await prisma.service.findFirst({
      where: { name: service }
    });

    const booking = await prisma.booking.create({
      data: {
        name,
        phone,
        cccd,
        serviceName: service,
        serviceId: serviceRecord?.id || null,
        date,
        notes: notes || "",
        facePhotoName,
      },
    });

    return NextResponse.json({
      success: true,
      booking,
      message: "Yêu cầu đặt lịch đã được tiếp nhận và lưu vào database.",
    });
  } catch (error) {
    console.error("[BOOKING_ERROR]", error);
    return NextResponse.json(
      { success: false, message: "Không thể xử lý yêu cầu đặt lịch." },
      { status: 500 }
    );
  }
}
