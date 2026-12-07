import preview from '../../../.storybook/preview';
import { Spinner } from './Spinner';

const meta = preview.meta({
  title: 'UI/Atoms/Spinner',
  component: Spinner,
  tags: ['autodocs'],
});

export const Small = meta.story({
  args: {
    size: 'sm',
  },
});

export const Medium = meta.story({
  args: {
    size: 'md',
    label: 'Завантаження...',
  },
});

export const Large = meta.story({
  args: {
    size: 'lg',
    label: 'Завантаження треків з iTunes...',
  },
});