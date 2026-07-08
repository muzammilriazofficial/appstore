import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const { userId } = (await req.json().catch(() => ({}))) as { userId?: string };

  await prisma.appSubmission.update({
    where: { id },
    data: { installs: { increment: 1 } },
  });

  await prisma.installEvent.create({
    data: { appId: id, userId: userId || null },
  });

  return NextResponse.json({ success: true });
}
