import React from 'react';
import { LegacyImg } from '@/src/components/ui/Images/LegacyImg';
import { COLORS } from '@/src/constants/styles';
import {
  StyledImgProfileContainer,
  StyledImgProfileInitial,
} from './ImgProfile.style';

interface ImgProfileProps {
  pictureUrl: string | null;
  size?: number;
  highlight?: boolean;
  placeholder: string;
  alt?: string;
  cover?: boolean;
  bgColor?: string;
  // Letters shown without a picture (first letter of placeholder by default)
  initials?: string;
  // Font size of those letters (half of the size by default)
  initialFontSize?: number;
}

export const ImgProfile = ({
  pictureUrl,
  size = 40,
  alt = 'photo',
  highlight = false,
  placeholder,
  cover = true,
  bgColor = COLORS.primaryBlue,
  initials,
  initialFontSize,
}: ImgProfileProps) => {
  return (
    <StyledImgProfileContainer
      size={size}
      $highlight={highlight}
      $bgColor={bgColor}
    >
      {pictureUrl ? (
        <LegacyImg src={pictureUrl} alt={alt} cover={cover} />
      ) : (
        <StyledImgProfileInitial
          style={{ fontSize: initialFontSize ?? size / 2, color: '#fff' }}
        >
          {initials ?? placeholder.substring(0, 1)}
        </StyledImgProfileInitial>
      )}
    </StyledImgProfileContainer>
  );
};
