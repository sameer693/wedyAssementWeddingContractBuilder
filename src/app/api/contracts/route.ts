import { NextRequest, NextResponse } from 'next/server';
import { DataStore } from '@/lib/datastore';

function getUserFromSession(request: NextRequest) {
  const sessionCookie = request.cookies.get('session');
  if (!sessionCookie) return null;

  try {
    const sessionData = JSON.parse(Buffer.from(sessionCookie.value, 'base64').toString());
    return DataStore.findUserById(sessionData.userId);
  } catch {
    return null;
  }
}

export async function GET(request: NextRequest) {
  try {
    const user = getUserFromSession(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const contracts = DataStore.getContractsByVendorId(user.id);
    return NextResponse.json({ contracts });
  } catch (error) {
    console.error('Get contracts error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = getUserFromSession(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const contractData = await request.json();
    const newContract = DataStore.createContract({
      ...contractData,
      vendorId: user.id,
      isSigned: false
    });

    return NextResponse.json({ contract: newContract });
  } catch (error) {
    console.error('Create contract error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}