import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const { adminId, action, targetId, details } = await req.json();
  if (!adminId || !action) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }
  const log = await prisma.adminLog.create({
    data: { adminId, action, targetId, details },
  });
  return NextResponse.json(log, { status: 201 });
}

export async function GET() {
  const logs = await prisma.adminLog.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
    include: { admin: { include: { user: { select: { email: true } } } } },
  });
  return NextResponse.json(logs);
}
