import { DrinkData, CATEGORIES, CategoryName, DrinkScores } from '../data/auraScores';
import { DrinkAggregate } from '../hooks/useUserRatings';
import RadarChartCard from './RadarChartCard';

interface Props {
  drink: DrinkData;
  aggregate: DrinkAggregate;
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

function ScoreBar({ value, color }: { value: number; color: string }) {
  return (
    <div className="flex-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-500"
        style={{ width: `${(value / 10) * 100}%`, backgroundColor: color }}
      />
    </div>
  );
}

export default function AuraRatingCard({ drink, aggregate }: Props) {
  const hasUserRatings = aggregate.count > 0;
  const auraAvg = (Object.values(drink.scores) as number[]).reduce((a, b) => a + b, 0) / CATEGORIES.length;

  return (
    <div
      className="rounded-2xl border border-white/5 bg-card-dark overflow-hidden hover:border-white/10 transition-all duration-300 group"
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
          <h3
            className="text-xl font-black tracking-tight"
            style={{ color: drink.brandColor }}
          >
            {drink.name}
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">{drink.subtitle}</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-black text-white">
            {auraAvg.toFixed(1)}
          </div>
          <div className="text-xs text-gray-500">Aura avg</div>
        </div>
      </div>

      {/* Radar chart */}
      <div className="px-4 pt-4">
        <RadarChartCard
          auraScores={drink.scores}
          userScores={hasUserRatings ? aggregate.averages : null}
          brandColor={drink.brandColor}
          hasUserRatings={hasUserRatings}
        />
        {!hasUserRatings && (
          <p className="text-center text-xs text-gray-600 -mt-2 mb-2">
            Submit a rating to see community overlay
          </p>
        )}
      </div>

      {/* Category scores */}
      <div className="px-5 pb-5 space-y-2.5">
        {CATEGORIES.map((cat) => (
          <div key={cat} className="flex items-center gap-3">
            <span className="text-sm w-4">{CATEGORY_ICONS[cat]}</span>
            <span className="text-xs text-gray-400 w-28 flex-shrink-0">{cat}</span>
            <ScoreBar value={drink.scores[cat]} color={drink.brandColor} />
            <span
              className="text-sm font-bold tabular-nums w-8 text-right"
              style={{ color: drink.brandColor }}
            >
              {drink.scores[cat].toFixed(1)}
            </span>
            {hasUserRatings && (
              <span className="text-xs text-neon-blue tabular-nums w-8 text-right">
                {aggregate.averages[cat].toFixed(1)}
              </span>
            )}
          </div>
        ))}
        {hasUserRatings && (
          <div className="flex items-center gap-2 pt-1 border-t border-white/5">
            <span className="text-xs text-gray-600">Legend:</span>
            <span className="text-xs font-semibold" style={{ color: drink.brandColor }}>■ Aura</span>
            <span className="text-xs font-semibold text-neon-blue">■ Community</span>
          </div>
        )}
      </div>
    </div>
  );
}
