import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { name, description, price, durationMinutes, category, imageUrl, isActive } = body;

    const service = await prisma.service.update({
      where: { id },
      data: {
        name,
        description,
        price: Number(price),
        durationMinutes: Number(durationMinutes),
        category,
        imageUrl,
        isActive,
      }
    });

    return NextResponse.json({ success: true, service });
  } catch (error) {
    console.error("[SERVICES_PUT]", error);
    return NextResponse.json({ success: false, message: "Lỗi cập nhật dịch vụ" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await prisma.service.delete({
      where: { id }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[SERVICES_DELETE]", error);
    return NextResponse.json({ success: false, message: "Lỗi xóa dịch vụ" }, { status: 500 });
  }
}
