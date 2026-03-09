import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface QuestionRevealProps {
  question: string;
  children: React.ReactNode;
}

export default function QuestionReveal({
  question,
  children,
}: QuestionRevealProps) {
  const [isRevealed, setIsRevealed] = useState(false);

  return (
    <div className="space-y-6">
      {/* Question */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-foreground text-balance">
          {question}
        </h2>
      </div>

      {/* Reveal Button */}
      <div className="flex justify-center">
        <button
          onClick={() => setIsRevealed(!isRevealed)}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg border-2 font-semibold transition-all duration-300 ${
            isRevealed
              ? 'bg-primary/20 border-primary text-primary'
              : 'bg-card/30 border-primary/50 text-primary/70 hover:bg-card/50 hover:border-primary'
          }`}
        >
          <span>
            {isRevealed ? 'Hide' : 'Reveal'} Answer
          </span>
          <ChevronDown
            size={20}
            className={`transform transition-transform duration-300 ${
              isRevealed ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>

      {/* Revealed Content */}
      {isRevealed && (
        <div className="animate-slide-up">
          {children}
        </div>
      )}
    </div>
  );
}
