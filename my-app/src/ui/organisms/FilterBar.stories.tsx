import { useState } from 'react';
import preview from '../../../.storybook/preview';
import { fn } from 'storybook/test';
import { FilterBar } from './FilterBar';

const meta = preview.meta({
  title: 'UI/Organisms/FilterBar',
  component: FilterBar,
  tags: ['autodocs'],
  args: {
    searchValue: 'rock',
    onSearchChange: fn(),
    onReset: fn(),
    searchLabel: 'Пошук треків',
    searchPlaceholder: 'Виконавець або пісня...',
    filters: [
      {
        id: 'limit',
        label: 'Кількість',
        value: '15',
        options: [
          { value: '10', label: '10 треків' },
          { value: '15', label: '15 треків' },
          { value: '25', label: '25 треків' },
        ],
        onChange: fn(),
      },
      {
        id: 'duration',
        label: 'Тривалість',
        value: 'all',
        options: [
          { value: 'all', label: 'Будь-яка' },
          { value: 'short', label: 'Короткі (< 3 хв)' },
          { value: 'medium', label: 'Середні (3–5 хв)' },
          { value: 'long', label: 'Довгі (> 5 хв)' },
        ],
        onChange: fn(),
      },
    ],
  },
});

export const Default = meta.story({});

export const Interactive = meta.story({
  render: () => {
    const [search, setSearch] = useState('rock');
    const [limit, setLimit] = useState('15');
    const [duration, setDuration] = useState('all');

    return (
      <FilterBar
        searchValue={search}
        onSearchChange={setSearch}
        searchLabel="Пошук треків"
        searchPlaceholder="Виконавець або пісня..."
        filters={[
          {
            id: 'interactive-limit',
            label: 'Кількість',
            value: limit,
            options: [
              { value: '10', label: '10 треків' },
              { value: '15', label: '15 треків' },
              { value: '25', label: '25 треків' },
            ],
            onChange: setLimit,
          },
          {
            id: 'interactive-duration',
            label: 'Тривалість',
            value: duration,
            options: [
              { value: 'all', label: 'Будь-яка' },
              { value: 'short', label: 'Короткі (< 3 хв)' },
              { value: 'long', label: 'Довгі (> 5 хв)' },
            ],
            onChange: setDuration,
          },
        ]}
        onReset={() => {
          setSearch('rock');
          setLimit('15');
          setDuration('all');
        }}
      />
    );
  },
});
