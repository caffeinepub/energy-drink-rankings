import { Heart } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname = typeof window !== 'undefined' ? window.location.hostname : 'unknown-app';
  const utmContent = encodeURIComponent(hostname);

  return (
    <footer className="border-t border-white/5 py-10 px-6 text-center">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mb-3">
          <span className="font-black text-white tracking-tight">⚡ ENERGYRANK</span>
          <span className="text-gray-700">·</span>
          <span>© {year}</span>
        </div>
        <p className="text-xs text-gray-600 mb-4">
          Ratings are for informational purposes only. Always consult a healthcare professional before consuming energy drinks.
        </p>
        <a
          href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${utmContent}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs text-gray-600 hover:text-neon-blue transition-colors duration-200"
        >
          Built with <Heart className="w-3 h-3 text-neon-blue fill-neon-blue" /> using{' '}
          <span className="font-semibold text-neon-blue">caffeine.ai</span>
        </a>
      </div>
    </footer>
  );
}
