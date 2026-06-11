import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const services = await prisma.service.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ success: true, services });
  } catch (error) {
    console.error("[SERVICES_GET]", error);
    return NextResponse.json({ success: false, message: "Lỗi tải dịch vụ" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, description, price, durationMinutes, category, imageUrl, isActive } = body;

    const service = await prisma.service.create({
      data: {
        name,
        description,
        price: Number(price),
        durationMinutes: Number(durationMinutes),
        category,
        imageUrl,
        isActive: isActive !== undefined ? isActive : true,
      }
    });

    return NextResponse.json({ success: true, service });
  } catch (error) {
    console.error("[SERVICES_POST]", error);
    return NextResponse.json({ success: false, message: "Lỗi tạo dịch vụ" }, { status: 500 });
  }
}
