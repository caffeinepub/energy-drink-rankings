import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Hero from './components/Hero';
import Leaderboard from './components/Leaderboard';
import AuraRatings from './components/AuraRatings';
import UserRatings from './components/UserRatings';
import CompareSection from './components/CompareSection';
import Footer from './components/Footer';
import ProfileSetupModal from './components/ProfileSetupModal';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import { useGetCallerUserProfile } from './hooks/useQueries';
import { useUserRatings } from './hooks/useUserRatings';

const queryClient = new QueryClient();

function AppContent() {
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;

  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  const { aggregates, submitRating } = useUserRatings();

  return (
    <div className="min-h-screen bg-app-dark text-app-light font-sans">
      <ProfileSetupModal open={showProfileSetup} />
      <Hero />
      <main>
        <section id="leaderboard">
          <Leaderboard aggregates={aggregates} />
        </section>
        <section id="aura-ratings">
          <AuraRatings aggregates={aggregates} />
        </section>
        <section id="user-ratings">
          <UserRatings aggregates={aggregates} submitRating={submitRating} />
        </section>
        <section id="compare">
          <CompareSection aggregates={aggregates} />
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}
