import { Button } from '@atomic/atm.button';
import { Body } from '@atomic/atm.typography';
import { Flex } from '@atomic/obj.flex';
import type { Meta, StoryObj } from '@storybook/react';
import { Tooltip } from './tooltip.component';

const meta: Meta<typeof Tooltip> = {
  title: 'Atomic/Atoms/Tooltip',
  component: Tooltip,
  argTypes: {
    placement: {
      options: ['top', 'bottom', 'left', 'right'],
      control: { type: 'inline-radio' },
    },
    color: {
      options: ['dark', 'primary', 'secondary'],
      control: { type: 'inline-radio' },
    },
    offsetDistance: {
      control: { type: 'number' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Tooltip>;

export const Default: Story = {
  render: args => (
    <Flex hAlign="center" className="py-3xl">
      <Tooltip {...args} content={args.content ?? 'This is a tooltip'}>
        <Button>Hover me</Button>
      </Tooltip>
    </Flex>
  ),
};

export const Placements: Story = {
  render: () => (
    <Flex hAlign="center" vAlign="center" className="py-3xl">
      <Tooltip content="Top tooltip" placement="top">
        <Button>Top</Button>
      </Tooltip>
      <Tooltip content="Bottom tooltip" placement="bottom">
        <Button>Bottom</Button>
      </Tooltip>
      <Tooltip content="Left tooltip" placement="left">
        <Button>Left</Button>
      </Tooltip>
      <Tooltip content="Right tooltip" placement="right">
        <Button>Right</Button>
      </Tooltip>
    </Flex>
  ),
};

export const Colors: Story = {
  render: () => (
    <Flex hAlign="center" vAlign="center" className="py-3xl">
      <Tooltip content="Dark tooltip" color="dark">
        <Button>Dark</Button>
      </Tooltip>
      <Tooltip content="Primary tooltip" color="primary">
        <Button>Primary</Button>
      </Tooltip>
      <Tooltip content="Secondary tooltip" color="secondary">
        <Button>Secondary</Button>
      </Tooltip>
    </Flex>
  ),
};

export const RichContent: Story = {
  render: () => (
    <Flex hAlign="center" className="py-3xl">
      <Tooltip
        content={
          <div className="flex items-center gap-xs">
            <Body className="text-fixed-white">Rich content tooltip</Body>
          </div>
        }>
        <Button>Rich Content</Button>
      </Tooltip>
    </Flex>
  ),
};
