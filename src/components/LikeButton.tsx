import { Heart } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_COPY, formatNumber } from '../i18n/ui';
import { soundEngine } from '../utils/soundEngine';

interface LikeButtonProps {
  artworkId: string;
  isLiked: boolean;
  onToggleLike: (artworkId: string) => void;
  artworkTitle?: string;
  likeCount?: number;
  showCount?: boolean;
  variant?: 'floating' | 'pill' | 'compact';
  className?: string;
}

export function LikeButton({
  artworkId,
  isLiked,
  onToggleLike,
  artworkTitle,
  likeCount,
  showCount = true,
  variant = 'floating',
  className = ''
}: LikeButtonProps) {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].like;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    soundEngine.playTap();
    onToggleLike(artworkId);
  };

  const label = isLiked ? copy.removeAria(artworkTitle) : copy.addAria(artworkTitle);

  if (variant === 'pill') {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-label={label}
        aria-pressed={isLiked}
        style={{
          borderColor: isLiked ? '#C23B22' : 'var(--ui-card-border, #C3B693)',
          backgroundColor: isLiked ? '#C23B22' : 'var(--ui-card-bg, #DFD9B5)',
          color: isLiked ? '#FFFFFF' : 'var(--ui-text-color, #3E352B)'
        }}
        className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold border transition-all duration-200 hover:scale-[1.03] active:scale-95 shadow-xs ${className}`}
      >
        <Heart
          className={`w-4 h-4 transition-transform ${
            isLiked ? 'fill-white text-white scale-110' : 'text-current'
          }`}
          strokeWidth={2.4}
        />
        <span>{isLiked ? copy.liked : copy.like}</span>
        {likeCount !== undefined && showCount && (
          <span
            className={`tabular-nums font-bold text-xs px-2 py-0.5 rounded-full ${
              isLiked ? 'bg-black/25 text-white' : 'bg-black/10 text-current'
            }`}
          >
            {formatNumber(likeCount, lang)}
          </span>
        )}
      </button>
    );
  }

  if (variant === 'compact') {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-label={label}
        aria-pressed={isLiked}
        style={{
          backgroundColor: isLiked ? '#C23B22' : 'var(--ui-card-bg, rgba(223, 217, 181, 0.9))',
          color: isLiked ? '#FFFFFF' : 'var(--ui-accent, #3E352B)'
        }}
        className={`p-1.5 rounded-full border border-[var(--ui-card-border, #C3B693)] shadow-xs transition-all duration-200 hover:scale-110 active:scale-95 ${className}`}
      >
        <Heart
          className={`w-4 h-4 ${isLiked ? 'fill-white text-white' : 'text-current'}`}
          strokeWidth={2.4}
        />
      </button>
    );
  }

  // Floating button for artwork cards & hero
  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={label}
      aria-pressed={isLiked}
      className={`p-2 rounded-full backdrop-blur-md shadow-md transition-all duration-200 hover:scale-115 active:scale-90 inline-flex items-center gap-1.5 ${
        isLiked
          ? 'bg-[#C23B22] text-white shadow-red-950/40 ring-2 ring-white/70'
          : 'bg-[#3E352B]/75 hover:bg-[#3E352B]/90 text-white/95'
      } ${className}`}
    >
      <Heart
        className={`w-4 h-4 transition-transform ${
          isLiked ? 'fill-white text-white scale-110' : 'text-white'
        }`}
        strokeWidth={2.4}
      />
      {likeCount !== undefined && showCount && (
        <span className="text-[11px] font-bold tabular-nums pl-1 pr-0.5 text-white">
          {formatNumber(likeCount, lang)}
        </span>
      )}
    </button>
  );
}
