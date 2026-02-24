'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import DestinationCard from '@/components/destinations/DestinationCard';
import DestinationFilters from '@/components/destinations/DestinationFilters';
import TagPill from '@/components/ui/TagPill';
import PillButton from '@/components/ui/PillButton';
import RoundedCard from '@/components/ui/RoundedCard';

const allDestinations = [
  { id: 1, name: 'Everest Base Camp', region: 'Khumbu', difficulty: 'hard' as const, rating: 4.9, reviewCount: 487, pricePerDay: 8500, tags: ['trekking', 'adventure'], trending: true, description: 'The ultimate trekking destination in the world, offering breathtaking views of Everest and Himalayan giants.' },
  { id: 2, name: 'Annapurna Circuit', region: 'Gandaki', difficulty: 'hard' as const, rating: 4.8, reviewCount: 312, pricePerDay: 6200, tags: ['trekking', 'cultural'], description: 'One of the world\'s greatest trekking routes, circling the Annapurna massif through diverse landscapes.' },
  { id: 3, name: 'Pokhara Lakeside', region: 'Gandaki', difficulty: 'easy' as const, rating: 4.7, reviewCount: 892, pricePerDay: 3500, tags: ['leisure', 'adventure'], trending: true, description: 'The adventure capital of Nepal, set beside the serene Phewa Lake with stunning Himalayan views.' },
  { id: 4, name: 'Chitwan Safari', region: 'Bagmati', difficulty: 'easy' as const, rating: 4.6, reviewCount: 634, pricePerDay: 5000, tags: ['wildlife'], description: 'Home to rare one-horned rhinoceros, Bengal tigers and rich biodiversity in the jungle lowlands.' },
  { id: 5, name: 'Kathmandu Heritage', region: 'Bagmati', difficulty: 'easy' as const, rating: 4.5, reviewCount: 1024, pricePerDay: 2800, tags: ['cultural'], description: 'UNESCO World Heritage Sites and ancient temples showcasing Nepal\'s rich cultural history.' },
  { id: 6, name: 'Upper Mustang', region: 'Gandaki', difficulty: 'moderate' as const, rating: 4.8, reviewCount: 189, pricePerDay: 9000, tags: ['cultural', 'adventure'], description: 'The forbidden kingdom with stunning desert landscapes, cliffside caves and Tibetan Buddhist culture.' },
];

const aiInterests = ['Adventure', 'Cultural', 'Wildlife', 'Trekking', 'Photography', 'Spiritual', 'Luxury'];

export default function DestinationsPage() {
  const [destinations, setDestinations] = useState(allDestinations);
  const [sortBy, setSortBy] = useState('Most Popular');
  const [currentPage, setCurrentPage] = useState(1);
  const [aiSelected, setAiSelected] = useState<string[]>([]);
  const [showingAI, setShowingAI] = useState(false);

  const toggleAI = (tag: string) => {
    setAiSelected((prev) => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
  };

  const handleAIRecommend = () => {
    // Simulate AI recommendation — shuffle and show
    setShowingAI(true);
    const shuffled = [...allDestinations].sort(() => Math.random() - 0.5);
    setDestinations(shuffled);
  };

  const clearAI = () => {
    setShowingAI(false);
    setDestinations(allDestinations);
    setAiSelected([]);
  };

  return (
    <div className="min-h-screen bg-[#F0EBF8]" style={{ fontFamily: '"DM Sans", sans-serif' }}>
      <Navbar />

      {/* Page header */}
      <div className="bg-white border-b px-6 py-4">
        <div className="max-w-6xl mx-auto">
          <p className="text-sm text-[#6B7280]">
            <Link href="/" className="hover:text-[#111827]">Home</Link> / Destinations
          </p>
          <h1 className="font-black text-3xl text-[#111827] mt-1" style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
            Explore Nepal
          </h1>
          <p className="text-sm text-[#6B7280]">Showing {destinations.length} destinations</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* AI Recommendation Banner */}
        <RoundedCard padding="md" className="border-l-4 border-[#22C55E] mb-6">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="flex-1">
              <h3 className="font-bold text-[#111827]" style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
                Find Your Perfect Match
              </h3>
              <p className="text-sm text-[#6B7280] mt-0.5">Select your interests and let AI find the best destinations</p>
            </div>
            <div className="flex gap-2 flex-wrap">
              {aiInterests.map((tag) => (
                <TagPill key={tag} label={tag} active={aiSelected.includes(tag)} onClick={() => toggleAI(tag)} />
              ))}
            </div>
            <PillButton variant="solid" size="sm" onClick={handleAIRecommend}>Get AI Recommendations</PillButton>
          </div>
        </RoundedCard>

        {showingAI && (
          <div className="mb-4">
            <PillButton variant="outline" size="sm" onClick={clearAI}>← Show All Destinations</PillButton>
          </div>
        )}

        <div className="flex gap-8">
          {/* Filters sidebar */}
          <div className="w-72 flex-shrink-0">
            <DestinationFilters onFilterChange={(f) => console.log(f)} />
          </div>

          {/* Main grid */}
          <div className="flex-1">
            {/* Sort bar */}
            <div className="flex justify-between items-center mb-6">
              <span className="text-sm text-[#6B7280]">{destinations.length} destinations found</span>
              <div className="flex items-center gap-2">
                <span className="text-sm text-[#6B7280]">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-full border border-[#E5E7EB] px-3 py-1.5 text-sm text-[#111827] outline-none focus:ring-1 focus:ring-[#22C55E] bg-white"
                >
                  {['Most Popular', 'Rating', 'Price Low-High'].map((opt) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-2 gap-5">
              {destinations.map((dest) => (
                <DestinationCard key={dest.id} {...dest} />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center gap-2 mt-8">
              {[1, 2, 3].map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`rounded-full w-9 h-9 flex items-center justify-center text-sm border transition-colors cursor-pointer ${
                    currentPage === page
                      ? 'bg-[#22C55E] text-white border-[#22C55E]'
                      : 'bg-white text-[#6B7280] border-[#E5E7EB] hover:border-[#22C55E]'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
