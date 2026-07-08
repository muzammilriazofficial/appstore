import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const reviews = await prisma.review.findMany({
    where: { appId: id },
    orderBy: { createdAt: "desc" },
    include: { user: { select: { name: true, email: true } } },
  });
  return NextResponse.json(reviews);
}

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const { userId, rating, comment } = await req.json();

  if (!userId || !rating || rating < 1 || rating > 5) {
    return NextResponse.json({ error: "Invalid rating" }, { status: 400 });
  }

  const existing = await prisma.review.findUnique({
    where: { appId_userId: { appId: id, userId } },
  });
  if (existing) {
    return NextResponse.json({ error: "Already reviewed" }, { status: 409 });
  }

  const review = await prisma.review.create({
    data: { appId: id, userId, rating, comment },
    include: { user: { select: { name: true, email: true } } },
  });

  const agg = await prisma.review.aggregate({
    where: { appId: id },
    _avg: { rating: true },
  });
  await prisma.appSubmission.update({
    where: { id },
    data: { rating: Math.round((agg._avg.rating || 0) * 10) / 10 },
  });

  return NextResponse.json(review, { status: 201 });
}
