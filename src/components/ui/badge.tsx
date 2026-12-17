import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors',
  {
    variants: {
      variant: {
        default:
          'border-[#8B5CF6]/35 bg-[#8B5CF6]/15 text-[#C4B5FD]',
        secondary:
          'border-white/10 bg-white/5 text-[#A1A1AA]',
        success:
          'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
        warning:
          'border-amber-500/30 bg-amber-500/10 text-amber-300',
        destructive:
          'border-red-500/30 bg-red-500/10 text-red-300',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
