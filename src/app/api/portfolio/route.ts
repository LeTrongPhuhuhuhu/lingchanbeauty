import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const items = await prisma.portfolioItem.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ success: true, items });
  } catch (error) {
    console.error("[PORTFOLIO_GET]", error);
    return NextResponse.json({ success: false, message: "Lỗi tải portfolio" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, description, afterImageUrl } = body;

    const item = await prisma.portfolioItem.create({
      data: {
        title,
        description,
        afterImageUrl,
      }
    });

    return NextResponse.json({ success: true, item });
  } catch (error) {
    console.error("[PORTFOLIO_POST]", error);
    return NextResponse.json({ success: false, message: "Lỗi tạo portfolio" }, { status: 500 });
  }
}
