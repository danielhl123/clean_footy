
'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useParams } from 'next/navigation';
import { ArrowLeft, ExternalLink, ShieldCheck, Tv, AlertTriangle, Loader2 } from 'lucide-react';
import Link from 'next/link';
import type { Stream } from '@/lib/scraper';

export default function MatchPage() {
    const params = useParams();
    const searchParams = useSearchParams();
    const url = searchParams.get('url');
    const title = searchParams.get('title');
    const id = params.id;

    const [streams, setStreams] = useState<Stream[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!url) return;

        const fetchStreams = async () => {
            setLoading(true);
            setError('');
            try {
                const res = await fetch(`/api/streams?url=${encodeURIComponent(url)}`);
                const data = await res.json();
                if (data.error) throw new Error(data.error);
                setStreams(data.streams);
            } catch (err) {
                console.error('Failed to fetch streams', err);
                setError('Failed to load streams. The match might not have started yet.');
            } finally {
                setLoading(false);
            }
        };

        fetchStreams();
    }, [url]);

    if (!url) {
        return (
            <div className="container-custom py-20 text-center">
                <h2 className="text-xl text-red-500">Invalid Match URL</h2>
                <Link href="/" className="text-blue-400 underline mt-4 inline-block">Go Back</Link>
            </div>
        );
    }

    return (
        <div className="container-custom py-4">
            <Link href="/" className="inline-flex items-center text-sm text-[#007bff] hover:text-white transition-colors mb-4">
                <ArrowLeft size={16} className="mr-2" />
                Back to Matches
            </Link>

            <div className="mb-4">
                <h1 className="text-xl md:text-2xl font-bold text-white mb-2">{title || `Match ${id}`}</h1>
            </div>

            {loading ? (
                <div className="py-20 text-center">
                    <Loader2 size={40} className="animate-spin mx-auto mb-4 text-[#007bff]" />
                    <p className="text-neutral-400">Loading streams...</p>
                </div>
            ) : error ? (
                <div className="p-4 bg-red-900/20 border border-red-900 rounded text-center">
                    <AlertTriangle className="mx-auto mb-2 text-red-500" size={24} />
                    <p className="text-red-400">{error}</p>
                </div>
            ) : streams.length === 0 ? (
                <div className="text-center py-10 text-neutral-400 border border-[#333] p-8 rounded">
                    <p>No streams found. Check back closer to kick-off.</p>
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-[#333]">
                                <th className="p-3 text-white font-bold text-sm uppercase">Channel</th>
                                <th className="p-3 text-white font-bold text-sm uppercase text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {streams.map((stream, index) => (
                                <tr
                                    key={stream.id}
                                    className={`${index % 2 === 0 ? 'bg-[#1a1a1a]' : 'bg-[#121212]'} hover:bg-[#252525] border-b border-[#333] transition-colors`}
                                >
                                    <td className="p-3 text-white">
                                        <div className="font-bold">{stream.channel}</div>
                                        {/* Defaulting to English/HD tags for simulation as we don't scrape them yet */}
                                        <div className="flex gap-2 mt-1">
                                            <span className="text-[10px] bg-[#28a745] text-white px-1 rounded">English</span>
                                            <span className="text-[10px] bg-[#dc3545] text-white px-1 rounded">HD</span>
                                        </div>
                                    </td>
                                    <td className="p-3 text-right">
                                        <a
                                            href={stream.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn btn-primary text-xs uppercase font-bold tracking-wider px-6 py-2"
                                        >
                                            Platinum
                                        </a>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            <div className="mt-8 p-4 border border-[#333] rounded bg-[#1a1a1a]">
                <p className="text-xs text-neutral-500 text-center">
                    Disclaimer: These links are external. We verify they exist but do not control the content or ads on the destination page itself.
                </p>
            </div>
        </div>
    );
}
