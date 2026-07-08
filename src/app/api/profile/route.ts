import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";

export async function PUT(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { name, avatarUrl } = await req.json();

  const updates: any = {};
  if (name !== undefined) updates.name = name;
  if (avatarUrl !== undefined) updates.avatarUrl = avatarUrl;

  await prisma.user.upsert({
    where: { id: user.id },
    update: updates,
    create: {
      id: user.id,
      email: user.email!,
      name: name || user.email?.split("@")[0],
      avatarUrl: avatarUrl || null,
    },
  });

  const metadata: any = {};
  if (name !== undefined) metadata.name = name;
  if (avatarUrl !== undefined) metadata.avatar_url = avatarUrl;

  await supabase.auth.updateUser({ data: metadata });

  return NextResponse.json({ success: true });
}
