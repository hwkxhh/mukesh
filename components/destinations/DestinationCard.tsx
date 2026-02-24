import Link from 'next/link';
import { MapPin } from 'lucide-react';
import RoundedCard from '@/components/ui/RoundedCard';
import RatingStars from '@/components/ui/RatingStars';
import PillButton from '@/components/ui/PillButton';

interface DestinationCardProps {
  id: number;
  name: string;
  region: string;
  description: string;
  difficulty: 'easy' | 'moderate' | 'hard';
  rating: number;
  reviewCount: number;
  pricePerDay: number;
  tags: string[];
  trending?: boolean;
  matchPercent?: number;
}

const gradients: Record<number, string> = {
  1: 'from-slate-700 via-teal-800 to-emerald-700',
  2: 'from-orange-700 via-red-700 to-rose-800',
  3: 'from-blue-700 via-cyan-600 to-teal-500',
  4: 'from-emerald-800 via-green-700 to-lime-600',
  5: 'from-purple-700 via-violet-600 to-indigo-600',
  6: 'from-amber-600 via-orange-500 to-yellow-400',
};

const difficultyMap: Record<string, string> = {
  easy: 'bg-green-100 text-green-700',
  moderate: 'bg-orange-100 text-orange-700',
  hard: 'bg-red-100 text-red-700',
};

export default function DestinationCard({
  id, name, region, description, difficulty, rating, reviewCount, pricePerDay, trending, matchPercent,
}: DestinationCardProps) {
  const gradient = gradients[id] || gradients[1];

  return (
    <RoundedCard padding="none" className="overflow-hidden">
      <div className={`relative h-48 bg-gradient-to-br ${gradient}`}>
        <span className={`absolute top-3 left-3 text-xs font-medium px-2 py-0.5 rounded-full ${difficultyMap[difficulty]}`}>
          {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
        </span>
        {trending && (
          <span className="absolute top-3 right-3 bg-[#22C55E] text-white text-xs px-2 py-0.5 rounded-full">
            🔥 Trending
          </span>
        )}
        {matchPercent !== undefined && (
          <span className="absolute bottom-3 right-3 bg-[#22C55E] text-white text-xs px-2 py-0.5 rounded-full font-bold">
            {matchPercent}% Match
          </span>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-bold text-lg text-[#111827]" style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
          {name}
        </h3>
        <div className="flex items-center gap-1 mt-1">
          <MapPin className="w-3 h-3 text-[#6B7280]" />
          <span className="text-sm text-[#6B7280]">{region}</span>
        </div>
        <div className="mt-1">
          <RatingStars rating={rating} reviews={reviewCount} size="sm" />
        </div>
        <p className="text-sm text-[#6B7280] line-clamp-2 mt-2">{description}</p>
        <div className="flex justify-between items-center mt-3">
          <span className="text-sm font-bold text-[#111827]">
            From NPR {pricePerDay.toLocaleString()}/day
          </span>
          <Link href={`/destinations/${id}`}>
            <PillButton variant="solid" size="sm">View Details</PillButton>
          </Link>
        </div>
      </div>
    </RoundedCard>
  );
}
