import preview from '../../../.storybook/preview';
import { Select } from './Select';

const sampleOptions = [
  { value: 'all', label: 'Будь-яка тривалість' },
  { value: 'short', label: 'Короткі (< 3 хв)' },
  { value: 'medium', label: 'Середні (3–5 хв)' },
  { value: 'long', label: 'Довгі (> 5 хв)' },
];

const meta = preview.meta({
  title: 'UI/Atoms/Select',
  component: Select,
  tags: ['autodocs'],
  args: {
    options: sampleOptions,
  },
});

export const Default = meta.story({
  args: {
    size: 'md',
  },
});

export const Small = meta.story({
  args: {
    size: 'sm',
  },
});

export const WithError = meta.story({
  args: {
    hasError: true,
  },
});

export const Disabled = meta.story({
  args: {
    disabled: true,
  },
});