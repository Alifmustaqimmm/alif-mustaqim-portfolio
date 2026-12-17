import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B] disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
  {
    variants: {
      variant: {
        default:
          'bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] text-[#FAFAFA] shadow-[0_0_24px_-4px_rgba(139,92,246,0.55)] hover:shadow-[0_0_32px_-2px_rgba(168,85,247,0.75)] hover:brightness-110',
        secondary:
          'bg-[#18181B] text-[#FAFAFA] border border-white/10 hover:border-[#8B5CF6]/50 hover:bg-[#18181B]/90',
        outline:
          'border border-[#8B5CF6]/40 bg-transparent text-[#C4B5FD] hover:bg-[#8B5CF6]/15 hover:text-[#FAFAFA] hover:border-[#A855F7]',
        ghost:
          'text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-white/5',
        destructive:
          'bg-red-500/15 text-red-300 border border-red-500/30 hover:bg-red-500/25 hover:text-red-200',
      },
      size: {
        default: 'h-10 px-5 py-2',
        sm: 'h-8 rounded-lg px-3 text-xs',
        lg: 'h-12 rounded-xl px-7 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
