import { UrlObject } from 'url';
import Link from 'next/link';
import React from 'react';
import { Color } from '@/src/constants/styles';
import { StyledEntityCard } from './EntityCard.styles';

type Url = string | UrlObject;

interface EntityCardProps {
  borderColor?: Color;
  href: Url;
  onClick: () => void;
  children: React.ReactNode;
}

export const EntityCard = ({
  href,
  onClick,
  borderColor,
  children,
}: EntityCardProps) => {
  return (
    <Link href={href} onClick={onClick}>
      <StyledEntityCard $borderColor={borderColor}>{children}</StyledEntityCard>
    </Link>
  );
};

interface SelectableEntityCardProps {
  selected: boolean;
  onToggle: () => void;
  ariaLabel: string;
  children: React.ReactNode;
}

/**
 * Same card as `EntityCard`, but a click selects it instead of navigating.
 * Exposed as a checkbox to assistive technologies.
 */
export const SelectableEntityCard = ({
  selected,
  onToggle,
  ariaLabel,
  children,
}: SelectableEntityCardProps) => {
  return (
    <StyledEntityCard
      role="checkbox"
      aria-checked={selected}
      aria-label={ariaLabel}
      tabIndex={0}
      $borderColor={selected ? 'primaryBlue' : undefined}
      $selected={selected}
      onClick={onToggle}
      onKeyDown={(event) => {
        if (event.key === ' ' || event.key === 'Enter') {
          event.preventDefault();
          onToggle();
        }
      }}
    >
      {children}
    </StyledEntityCard>
  );
};
