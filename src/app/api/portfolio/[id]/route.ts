import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { title, description, afterImageUrl } = body;

    const item = await prisma.portfolioItem.update({
      where: { id },
      data: {
        title,
        description,
        afterImageUrl,
      }
    });

    return NextResponse.json({ success: true, item });
  } catch (error) {
    console.error("[PORTFOLIO_PUT]", error);
    return NextResponse.json({ success: false, message: "Lỗi cập nhật portfolio" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await prisma.portfolioItem.delete({
      where: { id }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[PORTFOLIO_DELETE]", error);
    return NextResponse.json({ success: false, message: "Lỗi xóa portfolio" }, { status: 500 });
  }
}
