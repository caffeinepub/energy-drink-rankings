import { useMemo } from 'react';
import { Trophy } from 'lucide-react';
import { DRINKS, getAuraAverage } from '../data/auraScores';
import { AllAggregates } from '../hooks/useUserRatings';

interface Props {
  aggregates: AllAggregates;
}

const RANK_ICONS = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣'];

export default function Leaderboard({ aggregates }: Props) {
  const ranked = useMemo(() => {
    return DRINKS.map((drink) => {
      const auraAvg = getAuraAverage(drink.scores);
      const userAgg = aggregates[drink.name];
      const hasUserRatings = userAgg.count > 0;
      const compositeScore = hasUserRatings
        ? parseFloat(((auraAvg + userAgg.overallAverage) / 2).toFixed(2))
        : auraAvg;
      return { drink, auraAvg, compositeScore, hasUserRatings, userCount: userAgg.count };
    }).sort((a, b) => b.compositeScore - a.compositeScore);
  }, [aggregates]);

  return (
    <div className="py-20 px-6 md:px-12 max-w-4xl mx-auto" id="leaderboard">
      <div className="flex items-center gap-3 mb-10">
        <Trophy className="w-7 h-7 text-yellow-400" />
        <div>
          <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
            Overall Leaderboard
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Composite score = Aura avg + Community avg (when available)
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {ranked.map(({ drink, compositeScore, hasUserRatings, userCount, auraAvg }, idx) => (
          <div
            key={drink.name}
            className="group relative flex items-center gap-4 p-4 md:p-5 rounded-2xl border border-white/5 bg-white/[0.03] hover:bg-white/[0.06] transition-all duration-300 overflow-hidden"
            style={{
              boxShadow: idx === 0 ? `0 0 30px rgba(${drink.brandColorRgb},0.15)` : undefined,
            }}
          >
            {/* Brand color left bar */}
            <div
              className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl"
              style={{ backgroundColor: drink.brandColor }}
            />

            {/* Rank */}
            <div className="text-2xl w-10 text-center flex-shrink-0">{RANK_ICONS[idx]}</div>

            {/* Drink name */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className="text-lg md:text-xl font-black tracking-tight"
                  style={{ color: drink.brandColor }}
                >
                  {drink.name}
                </span>
                <span className="text-xs text-gray-500">{drink.subtitle}</span>
              </div>
              <div className="flex items-center gap-3 mt-1">
                <span className="text-xs text-gray-500">
                  Aura: <span className="text-gray-300">{auraAvg.toFixed(1)}</span>
                </span>
                {hasUserRatings && (
                  <span className="text-xs text-gray-500">
                    Community:{' '}
                    <span className="text-neon-green">
                      {aggregates[drink.name].overallAverage.toFixed(1)}
                    </span>
                    <span className="text-gray-600 ml-1">
                      ({userCount} {userCount === 1 ? 'rating' : 'ratings'})
                    </span>
                  </span>
                )}
                {!hasUserRatings && (
                  <span className="text-xs text-gray-600">No community ratings yet</span>
                )}
              </div>
            </div>

            {/* Score bar */}
            <div className="hidden md:flex flex-col items-end gap-1 w-40">
              <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${(compositeScore / 10) * 100}%`,
                    backgroundColor: drink.brandColor,
                    boxShadow: `0 0 8px ${drink.brandColor}`,
                  }}
                />
              </div>
            </div>

            {/* Score */}
            <div className="flex-shrink-0 text-right">
              <div
                className="text-2xl md:text-3xl font-black tabular-nums"
                style={{ color: drink.brandColor }}
              >
                {compositeScore.toFixed(1)}
              </div>
              <div className="text-xs text-gray-600">/ 10</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
