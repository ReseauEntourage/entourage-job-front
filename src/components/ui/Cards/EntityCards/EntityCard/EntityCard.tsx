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
  children: React.ReactNode;
}

/**
 * Same card as `EntityCard`, but a click selects it instead of navigating.
 * The click on the whole card is a mouse shortcut: the accessible control is
 * the selection checkbox rendered inside (keyboard, screen readers), so the
 * other controls of the card stay separate.
 */
export const SelectableEntityCard = ({
  selected,
  onToggle,
  children,
}: SelectableEntityCardProps) => {
  return (
    <StyledEntityCard
      $borderColor={selected ? 'primaryBlue' : undefined}
      $selected={selected}
      onClick={onToggle}
    >
      {children}
    </StyledEntityCard>
  );
};
