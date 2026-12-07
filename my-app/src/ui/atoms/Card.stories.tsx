import preview from '../../../.storybook/preview';
import { Card } from './Card';

const meta = preview.meta({
  title: 'UI/Atoms/Card',
  component: Card,
  tags: ['autodocs'],
  args: {
    children: (
      <div>
        <h3 className="text-base font-bold text-text-primary">Заголовок картки</h3>
        <p className="text-sm text-text-muted mt-1">
          Контейнер побудований на семантичних дизайн-токенах.
        </p>
      </div>
    ),
  },
});

export const Default = meta.story({
  args: {
    padding: 'md',
    radius: 'lg',
  },
});

export const Hoverable = meta.story({
  args: {
    padding: 'md',
    radius: 'lg',
    hoverable: true,
  },
});

export const LargeRounded = meta.story({
  args: {
    padding: 'lg',
    radius: 'xl',
  },
});