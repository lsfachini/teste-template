import { tv } from 'tailwind-variants';

export const style = tv({
  slots: {
    ul: 'flex space-x-xs',
    li: 'flex-1 sm:flex-initial ',
    separator: 'p-sm border-0 text-neutral inline-block cursor-not-allowed',
  },
});

export const link = tv({
  base: 'py-sm px-md text-neutral font-primary rounded-md hover:bg-background-strong cursor-pointer',
  variants: {
    active: {
      true: 'bg-primary text-fixed-white hover:bg-primary/70',
    },
  },
});
