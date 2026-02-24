'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, MapPin, Search, Sparkles } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SearchBar from '@/components/ui/SearchBar';
import TagPill from '@/components/ui/TagPill';
import PillButton from '@/components/ui/PillButton';
import RoundedCard from '@/components/ui/RoundedCard';
import RatingStars from '@/components/ui/RatingStars';

const destinations = [
  { name: 'Everest Base Camp', region: 'Khumbu', difficulty: 'hard' as const, rating: 4.9, reviews: 487, price: 8500, trending: true, gradient: 'from-slate-700 via-teal-800 to-emerald-700' },
  { name: 'Pokhara Lakeside', region: 'Gandaki', difficulty: 'easy' as const, rating: 4.7, reviews: 892, price: 3500, trending: true, gradient: 'from-blue-700 via-cyan-600 to-teal-500' },
  { name: 'Chitwan Safari', region: 'Bagmati', difficulty: 'easy' as const, rating: 4.6, reviews: 634, price: 5000, gradient: 'from-emerald-800 via-green-700 to-lime-600' },
  { name: 'Annapurna Circuit', region: 'Gandaki', difficulty: 'hard' as const, rating: 4.8, reviews: 312, price: 6200, gradient: 'from-orange-700 via-red-700 to-rose-800' },
];

const difficultyConfig: Record<string, string> = {
  easy: 'bg-green-100 text-green-700',
  moderate: 'bg-orange-100 text-orange-700',
  hard: 'bg-red-100 text-red-700',
};

const categories = [
  { name: 'Adventure Sports', bg: 'bg-blue-50', gradientBg: 'from-blue-200 to-blue-400' },
  { name: 'Cultural Sites', bg: 'bg-orange-50', gradientBg: 'from-orange-200 to-orange-400' },
  { name: 'Wildlife & Nature', bg: 'bg-green-50', gradientBg: 'from-green-200 to-green-400' },
  { name: 'Luxury Resorts', bg: 'bg-purple-50', gradientBg: 'from-purple-200 to-purple-400' },
];

const searchTags = ['Trekking', 'Paragliding', 'Rafting', 'Cultural Tour', 'Wildlife Safari', 'Meditation', 'Everest Trek', 'Pokhara', 'Chitwan'];

const howItWorks = [
  { step: 1, icon: <Search className="w-8 h-8 text-[#22C55E] mx-auto mt-4" />, title: 'Tell Us Your Style', desc: 'Share your travel preferences, budget and interests with our AI.' },
  { step: 2, icon: <Sparkles className="w-8 h-8 text-[#22C55E] mx-auto mt-4" />, title: 'AI Builds Your Plan', desc: 'Our smart engine crafts a personalized itinerary just for you.' },
  { step: 3, icon: <MapPin className="w-8 h-8 text-[#22C55E] mx-auto mt-4" />, title: 'Go Explore Nepal', desc: 'Set off with confidence knowing every detail is ready.' },
];

export default function HomePage() {
  const [activeTag, setActiveTag] = useState('Paragliding');

  return (
    <div className="min-h-screen bg-[#F0EBF8]" style={{ fontFamily: '"DM Sans", sans-serif' }}>
      <Navbar />

      {/* HERO */}
      <section className="relative min-h-[520px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-teal-800 to-emerald-700" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute top-[-80px] right-[-80px] w-[400px] h-[400px] rounded-full border-2 border-white opacity-5" />
        <div className="absolute bottom-[-60px] left-[-60px] w-[300px] h-[300px] rounded-full border-2 border-white opacity-5" />

        <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 pb-20 w-full">
          <span className="text-white/70 uppercase tracking-widest text-sm mb-4">
            Discover Nepal&apos;s Hidden Gems
          </span>
          <h1 className="font-black text-5xl md:text-7xl text-white leading-tight" style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
            Explore Nepal,<br />Your Way
          </h1>
          <Link href="/plan" className="mt-8 inline-flex">
            <PillButton variant="solid" size="lg">
              Start Planning <ArrowRight className="w-4 h-4" />
            </PillButton>
          </Link>
        </div>

        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-full max-w-3xl px-6 z-20">
          <SearchBar onSearch={(p) => console.log(p)} />
        </div>
      </section>

      {/* POPULAR SEARCHES */}
      <section className="max-w-6xl mx-auto px-6 pt-28 pb-12">
        <div className="md:flex gap-12">
          <div className="md:w-80 flex-shrink-0 mb-8 md:mb-0">
            <h2 className="font-black text-4xl text-[#111827] leading-tight" style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
              Popular<br />searches
            </h2>
            <div className="flex flex-wrap gap-2 mt-4">
              {searchTags.map((tag) => (
                <TagPill key={tag} label={tag} active={activeTag === tag} onClick={() => setActiveTag(tag)} />
              ))}
            </div>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-4">
            {categories.map((cat) => (
              <RoundedCard key={cat.name} className={cat.bg} padding="md">
                <div className="text-center">
                  <div className={`w-24 h-24 rounded-[50%] mx-auto overflow-hidden bg-gradient-to-br ${cat.gradientBg}`} />
                  <p className="font-bold mt-3 text-sm text-[#111827]" style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
                    {cat.name}
                  </p>
                </div>
              </RoundedCard>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED DESTINATIONS */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-bold text-3xl text-[#111827]" style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}>Top Destinations</h2>
          <Link href="/destinations"><PillButton variant="ghost">View all →</PillButton></Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {destinations.map((dest) => (
            <RoundedCard key={dest.name} padding="none" className="overflow-hidden">
              <div className={`relative h-44 bg-gradient-to-br ${dest.gradient}`}>
                {dest.trending && (
                  <span className="absolute top-3 right-3 bg-[#22C55E] text-white text-xs px-2 py-0.5 rounded-full">🔥 Trending</span>
                )}
                <span className={`absolute top-3 left-3 text-xs font-medium px-2 py-0.5 rounded-full ${difficultyConfig[dest.difficulty]}`}>
                  {dest.difficulty.charAt(0).toUpperCase() + dest.difficulty.slice(1)}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-base text-[#111827]" style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}>{dest.name}</h3>
                <div className="flex items-center gap-1 mt-1">
                  <MapPin className="w-3 h-3 text-[#6B7280]" />
                  <span className="text-sm text-[#6B7280]">{dest.region}</span>
                </div>
                <div className="mt-1.5"><RatingStars rating={dest.rating} reviews={dest.reviews} size="sm" /></div>
                <div className="flex justify-between items-center mt-3">
                  <span className="text-sm font-bold text-[#111827]">From NPR {dest.price.toLocaleString()}/day</span>
                  <Link href="/destinations"><PillButton variant="solid" size="sm">View</PillButton></Link>
                </div>
              </div>
            </RoundedCard>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="text-center">
          <h2 className="font-black text-3xl text-[#111827]" style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}>Plan Your Perfect Nepal Trip</h2>
          <p className="text-[#6B7280] mt-2">Three simple steps to your dream adventure</p>
        </div>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {howItWorks.map(({ step, icon, title, desc }) => (
            <RoundedCard key={step} padding="lg" className="text-center">
              <div className="w-10 h-10 bg-[#22C55E] rounded-full text-white font-bold flex items-center justify-center mx-auto text-sm">{step}</div>
              {icon}
              <h3 className="font-bold text-lg mt-3 text-[#111827]" style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}>{title}</h3>
              <p className="text-[#6B7280] text-sm mt-1">{desc}</p>
            </RoundedCard>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
