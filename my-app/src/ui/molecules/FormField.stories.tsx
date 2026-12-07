import preview from '../../../.storybook/preview';
import { Search } from 'lucide-react';
import { FormField } from './FormField';
import { Input } from '../atoms/Input';
import { Select } from '../atoms/Select';

const meta = preview.meta({
  title: 'UI/Molecules/FormField',
  component: FormField,
  tags: ['autodocs'],
});

export const WithInput = meta.story({
  args: {
    label: 'Пошук треків',
    htmlFor: 'story-search',
    hint: 'Введіть назву пісні або імʼя виконавця',
    children: (
      <Input
        id="story-search"
        placeholder="Наприклад, Queen..."
        leftIcon={<Search className="w-4 h-4" />}
      />
    ),
  },
});

export const WithError = meta.story({
  args: {
    label: 'Пошуковий запит',
    htmlFor: 'story-error',
    error: 'Поле не може містити спецсимволи',
    children: <Input id="story-error" defaultValue="@@@" hasError />,
  },
});

export const WithSelect = meta.story({
  args: {
    label: 'Тривалість треку',
    htmlFor: 'story-duration',
    children: (
      <Select
        id="story-duration"
        options={[
          { value: 'all', label: 'Будь-яка' },
          { value: 'short', label: 'Короткі (< 3 хв)' },
          { value: 'long', label: 'Довгі (> 5 хв)' },
        ]}
      />
    ),
  },
});
