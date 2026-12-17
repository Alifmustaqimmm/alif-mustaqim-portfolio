import * as React from 'react';
import { cn } from '@/lib/utils';

const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex h-10 w-full rounded-xl border border-white/10 bg-[#09090B]/80 px-3.5 py-2 text-sm text-[#FAFAFA] placeholder:text-[#A1A1AA]/60 transition-colors focus-visible:outline-none focus-visible:border-[#A855F7] focus-visible:ring-2 focus-visible:ring-[#8B5CF6]/30 disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';

export { Input };
