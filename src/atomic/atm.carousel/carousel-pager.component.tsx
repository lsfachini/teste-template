import type * as React from 'react';

import { pager } from './carousel-pager.component.style';

export interface CarouselPagerProps {
  total: number;
  current: number;
  onSelect?: (index: number) => void;
}

export const CarouselPager: React.FC<CarouselPagerProps> = props => {
  return (
    <div className="text-center">
      {new Array(props.total).fill(undefined).map((_i, index: number) => (
        // biome-ignore lint/a11y/useSemanticElements: -- IGNORE ---
        <span
          key={`name${index}`}
          role="button"
          tabIndex={0}
          aria-label={`Ir para o item ${index + 1} de ${props.total}`}
          aria-current={index === props.current}
          onClick={e => {
            e.preventDefault();
            props.onSelect?.(index);
          }}
          onKeyDown={e => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              props.onSelect?.(index);
            }
          }}
          className={pager({ active: index === props.current })}
        />
      ))}
    </div>
  );
};
