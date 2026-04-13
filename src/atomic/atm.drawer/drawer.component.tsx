import * as Dialog from '@radix-ui/react-dialog';
import type * as React from 'react';

import { style } from './drawer.component.style';

export interface DrawerProps {
  active?: boolean;
  onOverlayClick?: () => void;
  children?: React.ReactNode;
  className?: string;
}

export const Drawer: React.FC<DrawerProps> = props => (
  <Dialog.Root open={props.active} onOpenChange={open => !open && props.onOverlayClick?.()}>
    <Dialog.Portal>
      <div
        className={style().drawer({
          active: props.active,
          className: props.className,
        })}>
        <Dialog.Overlay className={style().overlay({ active: props.active })} onClick={props.onOverlayClick} />
        <Dialog.Content className={style().menu({ active: props.active })}>{props.children}</Dialog.Content>
      </div>
    </Dialog.Portal>
  </Dialog.Root>
);
