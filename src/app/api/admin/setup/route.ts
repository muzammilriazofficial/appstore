import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const { email, key } = await req.json();
  const setupKey = process.env.ADMIN_SETUP_KEY;

  if (!setupKey || key !== setupKey) {
    return NextResponse.json({ error: "Invalid setup key" }, { status: 403 });
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

  const existing = await prisma.admin.findUnique({ where: { id: user.id } });
  if (existing) return NextResponse.json({ error: "Already an admin" }, { status: 409 });

  await prisma.admin.create({ data: { id: user.id } });
  return NextResponse.json({ success: true, message: `${email} is now an admin` });
}
