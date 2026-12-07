import preview from '../../../.storybook/preview';
import { fn } from 'storybook/test';
import { Heart, Sun } from 'lucide-react';
import { Button } from './Button';

const meta = preview.meta({
  title: 'UI/Atoms/Button',
  component: Button,
  tags: ['autodocs'],
  args: {
    onClick: fn(),
    children: 'Натисни мене',
  },
});

export const Primary = meta.story({
  args: {
    variant: 'primary',
  },
});

export const Secondary = meta.story({
  args: {
    variant: 'secondary',
    children: (
      <>
        <Sun className="w-4 h-4" />
        <span>Світла тема</span>
      </>
    ),
  },
});

export const Danger = meta.story({
  args: {
    variant: 'danger',
    children: (
      <>
        <Heart className="w-4 h-4 fill-current" />
        <span>В обраному</span>
      </>
    ),
  },
});

export const Ghost = meta.story({
  args: {
    variant: 'ghost',
    children: 'Назад до списку',
  },
});

export const Small = meta.story({
  args: {
    size: 'sm',
    children: 'Маленька кнопка',
  },
});

export const Disabled = meta.story({
  args: {
    disabled: true,
    children: 'Неактивна кнопка',
  },
});