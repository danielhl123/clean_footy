
'use client';

import { useEffect, useState } from 'react';
import { RefreshCw, PlayCircle, Loader2 } from 'lucide-react';
import Link from 'next/link';
import type { Match } from '@/lib/scraper';

export default function Home() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMatches = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/matches');
      const data = await res.json();
      setMatches(data.matches);
    } catch (error) {
      console.error('Failed to fetch matches', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMatches();
  }, []);

  return (
    <div className="container-custom py-4">
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#333]">
        <h2 className="text-xl font-bold uppercase text-white">Live & Upcoming Matches</h2>
        <button
          onClick={fetchMatches}
          className="btn btn-primary flex items-center gap-1"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          <span>Refresh</span>
        </button>
      </div>

      {loading && matches.length === 0 ? (
        <div className="flex justify-center py-10">
          <Loader2 size={30} className="animate-spin text-white" />
        </div>
      ) : matches.length === 0 ? (
        <div className="text-center py-10 text-neutral-400">
          <p>No matches found.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {matches.map((match) => (
            <Link
              key={match.id}
              href={`/match/${match.id}?url=${encodeURIComponent(match.url)}&title=${encodeURIComponent(match.title)}`}
              className="block bg-[#1a1a1a] hover:bg-[#252525] border border-[#333] p-3 transition-colors no-underline group"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-[#007bff] group-hover:text-[#0056b3] text-base md:text-lg mb-1">
                    {match.title}
                  </h3>
                  <div className="text-sm text-neutral-400">
                    <span className="bg-red-600/20 text-red-500 px-2 py-0.5 rounded text-xs uppercase font-bold mr-2">
                      {(match.time || '').includes(':') ? 'Live/Upcoming' : match.time}
                    </span>
                  </div>
                </div>
                <div className="hidden md:block">
                  <span className="btn btn-danger text-xs px-3 py-1 rounded-full">
                    Live Streams
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
