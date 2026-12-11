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
} from '../referents.utils';
import {
  ZoneReferentAvatar,
  ZoneReferentStatusBadge,
} from './ZoneReferentLine.parts';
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
            <Text weight="semibold">{getReferentName(line)}</Text>
            <Text size="small" color="darkGray">
              Compte admin
            </Text>
          </StyledReferentName>
        </StyledReferentCell>
      </TdDesktop>
      <TdDesktop>
        <StyledEmail>
          <Text>{line.contactEmail}</Text>
        </StyledEmail>
      </TdDesktop>
      <TdDesktop>
        <Text size="small" color="darkGray">
          {formatLastUpdate(line)}
        </Text>
      </TdDesktop>
      <TdDesktop>
        <ZoneReferentStatusBadge status={line.status} />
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
          <Text weight="semibold">{getReferentName(line)}</Text>
          <Text size="small" color="darkGray">
            {getGroupLabel(line.group)}
          </Text>
        </StyledReferentName>
        <ZoneReferentStatusBadge status={line.status} />
      </StyledLineCardRow>
      <StyledLineCardEmail>
        <LucidIcon name="Mail" size={16} color={COLORS.darkGray} />
        <StyledEmail>
          <Text>{line.contactEmail}</Text>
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
