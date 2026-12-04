import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Api } from '@/src/api';
import {
  BusinessSector,
  Occupation,
  User,
  UserProfileSectorOccupation,
} from '@/src/api/types';

type CVUser = User & {
  userProfile?: {
    hasPicture: boolean;
    sectorOccupations?: UserProfileSectorOccupation[];
  } | null;
};
import { Button, Grid } from '@/src/components/ui';
import { LucidIcon } from '@/src/components/ui/Icons/LucidIcon';
import { CV_FILTERS_DATA, INITIAL_NB_OF_CV_TO_DISPLAY } from '@/src/constants';
import { COLORS } from '@/src/constants/styles';
import { FilterObject } from '@/src/constants/utils';
import { LoadingScreen } from '@/src/features/backoffice/LoadingScreen';
import { CandidatCard } from '@/src/features/candidat-card';
import { SearchBar } from '@/src/features/filters/SearchBar/SearchBar';
import {
  StyledCenteredItalicP,
  StyledPrimaryLink,
} from '@/src/features/partials/common/PageText';
import {
  StyledCVListContainer,
  StyledLoadMoreContainer,
} from './CVList.styles';

const NoCVInThisArea = () => {
  return (
    <StyledCenteredItalicP>
      Entourage Pro se déploie dans les régions de Paris, de Lille, de Lyon, de
      Rennes, de Lorient et de Bordeaux. Vous ne trouvez pas de candidats
      Entourage Pro dans votre région&nbsp;? Contactez-nous à{' '}
      <StyledPrimaryLink
        isExternal
        target="_blank"
        href={`mailto:${process.env.NEXT_PUBLIC_MAILJET_CONTACT_EMAIL}`}
      >
        {process.env.NEXT_PUBLIC_MAILJET_CONTACT_EMAIL}
      </StyledPrimaryLink>
    </StyledCenteredItalicP>
  );
};

interface CVListProps {
  hideSearchBar?: boolean;
  nb?: number;
  search?: string;
  filters?: FilterObject<typeof CV_FILTERS_DATA>;
  setFilters?: (updatedFilters: FilterObject<typeof CV_FILTERS_DATA>) => void;
  setSearch?: (updatedSearch?: string) => void;
  resetFilters?: () => void;
}

export const CVList = ({
  hideSearchBar = false,
  nb,
  search,
  filters = {},
  setFilters = () => {},
  setSearch = () => {},
  resetFilters = () => {},
}: CVListProps) => {
  const defaultLimit = nb || INITIAL_NB_OF_CV_TO_DISPLAY;
  const [items, setItems] = useState<CVUser[]>([]);
  const itemsRef = React.useRef<CVUser[]>([]);
  const [offset, setOffset] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string>();
  const [endOfList, setEndOfList] = useState(false);

  const fetchData = useCallback(
    (searchValue, isPagination = false, currentOffset?: number) => {
      setError(undefined);

      if (isPagination) {
        setLoadingMore(true);
      } else {
        setLoading(true);
      }

      // Utilisez soit l'offset passé en paramètre, soit l'état actuel
      const offsetValue =
        typeof currentOffset === 'number' ? currentOffset : offset;

      Api.getPublicCVsList({
        search: searchValue,
        limit: defaultLimit,
        offset: offsetValue,
        // ...filtersToQueryParams(filtersValue),
      })
        .then(({ data }) => {
          // Vérifier si les données existent et ont la bonne structure
          if (!data || !Array.isArray(data)) {
            setError('Format de données invalide');
            return;
          }

          // Assurer que chaque utilisateur a un userProfile valide
          const validData = data.filter(
            (item) =>
              item && item.userProfile && item.userProfile.sectorOccupations
          );

          // Calculer les nouveaux éléments directement
          let newItems;
          if (isPagination) {
            // En cas de pagination, on utilise itemsRef.current au lieu de items
            const currentItems = itemsRef.current;
            const itemIds = new Set(currentItems.map((item) => item.id));
            newItems = validData.filter((item) => !itemIds.has(item.id));
            setItems([...currentItems, ...newItems]);
          } else {
            // Sans pagination, on remplace complètement les éléments
            newItems = validData;
            setItems(newItems);
          }

          const countNewItems = newItems.length;

          if (countNewItems === 0 && isPagination) {
            setEndOfList(true);
          }

          setOffset(offsetValue + countNewItems);
        })
        .catch((err) => {
          console.error(err);
          setError('Impossible de récupérer les CVs.');
        })
        .finally(() => {
          setLoading(false);
          setLoadingMore(false);
        });
    },
    [defaultLimit, offset] // Sans items pour éviter la boucle infinie
  );

  useEffect(() => {
    // Réinitialiser l'offset et les items à chaque changement de search/filters
    setItems([]);
    setEndOfList(false);
    // Toujours commencer avec offset=0 pour une nouvelle recherche
    fetchData(search, false, 0);
  }, [fetchData, search]);

  const renderCvList = useCallback(() => {
    return (
      <StyledCVListContainer className="cv-list">
        <Grid
          childWidths={['1-1', '1-2@s', '1-3@m']}
          gap="small"
          row
          center
          items={items.map((user) => {
            const imgSrc = user.userProfile?.hasPicture
              ? `${process.env.NEXT_PUBLIC_AWSS3_URL}${process.env.NEXT_PUBLIC_AWSS3_IMAGE_DIRECTORY}${user.id}.profile.jpg`
              : undefined;
            return (
              <CandidatCard
                businessSectors={
                  (user.userProfile?.sectorOccupations
                    ?.filter((so) => !!so.businessSector)
                    ?.map((so) => so.businessSector) as BusinessSector[]) || []
                }
                url={`${user.id}`}
                imgSrc={imgSrc}
                firstName={user.firstName}
                occupations={
                  (user.userProfile?.sectorOccupations
                    ?.filter((so) => !!so.occupation)
                    ?.map((so) => so.occupation) as Occupation[]) || []
                }
                locations={[]}
              />
            );
          })}
        />
        {!nb && !endOfList && (
          <StyledLoadMoreContainer>
            <Button
              variant="primary"
              onClick={() => {
                // Pour la pagination, on utilise l'offset actuel
                fetchData(search, true, offset);
              }}
            >
              Voir plus
              {loadingMore ? (
                <div style={{ color: COLORS.primaryBlue }} />
              ) : (
                <LucidIcon name="Plus" />
              )}
            </Button>
          </StyledLoadMoreContainer>
        )}
      </StyledCVListContainer>
    );
  }, [endOfList, fetchData, items, loadingMore, nb, offset, search]);

  const content = useMemo(() => {
    if (loading) {
      return <LoadingScreen />;
    }

    if (error) {
      return <StyledCenteredItalicP>{error}</StyledCenteredItalicP>;
    }

    if (items && filters) {
      if (items.length <= 0) {
        if (
          filters &&
          filters[CV_FILTERS_DATA[1].key] &&
          filters[CV_FILTERS_DATA[1].key].length > 0
        ) {
          return <NoCVInThisArea />;
        }
        return (
          <StyledCenteredItalicP>
            Aucun profil correspondat trouvé
          </StyledCenteredItalicP>
        );
      }
      return renderCvList();
    }
  }, [items, error, filters, loading, renderCvList]);

  return (
    <div>
      {!hideSearchBar && (
        <SearchBar
          filtersConstants={CV_FILTERS_DATA}
          filters={filters}
          resetFilters={resetFilters}
          search={search}
          setSearch={setSearch}
          setFilters={setFilters}
          placeholder="Chercher un secteur d’activité, une compétence, un profil..."
        />
      )}
      {content}
    </div>
  );
};
