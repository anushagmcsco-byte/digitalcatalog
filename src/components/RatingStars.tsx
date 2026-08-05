import React, { useState } from 'react';
import { Star } from 'lucide-react';

interface RatingStarsProps {
  rating: number; // 0 to 5 (can be decimal for average rating)
  maxStars?: number;
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
  onRate?: (newRating: number) => void;
  showNumeric?: boolean;
  ratingsCount?: number;
  className?: string;
}

export const RatingStars: React.FC<RatingStarsProps> = ({
  rating,
  maxStars = 5,
  size = 'md',
  interactive = false,
  onRate,
  showNumeric = true,
  ratingsCount,
  className = ''
}) => {
  const [hoverRating, setHoverRating] = useState<number | null>(null);

  const starSizes = {
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };

  const textSizes = {
    sm: 'text-xs',
    md: 'text-sm font-medium',
    lg: 'text-base font-semibold'
  };

  const displayRating = hoverRating !== null ? hoverRating : rating;

  const handleStarClick = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (interactive && onRate) {
      onRate(index);
    }
  };

  return (
    <div className={`inline-flex items-center gap-1.5 ${className}`}>
      <div className="flex items-center gap-0.5" onMouseLeave={() => setHoverRating(null)}>
        {Array.from({ length: maxStars }).map((_, i) => {
          const starValue = i + 1;
          const isFilled = displayRating >= starValue;
          const isHalf = !isFilled && displayRating > i && displayRating < starValue;

          return (
            <button
              key={i}
              type="button"
              disabled={!interactive}
              onClick={(e) => handleStarClick(starValue, e)}
              onMouseEnter={() => interactive && setHoverRating(starValue)}
              className={`relative focus:outline-hidden transition-transform ${
                interactive
                  ? 'cursor-pointer hover:scale-125 active:scale-100 p-0.5'
                  : 'cursor-default'
              }`}
              title={interactive ? `Rate ${starValue} out of ${maxStars} stars` : `${rating.toFixed(1)} / 5`}
            >
              <Star
                className={`${starSizes[size]} transition-colors ${
                  isFilled
                    ? 'fill-amber-400 text-amber-400'
                    : isHalf
                    ? 'fill-amber-300/50 text-amber-400'
                    : 'fill-slate-100 text-slate-300 dark:fill-slate-800 dark:text-slate-600'
                }`}
              />
            </button>
          );
        })}
      </div>

      {showNumeric && (
        <span className={`text-slate-700 dark:text-slate-200 ${textSizes[size]}`}>
          {rating > 0 ? rating.toFixed(1) : 'Unrated'}
          {ratingsCount !== undefined && (
            <span className="text-slate-400 font-normal ml-1 text-xs">
              ({ratingsCount.toLocaleString()})
            </span>
          )}
        </span>
      )}
    </div>
  );
};
