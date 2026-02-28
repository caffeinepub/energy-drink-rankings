import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from 'recharts';
import { CATEGORIES, CATEGORY_SHORT, CategoryName } from '../data/auraScores';

interface Props {
  auraScores: Record<CategoryName, number>;
  userScores?: Record<CategoryName, number> | null;
  brandColor: string;
  hasUserRatings: boolean;
}

export default function RadarChartCard({ auraScores, userScores, brandColor, hasUserRatings }: Props) {
  const data = CATEGORIES.map((cat) => ({
    category: CATEGORY_SHORT[cat],
    Aura: auraScores[cat],
    Community: hasUserRatings && userScores ? userScores[cat] : null,
  }));

  return (
    <ResponsiveContainer width="100%" height={260}>
      <RadarChart data={data} margin={{ top: 10, right: 20, bottom: 10, left: 20 }}>
        <PolarGrid stroke="rgba(255,255,255,0.08)" />
        <PolarAngleAxis
          dataKey="category"
          tick={{ fill: '#9ca3af', fontSize: 10, fontWeight: 600 }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: '#0f0f1a',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '8px',
            color: '#fff',
            fontSize: '12px',
          }}
        />
        <Radar
          name="Aura"
          dataKey="Aura"
          stroke={brandColor}
          fill={brandColor}
          fillOpacity={0.25}
          strokeWidth={2}
          dot={{ fill: brandColor, r: 3 }}
        />
        {hasUserRatings && userScores && (
          <Radar
            name="Community"
            dataKey="Community"
            stroke="#00e5ff"
            fill="#00e5ff"
            fillOpacity={0.12}
            strokeWidth={2}
            strokeDasharray="4 2"
            dot={{ fill: '#00e5ff', r: 3 }}
          />
        )}
        <Legend
          wrapperStyle={{ fontSize: '11px', color: '#9ca3af', paddingTop: '4px' }}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}
