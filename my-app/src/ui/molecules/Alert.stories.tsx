import preview from '../../../.storybook/preview';
import { Alert } from './Alert';

const meta = preview.meta({
  title: 'UI/Molecules/Alert',
  component: Alert,
  tags: ['autodocs'],
});

export const Danger = meta.story({
  args: {
    variant: 'danger',
    title: 'Не вдалося завантажити дані',
    message: 'Перевірте підключення до інтернету або спробуйте пізніше.',
  },
});

export const Info = meta.story({
  args: {
    variant: 'info',
    title: 'Підказка',
    message: 'Натисніть на будь-який трек, щоб відкрити сторінку деталей.',
  },
});

export const Success = meta.story({
  args: {
    variant: 'success',
    title: 'Збережено',
    message: 'Трек успішно додано до списку обраних.',
  },
});
