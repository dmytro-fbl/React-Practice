import preview from '../../../.storybook/preview';
import { Music, Clock, User } from 'lucide-react';
import { StatCard } from './StatCard';

const meta = preview.meta({
  title: 'UI/Molecules/StatCard',
  component: StatCard,
  tags: ['autodocs'],
});

export const TotalTracks = meta.story({
  args: {
    title: 'Усього треків',
    value: 15,
    badgeText: 'з API',
    badgeVariant: 'success',
    icon: <Music className="w-4 h-4" />,
  },
});

export const TopArtist = meta.story({
  args: {
    title: 'Топ-виконавець',
    value: 'Imagine Dragons',
    badgeText: 'найпопулярніший',
    badgeVariant: 'primary',
    icon: <User className="w-4 h-4" />,
  },
});

export const AverageDuration = meta.story({
  args: {
    title: 'Середня тривалість',
    value: '3:42',
    badgeText: 'хв:сек',
    badgeVariant: 'neutral',
    icon: <Clock className="w-4 h-4" />,
  },
});
