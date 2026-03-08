import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const country = searchParams.get('country');
    const type = searchParams.get('type');
    const tag = searchParams.get('tag');
    const minDays = searchParams.get('minDays');
    const maxDays = searchParams.get('maxDays');

    const where: Record<string, unknown> = {
      active: true,
    };

    if (country) {
      where.countries = { has: country };
    }

    if (type) {
      where.categories = { has: type };
    }

    if (tag) {
      where.tags = { has: tag };
    }

    if (minDays) {
      where.days = { ...(where.days as object || {}), gte: parseInt(minDays, 10) };
    }

    if (maxDays) {
      where.days = { ...(where.days as object || {}), lte: parseInt(maxDays, 10) };
    }

    const tours = await prisma.tour.findMany({
      where,
      include: {
        pricingTiers: {
          where: { active: true },
          orderBy: { groupSize: 'asc' },
        },
        highlights: {
          orderBy: { sortOrder: 'asc' },
        },
      },
      orderBy: { sortOrder: 'asc' },
    });

    return NextResponse.json(tours);
  } catch (error) {
    console.error('Error fetching tours:', error);
    return NextResponse.json(
      { error: 'Failed to fetch tours' },
      { status: 500 }
    );
  }
}
