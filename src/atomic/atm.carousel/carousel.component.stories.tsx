import { Carousel as CarouselComponent, CarouselPager, type CarouselProps } from '@atomic/atm.carousel';

import type { Meta } from '@storybook/react';
import * as React from 'react';

export default {
  title: 'Atomic/Atoms/Carousel',
  component: CarouselComponent,
} as Meta;

export const Carousel: React.FC<Omit<CarouselProps, 'onIndexChanged'>> = props => {
  const [currentPage, setCurrentPage] = React.useState(0);
  return (
    <div>
      <CarouselComponent {...props} activeIndex={currentPage} onIndexChanged={(index: number) => setCurrentPage(index)}>
        <section style={{ backgroundColor: 'tomato', height: '400px' }} aria-label="Frame cor Tomato">
          Frame 1
        </section>
        <section style={{ backgroundColor: 'orange', height: '300px' }} aria-label="Frame cor Laranja">
          Frame 2
        </section>
        <section style={{ backgroundColor: 'orchid', height: '200px' }} aria-label="Frame cor Orquídea">
          Frame 3
        </section>
        <section style={{ backgroundColor: 'lightblue', height: '100px' }} aria-label="Frame cor Azul Claro">
          Frame 4
        </section>
      </CarouselComponent>
      <CarouselPager current={currentPage} total={4} onSelect={setCurrentPage} />
    </div>
  );
};
