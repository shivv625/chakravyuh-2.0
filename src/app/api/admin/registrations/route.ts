import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import { getRegistrationsCollection, isMongoConfigured } from '@/lib/mongodb';
import { isValidSameOrigin } from '@/lib/rateLimit';

export async function GET() {
  try {
    const authenticated = await isAdminAuthenticated();
    if (!authenticated) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized. Please log in.' },
        { status: 401 }
      );
    }

    if (!isMongoConfigured()) {
      return NextResponse.json({
        success: true,
        mongoConfigured: false,
        registrations: [],
        stats: {
          totalTeams: 0,
          totalParticipants: 0,
          confirmedPayments: 0,
          totalRevenueInr: 0,
          byPS: {},
        },
      });
    }

    const col = await getRegistrationsCollection();
    const docs = await col
      .find({}, { projection: { _id: 0 } })
      .sort({ createdAt: -1 })
      .toArray();

    let totalParticipants = 0;
    let confirmedPayments = 0;
    let totalRevenueInr = 0;
    const byPS: Record<string, number> = {};

    for (const doc of docs) {
      totalParticipants += Number(doc.teamSize || 0);
      if (doc.paymentStatus === 'CONFIRMED') {
        confirmedPayments += 1;
        totalRevenueInr += Number(doc.amountInr || 0);
      }
      const code = doc.problemStatementCode || doc.problemStatementId;
      byPS[code] = (byPS[code] || 0) + 1;
    }

    return NextResponse.json(
      {
        success: true,
        mongoConfigured: true,
        registrations: docs,
        stats: {
          totalTeams: docs.length,
          totalParticipants,
          confirmedPayments,
          totalRevenueInr: Number(totalRevenueInr.toFixed(2)),
          byPS,
        },
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (error) {
    console.error('Admin registrations fetch error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to load registrations from MongoDB Atlas.' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    if (!isValidSameOrigin(request)) {
      return NextResponse.json({ success: false, error: 'Cross-origin request rejected.' }, { status: 403 });
    }

    const authenticated = await isAdminAuthenticated();
    if (!authenticated) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    if (!isMongoConfigured()) {
      return NextResponse.json(
        { success: false, error: 'MongoDB Atlas is not configured.' },
        { status: 400 }
      );
    }

    const { searchParams } = new URL(request.url);
    const teamId = searchParams.get('teamId')?.trim();
    if (!teamId || !/^[A-Za-z0-9_-]{3,32}$/.test(teamId)) {
      return NextResponse.json(
        { success: false, error: 'Missing or invalid teamId query parameter.' },
        { status: 400 }
      );
    }

    const col = await getRegistrationsCollection();
    const res = await col.deleteOne({ teamId });

    return NextResponse.json({
      success: true,
      deletedCount: res.deletedCount,
    });
  } catch (error) {
    console.error('Admin delete error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete record.' },
      { status: 500 }
    );
  }
}
