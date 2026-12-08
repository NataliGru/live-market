import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ComponentProps } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { Mobile } from '@/widgets/header/ui/mobile';

vi.mock('@/shared/lib/i18n/navigation', () => ({
  Link: (props: ComponentProps<'a'>) => <a {...props} />,
}));

describe('Mobile navigation', () => {
  it('closes when a navigation link or the logo is activated', async () => {
    const user = userEvent.setup();
    render(
      <div onClick={(event) => event.preventDefault()}>
        <Mobile />
      </div>,
    );

    const trigger = screen.getByRole('button', {
      name: 'Open navigation menu',
    });
    const getMenu = () =>
      screen.getByRole('dialog', { name: 'Navigation menu' });

    await user.click(trigger);
    const about = within(getMenu()).getByRole('link', { name: 'About' });
    about.focus();
    await user.keyboard('{Enter}');
    await waitFor(() =>
      expect(trigger).toHaveAttribute('aria-expanded', 'false'),
    );

    await user.click(trigger);
    await user.click(
      within(getMenu()).getByRole('link', { name: /PulseMarket/ }),
    );
    await waitFor(() =>
      expect(trigger).toHaveAttribute('aria-expanded', 'false'),
    );
  });
});
