import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    // Return array of settings instead of a record object
    const settings = await prisma.businessSetting.findMany({
      orderBy: { key: 'asc' }
    });
    return NextResponse.json({ success: true, settings });
  } catch (error) {
    console.error("[SETTINGS_GET]", error);
    return NextResponse.json({ success: false, message: "Lỗi tải cấu hình" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { key, value, description } = body;

    // Single creation/update
    const setting = await prisma.businessSetting.upsert({
      where: { key },
      update: { value, description },
      create: { key, value, description }
    });

    return NextResponse.json({ success: true, setting });
  } catch (error) {
    console.error("[SETTINGS_POST]", error);
    return NextResponse.json({ success: false, message: "Lỗi lưu cấu hình" }, { status: 500 });
  }
}
