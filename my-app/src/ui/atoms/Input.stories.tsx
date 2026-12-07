import preview from '../../../.storybook/preview';
import { Search } from 'lucide-react';
import { Input } from './Input';

const meta = preview.meta({
  title: 'UI/Atoms/Input',
  component: Input,
  tags: ['autodocs'],
  args: {
    placeholder: 'Введіть назву треку або виконавця...',
  },
});

export const Default = meta.story({
  args: {
    size: 'md',
  },
});

export const WithLeftIcon = meta.story({
  args: {
    leftIcon: <Search className="w-4 h-4" />,
    placeholder: 'Пошук музики...',
  },
});

export const WithError = meta.story({
  args: {
    hasError: true,
    defaultValue: 'Некоректне значення',
  },
});

export const Disabled = meta.story({
  args: {
    disabled: true,
    defaultValue: 'Поле заблоковано',
  },
});