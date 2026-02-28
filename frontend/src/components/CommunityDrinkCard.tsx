import React, { useState, useEffect } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetDrinkRatings, useGetMyRating, useRateDrink } from '../hooks/useQueries';
import { CATEGORIES, CategoryName } from '../data/auraScores';
import type { CommunityDrink } from '../backend';
import { Loader2, Star, Users, Lock } from 'lucide-react';

interface Props {
  drink: CommunityDrink;
}

const CATEGORY_ICONS: Record<CategoryName, string> = {
  'Taste': '👅',
  'Wakefulness': '👁️',
  'Energy': '⚡',
  'Caffeine Content': '☕',
  'Health Status': '💚',
  'Value for Money': '💰',
  'Ingredient Transparency': '🔬',
};

type SliderScores = Record<CategoryName, number>;

function defaultScores(): SliderScores {
  return Object.fromEntries(CATEGORIES.map((c) => [c, 5])) as SliderScores;
}

export default function CommunityDrinkCard({ drink }: Props) {
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;

  const drinkId = drink.id;
  const { data: allRatings = [] } = useGetDrinkRatings(drinkId);
  const { data: myRating } = useGetMyRating(drinkId, isAuthenticated);
  const rateDrink = useRateDrink(drinkId);

  const [scores, setScores] = useState<SliderScores>(defaultScores());
  const [submitted, setSubmitted] = useState(false);

  // Pre-fill sliders from existing rating: backend stores 1-5, display as 0-10
  useEffect(() => {
    if (myRating != null) {
      const scaled = (Number(myRating) / 5) * 10;
      setScores(Object.fromEntries(CATEGORIES.map((c) => [c, scaled])) as SliderScores);
    }
  }, [myRating]);

  // Compute community aggregate: backend stores 1-5, scale to 0-10 for display
  const avgRating =
    allRatings.length > 0
      ? allRatings.reduce((sum, [, r]) => sum + Number(r), 0) / allRatings.length
      : null;
  const communityScore = avgRating != null ? (avgRating / 5) * 10 : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Average all 7 sliders (0-10), scale to 1-5
    const avg = CATEGORIES.reduce((sum, c) => sum + scores[c], 0) / CATEGORIES.length;
    const rating = BigInt(Math.max(1, Math.min(5, Math.round((avg / 10) * 5))));
    try {
      await rateDrink.mutateAsync(rating);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    } catch {
      // handled by mutation state
    }
  };

  const creatorStr = drink.creator.toString();
  const creatorShort =
    creatorStr.length > 14
      ? creatorStr.slice(0, 6) + '…' + creatorStr.slice(-4)
      : creatorStr;

  return (
    <div
      className="rounded-2xl border border-white/5 bg-card-dark overflow-hidden transition-all duration-300"
      style={{ boxShadow: '0 0 0 1px rgba(139,92,246,0.12)' }}
    >
      {/* Header */}
      <div
        className="px-5 py-4 flex items-start justify-between"
        style={{
          background: 'linear-gradient(135deg, rgba(139,92,246,0.12) 0%, rgba(139,92,246,0.02) 100%)',
          borderBottom: '1px solid rgba(139,92,246,0.2)',
        }}
      >
        <div className="flex-1 min-w-0 pr-3">
          <h3 className="text-xl font-black tracking-tight text-neon-purple truncate">
            {drink.name}
          </h3>
          {drink.description && (
            <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{drink.description}</p>
          )}
          <p className="text-xs text-gray-600 mt-1">by {creatorShort}</p>
        </div>
        <div className="text-right flex-shrink-0">
          {communityScore != null ? (
            <>
              <div className="text-2xl font-black text-neon-purple">
                {communityScore.toFixed(1)}
              </div>
              <div className="text-xs text-gray-500">
                <span className="flex items-center gap-1 justify-end">
                  <Users className="w-3 h-3" />
                  {allRatings.length}
                </span>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-1 text-gray-600 text-xs">
              <Star className="w-3.5 h-3.5" />
              No ratings
            </div>
          )}
        </div>
      </div>

      {/* Body */}
      {!isAuthenticated ? (
        <div className="px-5 py-8 flex flex-col items-center justify-center text-center gap-3">
          <div className="w-10 h-10 rounded-full bg-neon-purple/10 border border-neon-purple/30 flex items-center justify-center">
            <Lock className="w-5 h-5 text-neon-purple" />
          </div>
          <p className="text-gray-500 text-sm">Log in to rate this drink</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="px-5 py-4 space-y-3">
          {CATEGORIES.map((cat) => (
            <div key={cat}>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-sm">{CATEGORY_ICONS[cat]}</span>
                  <span className="text-xs font-medium text-gray-300">{cat}</span>
                </div>
                <span className="text-sm font-black tabular-nums w-8 text-right text-neon-purple">
                  {scores[cat].toFixed(1)}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={10}
                step={0.1}
                value={scores[cat]}
                onChange={(e) =>
                  setScores((prev) => ({ ...prev, [cat]: parseFloat(e.target.value) }))
                }
                className="w-full h-2 rounded-full appearance-none cursor-pointer slider-thumb"
                style={{
                  background: `linear-gradient(to right, #8B5CF6 0%, #8B5CF6 ${(scores[cat] / 10) * 100}%, rgba(255,255,255,0.08) ${(scores[cat] / 10) * 100}%, rgba(255,255,255,0.08) 100%)`,
                }}
              />
            </div>
          ))}

          {rateDrink.isError && (
            <p className="text-red-400 text-xs">Failed to submit. Please try again.</p>
          )}

          <div className="pt-1">
            <button
              type="submit"
              disabled={rateDrink.isPending}
              className="w-full py-3 rounded-xl font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50"
              style={{
                backgroundColor: submitted
                  ? 'rgba(57,255,20,0.15)'
                  : 'rgba(139,92,246,0.15)',
                border: `1px solid ${submitted ? '#39FF14' : '#8B5CF6'}`,
                color: submitted ? '#39FF14' : '#8B5CF6',
              }}
            >
              {rateDrink.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Submitting...
                </>
              ) : submitted ? (
                '✓ Rating Saved!'
              ) : myRating != null ? (
                'Update Rating'
              ) : (
                'Submit Rating'
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
