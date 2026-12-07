import React, { useMemo } from 'react';
import { Section } from '@/src/components/ui';
import { H1 } from '@/src/components/ui/Headings';
import { CompanyGoal } from '@/src/constants/company';
import { getNormalUserRoles, UserRoles } from '@/src/constants/users';
import { useAuthenticatedUser } from '@/src/hooks/authentication/useAuthenticatedUser';
import { useCurrentUserCompany } from '@/src/hooks/current-user/useCurrentUserCompany';
import { useIsDesktop } from '@/src/hooks/utils';
import { isRoleIncluded } from '@/src/utils';
import {
  StyledBackofficeBackground,
  StyledBackofficeGrid,
} from '../Backoffice.styles';
import { StaffContactCard } from '../StaffContactCard';
import { DashboardInviteToReferCandidate } from '../referer/dashboard/DashboardInviteToReferCandidate/DashboardInviteToReferCandidate';
import { DashboardReferedCandidateList } from '../referer/dashboard/DashboardReferedCandidateList/DashboardReferedCandidateList';
import { CompanyRecruitementAlertCard } from './CompanyRecruitementAlertCard';
import {
  StyledDashboardLeftColumn,
  StyledDashboardRightColumn,
  StyledDashboardTitleContainer,
} from './Dashboard.styles';
import { DashboardAchievementProgression } from './DashboardAchievementProgression/DashboardAchievementProgression';
import { DashboardAlertWhatsapp } from './DashboardAlertWhatsapp/DashboardAlertWhatsapp';
import { DashboardCompanyCard } from './DashboardCompanyCard/DashboardCompanyCard';
import { DashboardCompanyCollaboratorsList } from './DashboardCompanyCollaboratorsList/DashboardCompanyCollaboratorsList';
import { DashboardDonationBlock } from './DashboardDonationBlock';
import { DashboardElearningNudge } from './DashboardElearningNudge/DashboardElearningNudge';
import { DashboardMessagingConversation } from './DashboardMessagingConversation';
import { DashboardNextSteps } from './DashboardNextSteps/DashboardNextSteps';
import { DashboardProfileCard } from './DashboardProfileCard';
import { DashboardRecommendationsCard } from './DashboardRecommendationsCard';
import { DashboardSupportCampaignBanner } from './DashboardSupportCampaignBanner';
import { DashboardToolboxCard } from './DashboardToolboxCard';

export const Dashboard = () => {
  const isDesktop = useIsDesktop();
  const user = useAuthenticatedUser();
  const company = useCurrentUserCompany();
  const isCoach = useMemo(() => user.role === UserRoles.COACH, [user.role]);

  const isNormalUser = isRoleIncluded(getNormalUserRoles(), user.role);
  const isReferer = user.role === UserRoles.REFERER;
  const isCompanyAdmin = useMemo(
    () => company && company.companyUser?.isAdmin,
    [company]
  );

  const isCompanyAdminWithRecruitGoal = useMemo(
    () => isCompanyAdmin && company?.goal === CompanyGoal.RECRUIT,
    [isCompanyAdmin, company?.goal]
  );

  const renderLeftColumnContent = () => {
    return (
      <>
        {isCompanyAdmin && company && (
          <DashboardCompanyCard company={company} />
        )}
        <DashboardProfileCard />
        {!isCompanyAdmin && company && (
          <DashboardCompanyCard company={company} />
        )}
        <StaffContactCard />
      </>
    );
  };

  const renderRightColumnContent = () => {
    // Changing the order of the cards for company admins with a recruit goal
    return (
      <>
        {isCompanyAdminWithRecruitGoal ? (
          <>
            {isNormalUser && <DashboardNextSteps />}
            {isCompanyAdmin && <CompanyRecruitementAlertCard />}
            {isNormalUser && (
              <>
                <DashboardRecommendationsCard />
                <DashboardDonationBlock />
              </>
            )}

            {isCompanyAdmin && company && (
              <DashboardCompanyCollaboratorsList companyId={company.id} />
            )}
            <DashboardMessagingConversation />
            {isReferer && <DashboardInviteToReferCandidate />}
            {isReferer && <DashboardReferedCandidateList />}
            <DashboardToolboxCard />
            {/* Without the recommendations card (referer), the donation block comes last */}
            {!isNormalUser && <DashboardDonationBlock />}
          </>
        ) : (
          <>
            {isCoach && !isCompanyAdmin ? (
              user.elearningCompletedAt ? (
                <DashboardAchievementProgression />
              ) : (
                <DashboardElearningNudge />
              )
            ) : (
              !isCompanyAdmin && <DashboardElearningNudge />
            )}
            {isNormalUser && !isCompanyAdmin && (
              <>
                <DashboardRecommendationsCard />
                <DashboardDonationBlock />
              </>
            )}
            {isNormalUser && <DashboardNextSteps />}
            {isCompanyAdmin && company && (
              <DashboardCompanyCollaboratorsList companyId={company.id} />
            )}
            {isCompanyAdmin && <CompanyRecruitementAlertCard />}
            <DashboardMessagingConversation />
            {isNormalUser && isCompanyAdmin && (
              <>
                <DashboardRecommendationsCard />
                <DashboardDonationBlock />
              </>
            )}
            {isReferer && <DashboardInviteToReferCandidate />}
            {isReferer && <DashboardReferedCandidateList />}
            <DashboardToolboxCard />
            {/* Without the recommendations card (referer), the donation block comes last */}
            {!isNormalUser && <DashboardDonationBlock />}
          </>
        )}
      </>
    );
  };

  if (isDesktop) {
    return (
      <StyledBackofficeBackground>
        <Section className="custom-page">
          <StyledDashboardTitleContainer>
            <H1 title="Bienvenue sur votre tableau de bord" color="black" />
            {isNormalUser && !isCompanyAdmin && <DashboardAlertWhatsapp />}
            {isCoach && <DashboardSupportCampaignBanner />}
          </StyledDashboardTitleContainer>
          <StyledBackofficeGrid>
            <StyledDashboardLeftColumn>
              {renderLeftColumnContent()}
            </StyledDashboardLeftColumn>
            <StyledDashboardRightColumn>
              {renderRightColumnContent()}
            </StyledDashboardRightColumn>
          </StyledBackofficeGrid>
        </Section>
      </StyledBackofficeBackground>
    );
  }

  // mobile
  return (
    <StyledBackofficeBackground>
      <Section className="custom-page">
        <StyledDashboardTitleContainer>
          <H1 title="Bienvenue sur votre tableau de bord" color="black" />
          {isNormalUser && <DashboardAlertWhatsapp />}
          {isCoach && <DashboardSupportCampaignBanner />}
        </StyledDashboardTitleContainer>
        <StyledBackofficeGrid className="mobile">
          <StyledDashboardRightColumn className="mobile">
            {renderRightColumnContent()}
          </StyledDashboardRightColumn>
          <StyledDashboardLeftColumn className="mobile">
            {renderLeftColumnContent()}
          </StyledDashboardLeftColumn>
        </StyledBackofficeGrid>
      </Section>
    </StyledBackofficeBackground>
  );
};
