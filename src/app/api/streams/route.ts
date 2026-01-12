
import { NextResponse } from 'next/server';
import { getStreams } from '@/lib/scraper';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const url = searchParams.get('url');

    if (!url) {
        return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    const streams = await getStreams(url);
    return NextResponse.json({ streams });
}
