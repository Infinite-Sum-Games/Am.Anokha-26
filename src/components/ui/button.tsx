import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        // Primary button: Vibrant orange with white text, strong glow, and blue border on hover
        default: `
          bg-anokha-orange-500 
          text-white 
          shadow-[0_0_10px_rgba(255,115,0,0.6)] 
          border-2 
          border-transparent 
          hover:bg-anokha-orange-600 
          hover:border-anokha-blue-400 
          focus:ring-2 
          focus:ring-anokha-orange-300 
          transition 
          duration-200 
          ease-in-out
        `
          .trim()
          .replace(/\s+/g, ' '),

        // Destructive button: Red background with proper contrast
        destructive: `
          bg-destructive 
          text-destructive-foreground 
          shadow-sm 
          hover:bg-destructive/90 
          focus:ring-2 
          focus:ring-red-400 
          transition 
          duration-200 
          ease-in-out
        `
          .trim()
          .replace(/\s+/g, ' '),

        // Outline button: Simple border with hover accent
        outline: `
          border 
          border-input 
          bg-background 
          text-foreground 
          shadow-sm 
          hover:bg-accent 
          hover:text-accent-foreground 
          focus:ring-2 
          focus:ring-accent 
          transition 
          duration-200 
          ease-in-out
        `
          .trim()
          .replace(/\s+/g, ' '),

        // Secondary button: Deep blue background, gold text, neon shadow, orange border on hover
        secondary: `
          bg-anokha-blue-500 
          text-anokha-gold-500 
          shadow-[0_0_10px_rgba(0,128,255,0.5)] 
          border-2 
          border-transparent 
          hover:bg-anokha-blue-700 
          hover:border-anokha-orange-500 
          focus:ring-2 
          focus:ring-anokha-blue-300 
          transition 
          duration-200 
          ease-in-out
        `
          .trim()
          .replace(/\s+/g, ' '),

        // Ghost button: Transparent background, appears on hover
        ghost: `
          bg-transparent 
          text-foreground 
          hover:bg-accent 
          hover:text-accent-foreground 
          focus:ring-2 
          focus:ring-accent 
          transition 
          duration-200 
          ease-in-out
        `
          .trim()
          .replace(/\s+/g, ' '),

        // Link button: Text only with underline on hover
        link: `
          text-primary 
          underline-offset-4 
          hover:underline 
          focus:underline 
          transition 
          duration-200 
          ease-in-out
        `
          .trim()
          .replace(/\s+/g, ' '),
      },
      size: {
        default: 'h-9 px-4 py-2',
        sm: 'h-8 rounded-md px-3 text-xs',
        lg: 'h-10 rounded-md px-8',
        icon: 'h-9 w-9',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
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
  },
);
Button.displayName = 'Button';

export { Button, buttonVariants };
