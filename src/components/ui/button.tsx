import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'ghost' | 'rose' | 'lilac';
  size?: 'default' | 'sm' | 'lg' | 'icon';
}

const variantClasses: Record<NonNullable<ButtonProps['variant']>, string> = {
  default:
    'bg-flora-green-800 text-white hover:bg-flora-green-900 shadow-sm hover:shadow-md',
  secondary:
    'bg-flora-beige-200 text-flora-green-900 hover:bg-flora-beige-300',
  outline:
    'border border-flora-green-800/25 bg-white/80 text-flora-green-900 hover:bg-flora-green-50 hover:border-flora-green-800/50',
  ghost:
    'text-flora-green-900 hover:bg-flora-green-50',
  rose:
    'bg-flora-rose-500 text-white hover:bg-flora-rose-600 shadow-sm hover:shadow-md',
  lilac:
    'bg-flora-lilac-100 text-flora-lilac-600 hover:bg-flora-lilac-200',
};

const sizeClasses: Record<NonNullable<ButtonProps['size']>, string> = {
  default: 'h-10 px-5 py-2 text-sm',
  sm: 'h-9 px-3.5 text-xs',
  lg: 'h-12 px-7 text-base',
  icon: 'h-10 w-10',
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', type = 'button', ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          'inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flora-green-700/40 disabled:pointer-events-none disabled:opacity-50 cursor-pointer active:scale-[0.98]',
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';
