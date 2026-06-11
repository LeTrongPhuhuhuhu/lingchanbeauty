import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await prisma.businessSetting.delete({
      where: { id }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[SETTINGS_DELETE]", error);
    return NextResponse.json({ success: false, message: "Lỗi xóa cấu hình" }, { status: 500 });
  }
}
