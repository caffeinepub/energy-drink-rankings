import React, { useState } from 'react';
import { CATEGORIES, CategoryName, DrinkScores, DrinkData, DrinkName } from '../data/auraScores';
import { DrinkAggregate } from '../hooks/useUserRatings';
import { CheckCircle, Users } from 'lucide-react';

interface Props {
  drink: DrinkData;
  aggregate: DrinkAggregate;
  onSubmit: (drinkName: DrinkName, scores: DrinkScores) => void;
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

export default function UserRatingCard({ drink, aggregate, onSubmit }: Props) {
  const [sliders, setSliders] = useState<DrinkScores>(
    Object.fromEntries(CATEGORIES.map((c) => [c, 5])) as DrinkScores
  );
  const [submitted, setSubmitted] = useState(false);

  const handleSlider = (cat: CategoryName, val: number) => {
    setSliders((prev) => ({ ...prev, [cat]: val }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(drink.name, sliders);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2500);
  };

  const hasRatings = aggregate.count > 0;

  return (
    <div
      className="rounded-2xl border border-white/5 bg-card-dark overflow-hidden transition-all duration-300"
      style={{ boxShadow: `0 0 0 1px rgba(${drink.brandColorRgb},0.1)` }}
    >
      {/* Header */}
      <div
        className="px-5 py-4 flex items-center justify-between"
        style={{
          background: `linear-gradient(135deg, rgba(${drink.brandColorRgb},0.15) 0%, rgba(${drink.brandColorRgb},0.03) 100%)`,
          borderBottom: `1px solid rgba(${drink.brandColorRgb},0.2)`,
        }}
      >
        <div>
          <h3 className="text-xl font-black tracking-tight" style={{ color: drink.brandColor }}>
            {drink.name}
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">{drink.subtitle}</p>
        </div>
        {hasRatings && (
          <div className="flex items-center gap-1.5 text-right">
            <Users className="w-3.5 h-3.5 text-gray-500" />
            <div>
              <div className="text-lg font-black text-neon-green">
                {aggregate.overallAverage.toFixed(1)}
              </div>
              <div className="text-xs text-gray-500">
                {aggregate.count} {aggregate.count === 1 ? 'rating' : 'ratings'}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Sliders */}
      <form onSubmit={handleSubmit} className="px-5 py-4 space-y-4">
        {CATEGORIES.map((cat) => (
          <div key={cat}>
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <span className="text-sm">{CATEGORY_ICONS[cat]}</span>
                <span className="text-xs font-medium text-gray-300">{cat}</span>
              </div>
              <div className="flex items-center gap-3">
                {hasRatings && (
                  <span className="text-xs text-gray-500">
                    avg:{' '}
                    <span className="text-neon-blue">{aggregate.averages[cat].toFixed(1)}</span>
                  </span>
                )}
                <span
                  className="text-sm font-black tabular-nums w-8 text-right"
                  style={{ color: drink.brandColor }}
                >
                  {sliders[cat].toFixed(1)}
                </span>
              </div>
            </div>
            <div className="relative">
              <input
                type="range"
                min={0}
                max={10}
                step={0.1}
                value={sliders[cat]}
                onChange={(e) => handleSlider(cat, parseFloat(e.target.value))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer slider-thumb"
                style={{
                  background: `linear-gradient(to right, ${drink.brandColor} 0%, ${drink.brandColor} ${(sliders[cat] / 10) * 100}%, rgba(255,255,255,0.08) ${(sliders[cat] / 10) * 100}%, rgba(255,255,255,0.08) 100%)`,
                }}
              />
            </div>
          </div>
        ))}

        {/* Submit */}
        <div className="pt-1">
          <button
            type="submit"
            className="w-full py-3 rounded-xl font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2"
            style={{
              backgroundColor: submitted
                ? 'rgba(57,255,20,0.15)'
                : `rgba(${drink.brandColorRgb},0.15)`,
              border: `1px solid ${submitted ? '#39FF14' : drink.brandColor}`,
              color: submitted ? '#39FF14' : drink.brandColor,
            }}
          >
            {submitted ? (
              <>
                <CheckCircle className="w-4 h-4" />
                Rating Submitted!
              </>
            ) : (
              'Submit Rating'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
