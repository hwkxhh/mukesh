'use client';

import Link from 'next/link';
import { Globe, LogIn } from 'lucide-react';
import PillButton from '@/components/ui/PillButton';

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-[#E5E7EB] sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="font-black text-xl text-[#111827] tracking-tight" style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
          NepalGo
        </Link>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-sm text-[#6B7280] cursor-pointer hover:text-[#111827] transition-colors">
            <Globe className="w-4 h-4" />
            <span>EN</span>
          </div>
          <Link
            href="/auth/login"
            className="border border-[#E5E7EB] rounded-full p-2 hover:bg-gray-50 transition-colors"
          >
            <LogIn className="w-4 h-4 text-[#6B7280]" />
          </Link>
          <Link href="/plan">
            <PillButton variant="solid" size="sm">
              Plan a Trip
            </PillButton>
          </Link>
        </div>
      </div>
    </nav>
  );
}
