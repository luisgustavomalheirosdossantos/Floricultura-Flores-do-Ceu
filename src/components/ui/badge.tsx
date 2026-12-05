import * as React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'green' | 'rose' | 'lilac' | 'beige';
}

const badgeVariants: Record<NonNullable<BadgeProps['variant']>, string> = {
  green: 'bg-flora-green-100 text-flora-green-800 border-flora-green-700/15',
  rose: 'bg-flora-rose-100 text-flora-rose-600 border-flora-rose-400/20',
  lilac: 'bg-flora-lilac-100 text-flora-lilac-600 border-flora-lilac-400/20',
  beige: 'bg-flora-beige-200 text-flora-green-900 border-flora-beige-300',
};

export const Badge: React.FC<BadgeProps> = ({
  className,
  variant = 'green',
  ...props
}) => {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide',
        badgeVariants[variant],
        className
      )}
      {...props}
    />
  );
};
