import { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { BarChart2 } from 'lucide-react';
import { DRINKS, CATEGORIES, CategoryName } from '../data/auraScores';
import { AllAggregates } from '../hooks/useUserRatings';

interface Props {
  aggregates: AllAggregates;
}

export default function CompareSection({ aggregates }: Props) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryName>('Taste');

  const chartData = useMemo(() => {
    return DRINKS.map((drink) => {
      const userAgg = aggregates[drink.name];
      return {
        name: drink.name,
        Aura: drink.scores[selectedCategory],
        Community: userAgg.count > 0 ? userAgg.averages[selectedCategory] : 0,
        color: drink.brandColor,
      };
    });
  }, [selectedCategory, aggregates]);

  const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) => {
    if (active && payload && payload.length) {
      const drink = DRINKS.find((d) => d.name === label);
      return (
        <div className="bg-app-darker border border-white/10 rounded-xl p-3 text-sm">
          <p className="font-bold mb-1" style={{ color: drink?.brandColor }}>
            {label}
          </p>
          {payload.map((entry) => (
            <p key={entry.name} style={{ color: entry.color }}>
              {entry.name}: <span className="font-bold">{entry.value.toFixed(1)}</span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="py-20 px-6 md:px-12 max-w-5xl mx-auto" id="compare">
      <div className="flex items-center gap-3 mb-4">
        <BarChart2 className="w-7 h-7 text-purple-400" />
        <div>
          <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
            Category Compare
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Side-by-side comparison across all drinks for a selected category
          </p>
        </div>
      </div>

      {/* Category selector */}
      <div className="flex flex-wrap gap-2 mt-8 mb-8">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className="px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200"
            style={
              selectedCategory === cat
                ? {
                    backgroundColor: 'rgba(139,92,246,0.25)',
                    border: '1px solid #8B5CF6',
                    color: '#c4b5fd',
                  }
                : {
                    backgroundColor: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: '#6b7280',
                  }
            }
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Chart */}
      <div className="rounded-2xl border border-white/5 bg-card-dark p-6">
        <h3 className="text-lg font-bold text-white mb-6">
          <span className="text-purple-400">{selectedCategory}</span> — All Drinks
        </h3>
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis
              dataKey="name"
              tick={{ fill: '#9ca3af', fontSize: 12, fontWeight: 600 }}
              axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
              tickLine={false}
            />
            <YAxis
              domain={[0, 10]}
              tick={{ fill: '#6b7280', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
            <Legend
              wrapperStyle={{ fontSize: '12px', color: '#9ca3af', paddingTop: '12px' }}
            />
            <Bar dataKey="Aura" name="Aura" radius={[4, 4, 0, 0]} maxBarSize={40}>
              {chartData.map((entry) => (
                <Cell key={entry.name} fill={entry.color} fillOpacity={0.85} />
              ))}
            </Bar>
            <Bar
              dataKey="Community"
              name="Community"
              fill="#00e5ff"
              fillOpacity={0.6}
              radius={[4, 4, 0, 0]}
              maxBarSize={40}
            />
          </BarChart>
        </ResponsiveContainer>

        <p className="text-xs text-gray-600 text-center mt-4">
          Community bars show 0 when no ratings have been submitted for that drink
        </p>
      </div>
    </div>
  );
}
