import React from 'react';
import { useEffect, useState } from 'react';
import LoginButton from './LoginButton';

const taglines = [
  'Ranked by Science. Judged by Vibes.',
  'Your Caffeine. Your Call.',
  'Rate the Rush. Own the Aura.',
  'Energy Drink Intelligence, Unlocked.',
];

export default function Hero() {
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = taglines[taglineIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIndex < current.length) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, charIndex + 1));
        setCharIndex((i) => i + 1);
      }, 55);
    } else if (!deleting && charIndex === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, charIndex - 1));
        setCharIndex((i) => i - 1);
      }, 28);
    } else if (deleting && charIndex === 0) {
      setDeleting(false);
      setTaglineIndex((i) => (i + 1) % taglines.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, taglineIndex]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col"
      style={{
        backgroundImage: 'url(/assets/generated/hero-bg.dim_1920x1080.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-5 max-w-7xl mx-auto w-full">
        <span className="text-xl font-black tracking-tight neon-text-blue">
          ⚡ AURA<span className="text-white">RANK</span>
        </span>
        <div className="flex items-center gap-2 sm:gap-4">
          <button
            onClick={() => scrollTo('leaderboard')}
            className="hidden sm:block text-white/70 hover:text-white text-sm font-medium transition-colors"
          >
            Leaderboard
          </button>
          <button
            onClick={() => scrollTo('aura-ratings')}
            className="hidden sm:block text-white/70 hover:text-white text-sm font-medium transition-colors"
          >
            Aura Ratings
          </button>
          <button
            onClick={() => scrollTo('community')}
            className="hidden sm:block text-white/70 hover:text-white text-sm font-medium transition-colors"
          >
            Community
          </button>
          <button
            onClick={() => scrollTo('compare')}
            className="hidden sm:block text-white/70 hover:text-white text-sm font-medium transition-colors"
          >
            Compare
          </button>
          <LoginButton />
        </div>
      </nav>

      {/* Hero content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 pb-20">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neon-blue/10 border border-neon-blue/30 text-neon-blue text-xs font-semibold tracking-widest uppercase mb-6">
          ⚡ Energy Drink Intelligence
        </div>
        <h1 className="text-5xl sm:text-7xl font-black tracking-tight mb-4 leading-none">
          <span className="neon-text-blue">AURA</span>
          <span className="text-white">RANK</span>
        </h1>
        <p className="text-lg sm:text-2xl text-white/80 font-medium mb-2 h-8">
          {displayed}
          <span className="animate-pulse text-neon-blue">|</span>
        </p>
        <p className="text-white/40 text-sm max-w-md mt-3 mb-10">
          The definitive energy drink ranking system powered by community ratings and scientific
          analysis.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <button
            onClick={() => scrollTo('leaderboard')}
            className="px-6 py-3 bg-neon-blue text-black font-bold rounded-full hover:bg-neon-blue/80 transition-all neon-glow-blue text-sm"
          >
            View Rankings
          </button>
          <button
            onClick={() => scrollTo('community')}
            className="px-6 py-3 bg-white/10 text-white font-bold rounded-full hover:bg-white/20 transition-all border border-white/20 text-sm"
          >
            Rate Drinks
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="relative z-10 flex justify-center pb-8 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center pt-2">
          <div className="w-1 h-2 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  );
}
