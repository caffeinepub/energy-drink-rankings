import React, { useState } from 'react';
import { useAddCommunityDrink } from '../hooks/useQueries';
import { CATEGORIES, CategoryName } from '../data/auraScores';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Loader2, Plus, ChevronDown, ChevronUp } from 'lucide-react';

const CATEGORY_ICONS: Record<CategoryName, string> = {
  'Taste': '👅',
  'Wakefulness': '👁️',
  'Energy': '⚡',
  'Caffeine Content': '☕',
  'Health Status': '💚',
  'Value for Money': '💰',
  'Ingredient Transparency': '🔬',
};

type SliderScores = Record<CategoryName, number>;

function defaultScores(): SliderScores {
  return Object.fromEntries(CATEGORIES.map((c) => [c, 5])) as SliderScores;
}

export default function AddDrinkForm() {
  const [expanded, setExpanded] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [scores, setScores] = useState<SliderScores>(defaultScores());
  const [success, setSuccess] = useState(false);

  const addDrink = useAddCommunityDrink();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    try {
      await addDrink.mutateAsync({
        name: name.trim(),
        description: description.trim() || null,
      });

      setName('');
      setDescription('');
      setScores(defaultScores());
      setExpanded(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch {
      // error handled by mutation state
    }
  };

  return (
    <div className="bg-card-dark border border-white/10 rounded-2xl overflow-hidden mb-8">
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="w-full flex items-center justify-between px-6 py-4 hover:bg-white/5 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-neon-green/20 border border-neon-green/40 flex items-center justify-center">
            <Plus className="w-4 h-4 text-neon-green" />
          </div>
          <span className="font-bold text-white">Add a New Drink</span>
        </div>
        {expanded ? (
          <ChevronUp className="w-5 h-5 text-gray-500" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-500" />
        )}
      </button>

      {expanded && (
        <form onSubmit={handleSubmit} className="px-6 pb-6 space-y-5 border-t border-white/10 pt-5">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="drink-name" className="text-gray-300 text-sm">
                Drink Name <span className="text-neon-blue">*</span>
              </Label>
              <Input
                id="drink-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Prime Energy"
                className="bg-white/5 border-white/20 text-white placeholder:text-gray-600 focus:border-neon-blue"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="drink-desc" className="text-gray-300 text-sm">
                Short Description{' '}
                <span className="text-gray-600">(optional)</span>
              </Label>
              <Textarea
                id="drink-desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g. Logan Paul's hydration-focused energy drink"
                className="bg-white/5 border-white/20 text-white placeholder:text-gray-600 focus:border-neon-blue resize-none"
                rows={2}
              />
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-gray-400 text-sm font-medium">Your Initial Ratings (0–10)</p>
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
              {CATEGORIES.map((cat) => (
                <div key={cat} className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="flex items-center gap-1.5 text-gray-400 text-xs font-medium">
                      <span>{CATEGORY_ICONS[cat]}</span>
                      <span>{cat}</span>
                    </label>
                    <span className="text-neon-blue text-sm font-black tabular-nums">
                      {scores[cat].toFixed(1)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={10}
                    step={0.1}
                    value={scores[cat]}
                    onChange={(e) =>
                      setScores((prev) => ({ ...prev, [cat]: parseFloat(e.target.value) }))
                    }
                    className="w-full h-2 rounded-full appearance-none cursor-pointer slider-thumb"
                    style={{
                      background: `linear-gradient(to right, #00e5ff 0%, #00e5ff ${(scores[cat] / 10) * 100}%, rgba(255,255,255,0.08) ${(scores[cat] / 10) * 100}%, rgba(255,255,255,0.08) 100%)`,
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          {addDrink.isError && (
            <p className="text-red-400 text-sm">
              Failed to add drink. Please try again.
            </p>
          )}

          <div className="flex items-center gap-3 pt-1">
            <Button
              type="submit"
              disabled={!name.trim() || addDrink.isPending}
              className="bg-neon-green/90 text-black hover:bg-neon-green font-bold px-6"
            >
              {addDrink.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  Adding...
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Drink
                </>
              )}
            </Button>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="text-gray-500 hover:text-gray-300 text-sm transition-colors"
            >
              Cancel
            </button>
            {success && (
              <span className="text-neon-green text-sm font-semibold">✓ Drink added!</span>
            )}
          </div>
        </form>
      )}
    </div>
  );
}
