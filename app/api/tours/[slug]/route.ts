import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

    const tour = await prisma.tour.findUnique({
      where: {
        slug,
        active: true,
      },
      include: {
        itineraryDays: {
          orderBy: { dayNumber: 'asc' },
        },
        inclusions: {
          orderBy: { sortOrder: 'asc' },
        },
        highlights: {
          orderBy: { sortOrder: 'asc' },
        },
        pricingTiers: {
          where: { active: true },
          orderBy: { groupSize: 'asc' },
        },
        images: {
          orderBy: { sortOrder: 'asc' },
        },
      },
    });

    if (!tour) {
      return NextResponse.json(
        { error: 'Tour not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(tour);
  } catch (error) {
    console.error('Error fetching tour:', error);
    return NextResponse.json(
      { error: 'Failed to fetch tour' },
      { status: 500 }
    );
  }
}
