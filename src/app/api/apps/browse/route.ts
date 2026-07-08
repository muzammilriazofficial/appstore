import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const q = url.searchParams.get("q") || "";
  const sort = url.searchParams.get("sort") || "newest";
  const category = url.searchParams.get("category") || "";
  const page = Math.max(1, parseInt(url.searchParams.get("page") || "1"));
  const limit = Math.min(50, Math.max(1, parseInt(url.searchParams.get("limit") || "12")));

  const where: any = { status: "approved" };

  if (q) {
    where.OR = [
      { name: { contains: q, mode: "insensitive" } },
      { description: { contains: q, mode: "insensitive" } },
      { developer: { contains: q, mode: "insensitive" } },
    ];
  }

  if (category) {
    where.category = category;
  }

  const orderBy: any =
    sort === "popular"
      ? { installs: "desc" }
      : sort === "rating"
        ? { rating: "desc" }
        : { createdAt: "desc" };

  const [apps, total] = await Promise.all([
    prisma.appSubmission.findMany({
      where,
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.appSubmission.count({ where }),
  ]);

  return NextResponse.json({
    apps,
    total,
    page,
    totalPages: Math.ceil(total / limit),
  });
}
