import { ChevronLeft, ChevronRight } from 'lucide-react';

interface NavigationControlsProps {
  currentSlide: number;
  totalSlides: number;
  onNext: () => void;
  onPrev: () => void;
  onGoToSlide: (index: number) => void;
}

export default function NavigationControls({
  currentSlide,
  totalSlides,
  onNext,
  onPrev,
  onGoToSlide,
}: NavigationControlsProps) {
  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 w-full px-4">
      {/* Progress Bar */}
      <div className="w-full max-w-md h-1 bg-card/50 rounded-full overflow-hidden border border-border/50">
        <div
          className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-300"
          style={{ width: `${((currentSlide + 1) / totalSlides) * 100}%` }}
        />
      </div>

      {/* Main Controls */}
      <div className="flex items-center gap-4 bg-card/80 backdrop-blur-sm border border-border rounded-full px-3 py-2">
        {/* Previous Button */}
        <button
          onClick={onPrev}
          className="p-2 hover:bg-secondary/50 rounded-full transition-colors"
          aria-label="Previous slide"
        >
          <ChevronLeft size={20} />
        </button>

        {/* Slide Counter */}
        <div className="text-sm text-muted-foreground min-w-fit font-mono">
          {currentSlide + 1} / {totalSlides}
        </div>

        {/* Dot Indicators */}
        <div className="flex items-center gap-1.5">
          {Array.from({ length: totalSlides }).map((_, i) => (
            <button
              key={i}
              onClick={() => onGoToSlide(i)}
              className={`rounded-full transition-all ${
                i === currentSlide
                  ? 'w-2.5 h-2.5 bg-accent'
                  : 'w-1.5 h-1.5 bg-muted hover:bg-muted-foreground'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Next Button */}
        <button
          onClick={onNext}
          className="p-2 hover:bg-secondary/50 rounded-full transition-colors"
          aria-label="Next slide"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
