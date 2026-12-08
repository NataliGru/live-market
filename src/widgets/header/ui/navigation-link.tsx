import type { ComponentProps } from 'react';

import { cn, Link } from '@/shared';
import { HoverUnderline } from '@/shared/components/ui/hover-underline';

interface NavigationLinkProps extends Omit<
  ComponentProps<typeof Link>,
  'href' | 'children'
> {
  link: string;
  label: string;
  isExternal?: boolean;
}

export const NavigationLink = ({
  link,
  label,
  isExternal,
  className,
  ...linkProps
}: NavigationLinkProps) => {
  return (
    <Link
      href={link}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      aria-label={label}
      {...linkProps}
      className={cn(
        'focus-ring group text-text-primary text-body block rounded-2xl py-3 md:px-3 md:py-5 lg:px-5',
        className,
      )}
    >
      <HoverUnderline lineClassName='bg-text-primary'>{label}</HoverUnderline>
    </Link>
  );
};
