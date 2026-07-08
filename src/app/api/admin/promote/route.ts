import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const requester = await prisma.admin.findUnique({ where: { id: user.id } });
  if (!requester) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { email } = await req.json();
  if (!email) return NextResponse.json({ error: "Missing email" }, { status: 400 });

  const target = await prisma.user.findUnique({ where: { email } });
  if (!target) return NextResponse.json({ error: "User not found" }, { status: 404 });

  const existing = await prisma.admin.findUnique({ where: { id: target.id } });
  if (existing) return NextResponse.json({ error: "Already an admin" }, { status: 409 });

  await prisma.admin.create({ data: { id: target.id } });
  return NextResponse.json({ success: true });
}
