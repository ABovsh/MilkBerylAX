import { ToggleRightIcon } from 'lucide-react';
import { lazyPage } from '../lazy-page';
import type { Feature } from '../types';

export const feature = {
  id: 'side-switch',
  title: 'Side Switch',
  description: 'What the switch on the side of the router does.',
  icon: ToggleRightIcon,
  group: 'system',
  order: 14,
  routerOnly: true,
  page: lazyPage(
    () => import('./page'),
    (m) => m.SideSwitchPage,
  ),
} satisfies Feature;
