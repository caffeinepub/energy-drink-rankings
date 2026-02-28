import { DRINKS } from '../data/auraScores';
import { AllAggregates } from '../hooks/useUserRatings';
import AuraRatingCard from './AuraRatingCard';
import { Star } from 'lucide-react';

interface Props {
  aggregates: AllAggregates;
}

export default function AuraRatings({ aggregates }: Props) {
  return (
    <div className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="flex items-center gap-3 mb-4">
        <Star className="w-7 h-7 text-yellow-400" />
        <div>
          <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
            Aura Ratings
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Research-based scores across 7 categories
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 mt-8">
        {DRINKS.map((drink) => (
          <AuraRatingCard
            key={drink.name}
            drink={drink}
            aggregate={aggregates[drink.name]}
          />
        ))}
      </div>
    </div>
  );
}
