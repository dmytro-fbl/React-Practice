import preview from '../../../.storybook/preview';
import { Heart } from 'lucide-react';
import { DataList, type DataListItem } from './DataList';
import { Button } from '../atoms/Button';

const mockItems: DataListItem[] = [
  {
    id: 1,
    title: 'Bohemian Rhapsody',
    subtitle: 'Queen',
    badge: 'Rock',
    meta: '5:55',
    actions: (
      <Button variant="danger" size="sm" aria-label="В обраному">
        <Heart className="w-3.5 h-3.5 fill-current" />
      </Button>
    ),
  },
  {
    id: 2,
    title: 'Smells Like Teen Spirit',
    subtitle: 'Nirvana',
    badge: 'Grunge',
    meta: '5:01',
    actions: (
      <Button variant="ghost" size="sm" aria-label="Додати в обране">
        <Heart className="w-3.5 h-3.5" />
      </Button>
    ),
  },
  {
    id: 3,
    title: 'Numb',
    subtitle: 'Linkin Park',
    badge: 'Alternative',
    meta: '3:07',
    actions: (
      <Button variant="ghost" size="sm" aria-label="Додати в обране">
        <Heart className="w-3.5 h-3.5" />
      </Button>
    ),
  },
];

const meta = preview.meta({
  title: 'UI/Organisms/DataList',
  component: DataList,
  tags: ['autodocs'],
});

export const WithItems = meta.story({
  args: {
    title: 'Знайдені треки',
    items: mockItems,
  },
});

export const Loading = meta.story({
  args: {
    title: 'Знайдені треки',
    items: [],
    isLoading: true,
  },
});

export const ErrorState = meta.story({
  args: {
    title: 'Знайдені треки',
    items: [],
    error: 'Не вдалося отримати відповідь від iTunes API (HTTP 500)',
  },
});

export const Empty = meta.story({
  args: {
    title: 'Обрані треки',
    items: [],
    emptyTitle: 'У вас ще немає збережених треків',
    emptyDescription: 'Натискайте на сердечко біля пісні, щоб додати її сюди.',
    emptyAction: <Button variant="primary">Перейти до каталогу</Button>,
  },
});
