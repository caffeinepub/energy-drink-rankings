import { useState, useCallback } from 'react';
import { DRINKS, CATEGORIES, DrinkName, CategoryName, DrinkScores } from '../data/auraScores';

const STORAGE_KEY = 'energy_drink_ratings_v1';

export interface DrinkRatingEntry {
  scores: DrinkScores;
  timestamp: number;
}

export interface DrinkAggregate {
  averages: DrinkScores;
  overallAverage: number;
  count: number;
}

export type AllAggregates = Record<DrinkName, DrinkAggregate>;

function emptyScores(): DrinkScores {
  return Object.fromEntries(CATEGORIES.map((c) => [c, 5])) as DrinkScores;
}

function computeAggregates(allRatings: Record<string, DrinkRatingEntry[]>): AllAggregates {
  const result = {} as AllAggregates;
  for (const drink of DRINKS) {
    const entries = allRatings[drink.name] || [];
    if (entries.length === 0) {
      result[drink.name] = {
        averages: emptyScores(),
        overallAverage: 0,
        count: 0,
      };
    } else {
      const sums = Object.fromEntries(CATEGORIES.map((c) => [c, 0])) as DrinkScores;
      for (const entry of entries) {
        for (const cat of CATEGORIES) {
          sums[cat] += entry.scores[cat];
        }
      }
      const averages = Object.fromEntries(
        CATEGORIES.map((c) => [c, parseFloat((sums[c] / entries.length).toFixed(2))])
      ) as DrinkScores;
      const overallAverage = parseFloat(
        ((Object.values(averages) as number[]).reduce((a, b) => a + b, 0) / CATEGORIES.length).toFixed(2)
      );
      result[drink.name] = { averages, overallAverage, count: entries.length };
    }
  }
  return result;
}

function loadFromStorage(): Record<string, DrinkRatingEntry[]> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, DrinkRatingEntry[]>;
  } catch {
    return {};
  }
}

function saveToStorage(data: Record<string, DrinkRatingEntry[]>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore
  }
}

export function useUserRatings() {
  const [allRatings, setAllRatings] = useState<Record<string, DrinkRatingEntry[]>>(() =>
    loadFromStorage()
  );

  const aggregates: AllAggregates = computeAggregates(allRatings);

  const submitRating = useCallback((drinkName: DrinkName, scores: DrinkScores) => {
    setAllRatings((prev) => {
      const updated = { ...prev };
      const existing = updated[drinkName] || [];
      updated[drinkName] = [...existing, { scores, timestamp: Date.now() }];
      saveToStorage(updated);
      return updated;
    });
  }, []);

  return { aggregates, submitRating };
}
