'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Map, Heart, Star, Wallet, LogOut } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import StatCard from '@/components/dashboard/StatCard';
import TravelDNAChart from '@/components/dashboard/TravelDNAChart';
import RoundedCard from '@/components/ui/RoundedCard';
import PillButton from '@/components/ui/PillButton';
import RatingStars from '@/components/ui/RatingStars';

const navLinks = [
  { icon: '🏠', label: 'Dashboard', href: '/dashboard' },
  { icon: '🗺️', label: 'My Itineraries', href: '/plan' },
  { icon: '❤️', label: 'Saved', href: '/destinations' },
  { icon: '⭐', label: 'Reviews', href: '/dashboard' },
  { icon: '⚙️', label: 'Preferences', href: '/dashboard' },
];

const itineraryCards = [
  { name: 'Everest Base Camp Trek', status: 'planned', cost: 46250, duration: '5 days • October', gradient: 'from-slate-700 to-emerald-700' },
  { name: 'Pokhara Weekend', status: 'planned', cost: 12800, duration: '3 days • December', gradient: 'from-blue-600 to-cyan-500' },
  { name: 'Chitwan Safari', status: 'draft', cost: 18500, duration: '4 days • February', gradient: 'from-emerald-700 to-green-500' },
  { name: 'Kathmandu Heritage', status: 'planned', cost: 8200, duration: '2 days • March', gradient: 'from-purple-700 to-violet-500' },
];

const recommendations = [
  { name: 'Mustang Valley', region: 'Gandaki', gradient: 'from-amber-500 to-orange-500' },
  { name: 'Langtang Valley', region: 'Bagmati', gradient: 'from-teal-500 to-cyan-500' },
  { name: 'Ilam Tea Garden', region: 'Koshi', gradient: 'from-green-500 to-lime-500' },
];

const reviews = [
  { destination: 'Everest Base Camp', rating: 5, date: 'October 2024', comment: 'Incredible journey to the roof of the world. Every step was worth it.' },
  { destination: 'Pokhara', rating: 5, date: 'December 2024', comment: 'Perfect lakeside retreat with stunning mountain views and adventure activities.' },
];

export default function DashboardPage() {
  const [activeNav, setActiveNav] = useState('Dashboard');

  return (
    <div className="min-h-screen bg-[#F0EBF8]" style={{ fontFamily: '"DM Sans", sans-serif' }}>
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-8 flex gap-8">
        {/* Left Sidebar */}
        <div className="w-64 flex-shrink-0">
          <RoundedCard padding="md" className="sticky top-24 h-fit">
            {/* Avatar */}
            <div className="flex flex-col items-center mb-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-teal-500 text-white text-2xl font-bold flex items-center justify-center">
                RK
              </div>
              <p className="font-bold text-lg text-[#111827] mt-3" style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}>Raju Kumar</p>
              <p className="text-sm text-[#6B7280]">raju@email.com</p>
              <span className="inline-block bg-green-50 text-green-700 rounded-full px-3 py-1 text-sm font-medium mt-2">
                🏔️ Adventure Backpacker
              </span>
            </div>

            <div className="border-t mt-4 pt-4" />

            {/* Nav links */}
            <div className="space-y-1">
              {navLinks.map(({ icon, label, href }) => (
                <Link
                  key={label}
                  href={href}
                  onClick={() => setActiveNav(label)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm cursor-pointer transition-colors ${
                    activeNav === label
                      ? 'bg-green-50 text-[#22C55E] font-medium'
                      : 'text-[#6B7280] hover:bg-gray-50'
                  }`}
                >
                  <span>{icon}</span>
                  {label}
                </Link>
              ))}
            </div>

            <div className="border-t mt-4 pt-4" />
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-red-500 hover:bg-red-50 cursor-pointer transition-colors">
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </RoundedCard>
        </div>

        {/* Right main */}
        <div className="flex-1 space-y-8">
          <div>
            <h1 className="font-black text-2xl text-[#111827]" style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
              Good morning, Raju 👋
            </h1>
            <p className="text-[#6B7280] text-sm mt-1">Here&apos;s your travel overview</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard value="5" label="Trips Planned" Icon={Map} />
            <StatCard value="12" label="Saved Destinations" Icon={Heart} />
            <StatCard value="3" label="Reviews Written" Icon={Star} />
            <StatCard value="NPR 2.4L" label="Total Estimated" Icon={Wallet} trend="+1 this month" />
          </div>

          {/* Recent Itineraries */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-bold text-xl text-[#111827]" style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
                My Recent Itineraries
              </h2>
              <Link href="/plan">
                <PillButton variant="ghost" size="sm">View All →</PillButton>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {itineraryCards.map((card) => (
                <RoundedCard key={card.name} padding="none" className="overflow-hidden">
                  <div className={`h-36 relative bg-gradient-to-br ${card.gradient}`}>
                    <span className={`absolute top-3 right-3 text-xs rounded-full px-2 py-0.5 ${
                      card.status === 'planned' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                    }`}>
                      {card.status === 'planned' ? 'Planned' : 'Draft'}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-sm text-[#111827]" style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
                      {card.name}
                    </h3>
                    <p className="text-xs text-[#6B7280] mt-0.5">{card.duration}</p>
                    <p className="font-bold text-sm text-[#22C55E] mt-2">NPR {card.cost.toLocaleString()}</p>
                  </div>
                </RoundedCard>
              ))}
            </div>
          </div>

          {/* DNA + Recommendations */}
          <div className="grid grid-cols-2 gap-4">
            <TravelDNAChart scores={{ adventure: 90, cultural: 60, nature: 75, luxury: 20 }} />
            <RoundedCard padding="md">
              <h3 className="font-bold text-base text-[#111827] mb-4" style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
                Recommended For You
              </h3>
              <div className="space-y-3">
                {recommendations.map((rec) => (
                  <div key={rec.name} className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${rec.gradient} flex-shrink-0`} />
                    <div>
                      <p className="font-medium text-sm text-[#111827]">{rec.name}</p>
                      <p className="text-xs text-[#6B7280]">{rec.region}</p>
                    </div>
                    <Link href="/destinations" className="ml-auto">
                      <PillButton variant="ghost" size="sm">Explore →</PillButton>
                    </Link>
                  </div>
                ))}
              </div>
            </RoundedCard>
          </div>

          {/* Reviews */}
          <div>
            <h2 className="font-bold text-xl text-[#111827] mb-4" style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
              My Reviews
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {reviews.map((r) => (
                <RoundedCard key={r.destination} padding="md">
                  <div className="flex justify-between items-start">
                    <p className="font-bold text-sm text-[#111827]">{r.destination}</p>
                    <RatingStars rating={r.rating} size="sm" />
                  </div>
                  <p className="text-xs text-[#9CA3AF] mt-0.5">{r.date}</p>
                  <p className="text-sm text-[#6B7280] mt-2 line-clamp-3">{r.comment}</p>
                </RoundedCard>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
