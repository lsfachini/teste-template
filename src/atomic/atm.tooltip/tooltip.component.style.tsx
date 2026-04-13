import type { VariantProps } from 'tailwind-variants';
import { tv } from 'tailwind-variants';

export const tooltipStyle = tv({
  base: [
    'z-50 rounded-md px-sm py-xs',
    'text-sm font-primary text-fixed-white',
    'shadow-md',
    'animate-fade animate-duration-150 animate-ease-out',
  ],
  variants: {
    color: {
      dark: 'bg-neutral-xstrong',
      primary: 'bg-primary',
      secondary: 'bg-secondary',
    },
  },
  defaultVariants: {
    color: 'dark',
  },
});

export type StyleVariants = VariantProps<typeof tooltipStyle>;
