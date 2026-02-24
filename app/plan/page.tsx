'use client';

import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import DayCard from '@/components/planner/DayCard';
import TripSummaryCard from '@/components/planner/TripSummaryCard';
import PillButton from '@/components/ui/PillButton';

const itinerary = [
  {
    dayNumber: 1,
    location: 'Kathmandu',
    hotel: { name: 'Thamel Boutique Inn', type: 'mid', pricePerNight: 3500 },
    activities: [
      { time: '08:00', name: 'City Orientation Walk', durationHours: 2, cost: 0, difficulty: 'easy' as const },
      { time: '10:30', name: 'Pashupatinath Temple', durationHours: 2, cost: 300, difficulty: 'easy' as const },
      { time: '14:00', name: 'Boudhanath Stupa', durationHours: 1.5, cost: 250, difficulty: 'easy' as const },
    ],
    dayTotalCost: 4050,
  },
  {
    dayNumber: 2,
    location: 'Lukla',
    hotel: { name: 'Lukla Mountain Lodge', type: 'budget', pricePerNight: 1800 },
    activities: [
      { time: '06:00', name: 'Flight to Lukla', durationHours: 0.5, cost: 12000, difficulty: 'easy' as const },
      { time: '09:00', name: 'Trek to Phakding', durationHours: 4, cost: 0, difficulty: 'moderate' as const },
    ],
    dayTotalCost: 13800,
  },
  {
    dayNumber: 3,
    location: 'Namche Bazaar',
    hotel: { name: 'Namche View Inn', type: 'mid', pricePerNight: 3000 },
    activities: [
      { time: '08:00', name: 'Suspension Bridge', durationHours: 2, cost: 0, difficulty: 'moderate' as const },
      { time: '11:00', name: 'Namche Market', durationHours: 1.5, cost: 500, difficulty: 'easy' as const },
      { time: '14:00', name: 'Sherpa Museum', durationHours: 1, cost: 200, difficulty: 'easy' as const },
    ],
    dayTotalCost: 3700,
  },
  {
    dayNumber: 4,
    location: 'Namche (Rest)',
    hotel: { name: 'Namche View Inn', type: 'mid', pricePerNight: 3000 },
    activities: [
      { time: '07:00', name: 'Everest View Hike', durationHours: 4, cost: 0, difficulty: 'hard' as const },
      { time: '14:00', name: 'Rest & Hydration', durationHours: 2, cost: 0, difficulty: 'easy' as const },
    ],
    dayTotalCost: 3000,
  },
  {
    dayNumber: 5,
    location: 'Tengboche',
    hotel: { name: 'Monastery Lodge', type: 'budget', pricePerNight: 2200 },
    activities: [
      { time: '08:00', name: 'Trek to Tengboche', durationHours: 5, cost: 0, difficulty: 'hard' as const },
      { time: '15:00', name: 'Evening Prayer', durationHours: 1, cost: 0, difficulty: 'easy' as const },
    ],
    dayTotalCost: 2200,
  },
];

export default function PlanPage() {
  return (
    <div className="min-h-screen bg-[#F0EBF8]" style={{ fontFamily: '"DM Sans", sans-serif' }}>
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 pt-8 pb-4">
        <p className="text-sm text-[#6B7280]">
          <Link href="/" className="hover:text-[#111827]">Home</Link> / Everest Base Camp / Itinerary
        </p>
        <div className="flex justify-between items-start mt-2">
          <div>
            <h1 className="font-black text-3xl text-[#111827]" style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
              Your 5-Day Everest Itinerary
            </h1>
            <p className="text-[#6B7280] mt-1">AI-generated and optimized for your preferences</p>
          </div>
          <div className="flex gap-3 mt-1">
            <PillButton variant="outline">Edit Preferences</PillButton>
            <PillButton variant="solid">Save Itinerary</PillButton>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-12 flex gap-8">
        {/* Left — Timeline */}
        <div className="flex-1 relative">
          {/* Green vertical line */}
          <div className="absolute left-[18px] top-0 bottom-0 w-0.5 bg-[#22C55E] opacity-30 z-0" />

          <div className="space-y-6 relative z-10">
            {itinerary.map((day) => (
              <DayCard key={day.dayNumber} {...day} />
            ))}
          </div>
        </div>

        {/* Right — Summary */}
        <div className="w-80 flex-shrink-0">
          <div className="sticky top-24">
            <TripSummaryCard
              destination="Everest Base Camp"
              durationDays={5}
              travelMonth="October"
              isPeakSeason={true}
              hotelType="Mid-range"
              costs={{ hotels: 13500, activities: 13250, transport: 12000, meals: 7500 }}
              totalCost={46250}
              clusterName="Adventure Backpacker"
              clusterEmoji="🏔️"
            />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
