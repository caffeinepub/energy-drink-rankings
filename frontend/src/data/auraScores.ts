export type DrinkName = 'Red Bull' | 'Vuka' | 'Celsius' | 'Monster' | 'Ghost';
export type CategoryName =
  | 'Taste'
  | 'Wakefulness'
  | 'Energy'
  | 'Caffeine Content'
  | 'Health Status'
  | 'Value for Money'
  | 'Ingredient Transparency';

export const CATEGORIES: CategoryName[] = [
  'Taste',
  'Wakefulness',
  'Energy',
  'Caffeine Content',
  'Health Status',
  'Value for Money',
  'Ingredient Transparency',
];

export const CATEGORY_SHORT: Record<CategoryName, string> = {
  'Taste': 'Taste',
  'Wakefulness': 'Wakefulness',
  'Energy': 'Energy',
  'Caffeine Content': 'Caffeine',
  'Health Status': 'Health',
  'Value for Money': 'Value',
  'Ingredient Transparency': 'Transparency',
};

// Alias used by new components (AddDrinkForm, CommunityDrinkCard, UserRatingCard)
export const CATEGORY_LABELS: Record<CategoryName, string> = CATEGORY_SHORT;

export type DrinkScores = Record<CategoryName, number>;

export interface DrinkData {
  name: DrinkName;
  subtitle: string;
  brandColor: string;
  brandColorRgb: string;
  scores: DrinkScores;
}

export const DRINKS: DrinkData[] = [
  {
    name: 'Red Bull',
    subtitle: '8.4 fl oz · 80mg caffeine',
    brandColor: '#C8102E',
    brandColorRgb: '200,16,46',
    scores: {
      'Taste': 7.2,
      'Wakefulness': 7.5,
      'Energy': 7.0,
      'Caffeine Content': 6.0,
      'Health Status': 5.5,
      'Value for Money': 6.0,
      'Ingredient Transparency': 6.5,
    },
  },
  {
    name: 'Vuka',
    subtitle: '12 fl oz · 80mg caffeine',
    brandColor: '#00C896',
    brandColorRgb: '0,200,150',
    scores: {
      'Taste': 6.8,
      'Wakefulness': 6.5,
      'Energy': 6.5,
      'Caffeine Content': 6.0,
      'Health Status': 7.5,
      'Value for Money': 7.0,
      'Ingredient Transparency': 8.0,
    },
  },
  {
    name: 'Celsius',
    subtitle: '12 fl oz · 200mg caffeine',
    brandColor: '#FF6B35',
    brandColorRgb: '255,107,53',
    scores: {
      'Taste': 7.5,
      'Wakefulness': 8.5,
      'Energy': 8.5,
      'Caffeine Content': 9.0,
      'Health Status': 7.0,
      'Value for Money': 7.5,
      'Ingredient Transparency': 7.5,
    },
  },
  {
    name: 'Monster',
    subtitle: '16 fl oz · 160mg caffeine',
    brandColor: '#39FF14',
    brandColorRgb: '57,255,20',
    scores: {
      'Taste': 8.0,
      'Wakefulness': 8.0,
      'Energy': 8.0,
      'Caffeine Content': 8.0,
      'Health Status': 4.5,
      'Value for Money': 8.5,
      'Ingredient Transparency': 5.5,
    },
  },
  {
    name: 'Ghost',
    subtitle: '16 fl oz · 200mg caffeine',
    brandColor: '#8B5CF6',
    brandColorRgb: '139,92,246',
    scores: {
      'Taste': 8.8,
      'Wakefulness': 8.5,
      'Energy': 8.5,
      'Caffeine Content': 9.0,
      'Health Status': 7.5,
      'Value for Money': 7.0,
      'Ingredient Transparency': 9.0,
    },
  },
];

// Also export as `drinks` for any new components that use the lowercase alias
export const drinks = DRINKS;

export function getAuraAverage(scores: DrinkScores): number {
  const vals = Object.values(scores) as number[];
  return parseFloat((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2));
}

export function averageScores(scores: DrinkScores): number {
  return getAuraAverage(scores);
}
