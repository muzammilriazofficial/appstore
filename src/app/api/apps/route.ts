import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";

export async function GET(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const url = new URL(req.url);
  const all = url.searchParams.get("all") === "true";

  const apps = await prisma.appSubmission.findMany({
    where: all ? {} : { userId: user.id },
    include: { user: { select: { email: true } } },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(apps);
}

export async function POST(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { name, slug, description, longDescription, icon, category, screenshots, fileUrl, fileSize, website, price, developer, version } = body;

  if (!name || !slug || !description || !category) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  try {
    const app = await prisma.appSubmission.create({
      data: {
        userId: user.id,
        name,
        slug,
        description,
        longDescription,
        icon,
        category,
        screenshots,
        fileUrl,
        fileSize: fileSize ? parseInt(fileSize) : 0,
        website,
        price: price ? parseFloat(price) : 0,
        developer,
        version: version || "1.0.0",
        status: "pending",
      },
    });
    return NextResponse.json(app);
  } catch (e: any) {
    if (e.code === "P2002") {
      return NextResponse.json({ error: "Slug already exists" }, { status: 409 });
    }
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
