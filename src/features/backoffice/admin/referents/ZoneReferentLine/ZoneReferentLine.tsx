import React from 'react';
import { ZoneReferentLine as ZoneReferentLineType } from '@/src/api/types';
import { Button, Text } from '@/src/components/ui';
import { LucidIcon } from '@/src/components/ui/Icons/LucidIcon';
import { TdDesktop, TrDesktop } from '@/src/components/ui/Table';
import { COLORS } from '@/src/constants/styles';
import {
  formatLastUpdate,
  getGroupLabel,
  getReferentName,
  MISSING_LINE_LABEL,
} from '../referents.utils';
import { ZoneReferentAvatar } from './ZoneReferentLine.parts';
import {
  StyledEmail,
  StyledLineCard,
  StyledLineCardEmail,
  StyledLineCardFooter,
  StyledLineCardRow,
  StyledReferentCell,
  StyledReferentName,
} from './ZoneReferentLine.styles';

interface ZoneReferentLineProps {
  line: ZoneReferentLineType;
  onEdit: (line: ZoneReferentLineType) => void;
}

const EditButton = ({ line, onEdit }: ZoneReferentLineProps) => (
  <Button
    variant="secondary"
    size="small"
    rounded
    prependIcon={<LucidIcon name="Pencil" size={14} />}
    onClick={() => onEdit(line)}
    dataTestId={`zone-referent-edit-${line.zone}-${line.group}`}
    ariaLabel={`Modifier le référent ${getGroupLabel(line.group)}`}
  >
    Modifier
  </Button>
);

/** The referent name, or « Non renseignée » for a line never saved. */
const ReferentName = ({ line }: { line: ZoneReferentLineType }) =>
  line.referent ? (
    <Text weight="semibold">{getReferentName(line)}</Text>
  ) : (
    <Text weight="semibold" color="darkGray">
      {MISSING_LINE_LABEL}
    </Text>
  );

export function ZoneReferentLineDesktop({
  line,
  onEdit,
}: ZoneReferentLineProps) {
  return (
    <TrDesktop>
      <TdDesktop>
        <Text weight="medium">{getGroupLabel(line.group)}</Text>
      </TdDesktop>
      <TdDesktop>
        <StyledReferentCell>
          <ZoneReferentAvatar line={line} />
          <StyledReferentName>
            <ReferentName line={line} />
            <Text size="small" color="darkGray">
              {line.referent ? 'Compte admin' : 'Aucun contact pour ce profil'}
            </Text>
          </StyledReferentName>
        </StyledReferentCell>
      </TdDesktop>
      <TdDesktop>
        <StyledEmail>
          <Text>{line.contactEmail ?? '—'}</Text>
        </StyledEmail>
      </TdDesktop>
      <TdDesktop>
        <Text size="small" color="darkGray">
          {formatLastUpdate(line)}
        </Text>
      </TdDesktop>
      <TdDesktop keepButtonPadding>
        <EditButton line={line} onEdit={onEdit} />
      </TdDesktop>
    </TrDesktop>
  );
}

export function ZoneReferentLineMobile({
  line,
  onEdit,
}: ZoneReferentLineProps) {
  return (
    <StyledLineCard
      data-testid={`zone-referent-line-${line.zone}-${line.group}`}
    >
      <StyledLineCardRow>
        <ZoneReferentAvatar line={line} />
        <StyledReferentName>
          <ReferentName line={line} />
          <Text size="small" color="darkGray">
            {getGroupLabel(line.group)}
          </Text>
        </StyledReferentName>
      </StyledLineCardRow>
      <StyledLineCardEmail>
        <LucidIcon name="Mail" size={16} color={COLORS.darkGray} />
        <StyledEmail>
          <Text>{line.contactEmail ?? '—'}</Text>
        </StyledEmail>
      </StyledLineCardEmail>
      <StyledLineCardFooter>
        <Text size="small" color="darkGray">
          {formatLastUpdate(line)}
        </Text>
        <EditButton line={line} onEdit={onEdit} />
      </StyledLineCardFooter>
    </StyledLineCard>
  );
}
