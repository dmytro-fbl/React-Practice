import preview from '../../../.storybook/preview';
import { Heart } from 'lucide-react';
import { ListItem } from './ListItem';
import { Button } from '../atoms/Button';

const meta = preview.meta({
  title: 'UI/Molecules/ListItem',
  component: ListItem,
  tags: ['autodocs'],
});

export const Default = meta.story({
  args: {
    title: 'Bohemian Rhapsody',
    subtitle: 'Queen',
    badge: 'Rock',
    meta: '5:55',
  },
});

export const WithFavoriteAction = meta.story({
  args: {
    title: 'Believer',
    subtitle: 'Imagine Dragons',
    badge: 'Alternative',
    meta: '3:24',
    actions: (
      <Button variant="danger" size="sm" aria-label="Прибрати з обраного">
        <Heart className="w-3.5 h-3.5 fill-current" />
      </Button>
    ),
  },
});

export const LongTitle = meta.story({
  args: {
    title: 'Дуже довга назва композиції, яка має акуратно обрізатися трьома крапками',
    subtitle: 'Виконавець з довгим імʼям та додатковою інформацією',
    badge: 'Soundtrack',
    meta: '10:12',
  },
});
