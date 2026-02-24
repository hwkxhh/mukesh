import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#111827] text-white mt-20">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-black text-xl mb-3" style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
              NepalGo
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Your AI-powered companion for discovering the magic of Nepal.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-sm mb-3 text-gray-300">Explore</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/destinations" className="hover:text-white transition-colors">Destinations</Link></li>
              <li><Link href="/plan" className="hover:text-white transition-colors">Plan a Trip</Link></li>
              <li><Link href="/" className="hover:text-white transition-colors">AI Recommender</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm mb-3 text-gray-300">Account</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/auth/login" className="hover:text-white transition-colors">Sign In</Link></li>
              <li><Link href="/auth/register" className="hover:text-white transition-colors">Register</Link></li>
              <li><Link href="/dashboard" className="hover:text-white transition-colors">Dashboard</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm mb-3 text-gray-300">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>hello@nepalgo.com</li>
              <li>+977-1-4XXXXXX</li>
              <li>Kathmandu, Nepal</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} NepalGo. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
