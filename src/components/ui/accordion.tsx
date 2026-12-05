import * as React from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface AccordionItemData {
  id: string;
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItemData[];
  className?: string;
}

export const Accordion: React.FC<AccordionProps> = ({ items, className }) => {
  const [openId, setOpenId] = React.useState<string | null>(items[0]?.id ?? null);

  return (
    <div className={cn('space-y-3', className)}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className={cn(
              'rounded-2xl border transition-all duration-200 bg-white',
              isOpen
                ? 'border-flora-green-700/30 shadow-md shadow-flora-green-900/5'
                : 'border-flora-beige-200 hover:border-flora-beige-300'
            )}
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-6 py-4.5 text-left cursor-pointer"
            >
              <span className="font-semibold text-base sm:text-lg text-flora-green-950 leading-snug">
                {item.question}
              </span>
              <span
                className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200',
                  isOpen
                    ? 'bg-flora-green-800 text-white rotate-180'
                    : 'bg-flora-beige-100 text-flora-green-800'
                )}
              >
                <ChevronDown className="w-4 h-4" />
              </span>
            </button>

            <div
              className={cn(
                'grid transition-all duration-200 ease-in-out',
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              )}
            >
              <div className="overflow-hidden">
                <p className="px-6 pb-5 text-sm sm:text-base text-flora-green-900/75 leading-relaxed border-t border-flora-beige-100 pt-3">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
