import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const requester = await prisma.admin.findUnique({ where: { id: user.id } });
  if (!requester) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { userId } = await req.json();
  if (!userId) return NextResponse.json({ error: "Missing userId" }, { status: 400 });
  if (userId === user.id) return NextResponse.json({ error: "Cannot demote yourself" }, { status: 400 });

  await prisma.admin.delete({ where: { id: userId } }).catch(() => {});
  return NextResponse.json({ success: true });
}
