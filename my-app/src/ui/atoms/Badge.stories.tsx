import preview from '../../../.storybook/preview';
import { Badge } from './Badge';

const meta = preview.meta({
  title: 'UI/Atoms/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: {
    children: 'Rock',
  },
});

export const Primary = meta.story({
  args: {
    variant: 'primary',
    children: 'Alternative Rock',
  },
});

export const Neutral = meta.story({
  args: {
    variant: 'neutral',
    children: '15 треків',
  },
});

export const Danger = meta.story({
  args: {
    variant: 'danger',
    children: '5 в обраному',
  },
});

export const Success = meta.story({
  args: {
    variant: 'success',
    children: 'з API',
  },
});

export const Small = meta.story({
  args: {
    variant: 'primary',
    size: 'sm',
    children: 'Pop',
  },
});