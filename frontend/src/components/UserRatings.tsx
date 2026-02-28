import React from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { DRINKS, DrinkName, DrinkScores } from '../data/auraScores';
import { AllAggregates } from '../hooks/useUserRatings';
import UserRatingCard from './UserRatingCard';
import AddDrinkForm from './AddDrinkForm';
import CommunityDrinkCard from './CommunityDrinkCard';
import { useListCommunityDrinks } from '../hooks/useQueries';
import { Skeleton } from '@/components/ui/skeleton';
import { Users } from 'lucide-react';

interface Props {
  aggregates: AllAggregates;
  submitRating: (drinkName: DrinkName, scores: DrinkScores) => void;
}

export default function UserRatings({ aggregates, submitRating }: Props) {
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const { data: communityDrinks = [], isLoading: drinksLoading } = useListCommunityDrinks();

  return (
    <section id="community" className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="flex items-center gap-3 mb-4">
        <Users className="w-7 h-7 text-neon-blue" />
        <div>
          <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
            Community Ratings
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            {isAuthenticated
              ? 'Rate each drink and add new ones to the community database.'
              : 'Log in to submit your ratings and add new drinks.'}
          </p>
        </div>
      </div>

      {/* Add Drink Form — authenticated only */}
      {isAuthenticated && (
        <div className="mt-8">
          <AddDrinkForm />
        </div>
      )}

      {/* Original 5 drinks */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 mt-8">
        {DRINKS.map((drink) => (
          <UserRatingCard
            key={drink.name}
            drink={drink}
            aggregate={aggregates[drink.name]}
            onSubmit={submitRating}
          />
        ))}
      </div>

      {/* Community drinks */}
      {drinksLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 mt-8">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-64 rounded-2xl bg-white/5" />
          ))}
        </div>
      ) : communityDrinks.length > 0 ? (
        <>
          <div className="flex items-center gap-3 my-8">
            <div className="h-px flex-1 bg-white/10" />
            <span className="text-white/30 text-xs font-medium uppercase tracking-widest px-3">
              Community Submitted
            </span>
            <div className="h-px flex-1 bg-white/10" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {communityDrinks.map((drink) => (
              <CommunityDrinkCard key={drink.id.toString()} drink={drink} />
            ))}
          </div>
        </>
      ) : null}
    </section>
  );
}
