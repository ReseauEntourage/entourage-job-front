import {
  CompanyApproach,
  Contract as ContractValue,
  HeardAboutValue,
  WorkingExperience,
} from '@/src/constants';
import { AdminZone, DepartmentName } from '@/src/constants/departements';
import { ReportReasonValue } from '@/src/constants/reports';
import { RegistrableUserRoles, UserRoles } from '@/src/constants/users';
import { FilterConstant } from '@/src/constants/utils';
import { OnboardingStatus } from '@/src/features/wizard/onboarding/onboarding.constants';
import {
  CheckinEmploymentType,
  CheckinExchangeFrequency,
  CheckinExchangeMode,
  CheckinPerceivedSupport,
  CheckinStillInTouch,
} from '../constants/checkin';
import { CompanyGoal, CompanyUserRole } from '../constants/company';
import { ContactTypeEnum } from '../constants/contactTypes';
import { PublicSensibilise, EventMode, EventType } from '../constants/events';
import { Genders } from '../constants/genders';

export type SocialMedia =
  'facebook' | 'linkedin' | 'twitter' | 'whatsapp' | 'other';

export const APIRoutes = {
  USERS: 'users',
  AUTH: 'auth',
  CONTACTS: 'contact',
  CVS: 'cv',
  ORGANIZATIONS: 'organization',
  MESSAGE: 'message',
  READ_DOCUMENTS: 'readDocuments',
  EXTERNAL_CVS: 'external-cv',
  MESSAGING: 'messaging',
  COMPANIES: 'companies',
  RECRUITEMENT_ALERTS: 'recruitement-alerts',
  ELEARNING: 'elearning',
  LINKEDIN: 'linkedin',
  PROFILE_GENERATION: 'profile-generation',
  CHECKIN: 'checkin',
  HELP_GROUPS: 'help-groups',
  ADMIN_HELP_GROUPS: 'admin/help-groups',
  ADMIN_REPORTS: 'admin/reports',
  NOTIFICATIONS: 'notifications',
  CURRENT: 'current',
  SUPPORT_CAMPAIGN: 'support-campaign',
} as const;

export type APIRoute = (typeof APIRoutes)[keyof typeof APIRoutes];

export type Route<T extends APIRoute> = `/${T}/${string}` | `/${T}`;

export type Department = {
  id: string;
  name: string;
  value: string;
};

export type Organization = {
  id: string;
  name: string;
  address?: string;
  organizationReferent: {
    referentFirstName: string;
    referentLastName: string;
    referentMail: string;
    referentPhone: string;
  };
  zone: AdminZone;
  candidatesCount: number;
  referersCount: number;
};

export type OrganizationDto = {
  id?: string;
  name: string;
  address?: string;
  referentFirstName: string;
  referentLastName: string;
  referentMail: string;
  referentPhone: string;
  zone: AdminZone;
};

export type InviteCollaboratorsFromCompanyDto = {
  emails: string[];
};

export interface BusinessSector {
  id?: string;
  name: string;
  prefixes: string;
}

export type Occupation = {
  id?: string;
  name: string;
};

export interface Review {
  id?: string;
  content: string;
  authorLabel: string;
  authorName: string;
}

export type UserProfileSkill = {
  order: number;
};

export type Skill = {
  id?: string;
  name: string;
  userProfileSkill?: UserProfileSkill;
};

export interface Experience {
  id?: string;
  description?: string;
  title: string;
  startDate?: string;
  endDate?: string;
  company?: string;
  location?: string;
  order?: number;
  skills: Skill[];
}

export interface Formation {
  id?: string;
  description?: string;
  title: string;
  startDate?: string;
  endDate?: string;
  institution?: string;
  location?: string;
  skills: Skill[];
}

export type Language = {
  id: string;
  name: string;
  value: string;
};

export type UserProfileLanguage = {
  id?: string;
  level?: string;
  languageId: string;
  language?: Language;
};

export type UserProfileSectorOccupation = {
  id: string;
  businessSectorId?: string;
  businessSector?: BusinessSector;
  occupation?: Occupation;
  order: number;
};

export type Nudge = {
  id: string;
  value: string;
  nameRequest: string;
  nameOffer: string;
  order: number;
};

export type Interest = {
  id?: string;
  name: string;
  order: number;
};

export type UserProfileNudge = {
  id: string;
  createdAt: string;
  content: string | null;
  nudge?: Nudge;
};

export type Contract = {
  id: string;
  name: string;
};

export type UserProfile = {
  currentJob: string | null;
  description: string | null;
  department: DepartmentName;
  unavailableAt: string | null;
  unavailabilityReason: string | null;
  nudges: Nudge[] | null;
  customNudges: UserProfileNudge[] | null;
  sectorOccupations?: UserProfileSectorOccupation[];
  linkedinUrl: string | null;
  hasExternalCv: boolean;
  hasAcceptedEthicsCharter: boolean;
  hasPicture: boolean;
  reviews: Review[];
  experiences: Experience[];
  formations: Formation[];
  skills: Skill[];
  userProfileLanguages: UserProfileLanguage[];
  interests: Interest[];
  contracts: Contract[];
  optinNewsletter: boolean;
  optInRecommendations: boolean;
  allowPhysicalEvents: boolean;
  allowRemoteEvents: boolean;
};

export type Event = {
  salesForceId: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  eventType: EventType;
  participantsCount: number;
  registrationCount: number;
  mode: EventMode;
  meetingLink: string | null;
  fullAddress: string | null;
  duration: number | null;
  format?: string;
  goal?: string;
  audience?: string;
  sequences?: string[];
  isParticipating: boolean;
  publicSensibilise: PublicSensibilise[] | null;
};

/**
 * Contract shared by the conversation, profile and help group message
 * reports: a motive among the shared ones and an optional comment.
 */
export type ReportDto = {
  reason: ReportReasonValue;
  comment?: string;
};

export type UserReportDto = ReportDto;

export type ConversationReportDto = ReportDto;

export type UserSocialSituation = {
  hasCompletedSurvey: boolean;
};

export type CompanyUser = {
  role: CompanyUserRole;
  isAdmin: boolean;
};

export type Invitation = {
  id: string;
  createdAt: string;
  updatedAt: string;
  email: string;
  userId?: string;
  companyId?: string;
};

export type Company = {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  name: string;
  description: string | null;
  companyUser?: CompanyUser;
  logoUrl?: string;
  pendingInvitations?: Invitation[];
  businessSectors?: BusinessSector[];
  department: Department;
  url?: string | null;
  hiringUrl?: string | null;
  linkedInUrl?: string | null;
  goal: CompanyGoal | null;
  admin: {
    firstName: string;
    lastName: string;
  } | null;
};

export type CompaniesFilters = {
  search?: string;
  departments: string[];
  businessSectorIds: string[];
  onlyWithReferent: boolean;
};

export type ReadDocumentItem = {
  documentName: string;
  createdAt: string;
};

export type UserStats = {
  createdAt: string;
  averageDelayResponse: number | null;
  responseRate: number | null;
  totalConversationWithMirrorRoleCount: number | null;
  availableMirrorRoleParticipantsCount: number | null;
};

// Whether the dashboard donation block is shown to the current user
export type DonationBlock = {
  visible: boolean;
};

export type SupportCampaignStatus = 'inactive' | 'available' | 'sent';

export type SupportCampaignRecipient = {
  candidateId: string;
  conversationId: string;
  firstName: string;
  hasPicture: boolean;
};

/** Year-end support campaign of the coaches, as decided by the API. */
export type SupportCampaign = {
  /** Candidates offered on the send page; only when `available` */
  candidates: PublicProfile[];
  /** Pre-filled message, `{prénom}` kept literal; only when `available` */
  defaultMessage: string | null;
  /** True when none of the candidates is from the coach's zone */
  isOtherZones: boolean;
  /** Candidates who received the message; only when `sent` */
  recipients: SupportCampaignRecipient[];
  status: SupportCampaignStatus;
};

/** Light state of the campaign, for the dashboard banner */
export type SupportCampaignState = Pick<SupportCampaign, 'status'>;

export type SupportCampaignSendDto = {
  candidateIds: string[];
  content: string;
};

export type SupportCampaignSendResult = {
  failed: string[];
  sent: SupportCampaignRecipient[];
};

// No flag defined today — messaging_ai_assistant was removed once it stopped
// gating anything in practice. The generic betaFeatures mechanism below is
// kept for a future flag: add its key here when one is needed.
export enum FeatureKey {}

export type User = {
  id: string;
  createdAt?: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRoles;
  gender: Genders;
  phone: string;
  lastConnection: string;
  zone: AdminZone;
  OrganizationId?: string;
  isEmailVerified: boolean;
  userSocialSituation: UserSocialSituation;
  onboardingStatus: OnboardingStatus;
  onboardingCompletedAt: string | null;
  onboardingWebinarSkippedAt: string | null;
  elearningCompletedAt: string | null;
  betaFeatures: Record<FeatureKey, boolean>;
  hasLinkedinLinked: boolean;
  // Set from `GET /current`. `false` means the account has no password yet and
  // its session is restricted until it is finalized on `/finaliser-compte`.
  hasPassword?: boolean;
};

export type MemberUser = User & {
  userProfile?: { hasPicture: boolean; currentJob?: string | null } | null;
  organization?: { id: string; name: string } | null;
  referredCandidates?: User[];
};

export type WhatsappZone = {
  name: string;
  url: string;
  qr: string;
};

export enum AchievementType {
  SUPER_ENGAGED_COACH = 'super_engaged_coach',
}

export type UserAchievement = {
  id: string;
  createdAt: string;
  title: string;
  achievementType: AchievementType;
};

export type PublicAchievement = {
  firstName: string;
  lastName: string;
  gender: Genders;
  achievedAt: string;
  title: string;
  achievementType: AchievementType;
};

export type CriterionStat = {
  key: string;
  label: string;
  currentValue: number;
  threshold: number;
  isPercentage?: boolean;
};

export type AchievementProgressionEntry = {
  type: AchievementType;
  label: string;
  hasAchievement: boolean;
  /** ISO date string of when the badge was obtained, null if not yet obtained. */
  achievedAt: string | null;
  /** ISO date string of when the badge expires, null if not yet obtained. */
  expireAt: string | null;
  /** Rolling window (in months) over which the criteria stats are computed. */
  statsWindowMonths: number;
  criteria: CriterionStat[];
};

export type StaffContact = {
  // Account of the zone referent (missing while its line is not confirmed and its legacy account is unknown)
  userId?: string;
  name: string;
  email: string;
  img: string;
  // Without a picture, the contact shows the initial of the name
  hasPicture?: boolean;
};

export type ZoneReferentGroup = 'candidate' | 'coach' | 'referer' | 'company';

export type ZoneReferentLineStatus = 'confirmed' | 'pending';

/** A line of the « Référents » back office page: one zone and one profile. */
export type ZoneReferentLine = {
  zone: AdminZone;
  group: ZoneReferentGroup;
  status: ZoneReferentLineStatus;
  referent: {
    userId: string | null;
    firstName: string;
    lastName: string | null;
    img: string;
    hasPicture: boolean;
  };
  contactEmail: string;
  updatedBy: { firstName: string; lastName: string } | null;
  updatedAt: string | null;
};

/** An admin account that can be chosen as zone referent. */
export type ZoneReferentAdmin = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  hasPicture: boolean;
};

export type ZoneReferentUpdateDto = {
  userId: string;
  contactEmail: string;
};

/** Body of the 409 returned when an action would remove a referent account. */
export type ZoneReferentAccountError = {
  statusCode: 409;
  error: 'REFERENT_ACCOUNT';
  message: string;
  assignments: string[];
};

export type CurrentUserIdentity = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: UserRoles;
  zone: AdminZone;
  gender: Genders;
  lastConnection: string;
  isEmailVerified: boolean;
  OrganizationId: string | null;
  onboardingStatus: OnboardingStatus;
  onboardingCompletedAt: string | null;
  onboardingWebinarSkippedAt: string | null;
  elearningCompletedAt: string | null;
  betaFeatures: Record<FeatureKey, boolean>;
  hasLinkedinLinked: boolean;
  hasPassword: boolean;
};

export type CurrentUserProfile = {
  id: string;
  hasPicture: boolean;
  hasExternalCv: boolean;
  description: string | null;
  linkedinUrl: string | null;
  department: DepartmentName | null;
  unavailableAt: string | null;
  currentJob: string | null;
  optInRecommendations: boolean;
  nudges: UserProfile['nudges'];
  sectorOccupations: UserProfile['sectorOccupations'];
  allowPhysicalEvents: boolean;
  allowRemoteEvents: boolean;
};

export type CurrentUserProfileComplete = CurrentUserProfile & {
  experiences: UserProfile['experiences'];
  formations: UserProfile['formations'];
  skills: UserProfile['skills'];
  contracts: UserProfile['contracts'];
  reviews: UserProfile['reviews'];
  interests: UserProfile['interests'];
  customNudges: UserProfile['customNudges'];
  userProfileLanguages: UserProfile['userProfileLanguages'];
  hasExtractedCvData: boolean;
};

export type CurrentUserCompany = {
  id: string;
  name: string;
  description: string | null;
  goal: CompanyGoal | null;
  url: string | null;
  hiringUrl: string | null;
  linkedInUrl: string | null;
  logoUrl: string | null;
  businessSectors: BusinessSector[];
  department: Department | null;
  companyUser: {
    isAdmin: boolean;
    role: CompanyUserRole | null;
  };
} | null;

export type CurrentUserOrganization = {
  id: string;
  name: string;
  address: string | null;
  zone: AdminZone;
} | null;

export type CurrentUserReferredUser = {
  id: string;
  firstName: string;
  lastName: string;
  role: UserRoles;
  email: string;
  coachesContactedCount: number;
  eventsParticipatedCount: number;
  referredAt: string | null;
  onboardingCompletedAt: string | null;
};

export type CurrentUserReferrer = {
  referer: {
    id: string;
    firstName: string;
    lastName: string;
  } | null;
};

export type EventParticipant = Pick<
  User,
  'id' | 'firstName' | 'lastName' | 'role'
> & {
  userProfile: Pick<UserProfile, 'hasPicture'>;
};

export type EventWithParticipants = Event & {
  participants: EventParticipant[];
};

export type UserDto = {
  firstName: string;
  lastName: string;
  role: UserRoles;
  gender: Genders;
  zone: AdminZone;
  phone: string;
  email: string;
  OrganizationId?: string;
  id?: string;
  userProfile?: UserProfile;
  lastConnection?: string;
  onboardingStatus?: OnboardingStatus;
  onboardingWebinarSkippedAt?: string | null;
};

export type UserRegistrationDto = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  role: RegistrableUserRoles;
  campaign?: string;
  department: DepartmentName;
  nudges?: Nudge[];
  workingRight?: string;
  organizationId?: string;
  birthDate: string;
  occupations?: Occupation[];
  sectorOccupations?: UserProfileSectorOccupation[];
  currentJob?: string;
  materialInsecurity?: string;
  networkInsecurity?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  utmId?: string;
};

export type UserReferingDto = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  campaign?: string;
  department: DepartmentName;
  nudges?: Nudge[];
  workingRight?: string;
  birthDate: string;
  sectorOccupations?: UserProfileSectorOccupation[];
};

export type ContactContactUs = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  structure: string;
  message: string;
  heardAbout: HeardAboutValue;
  cgu: boolean;
};

export type UpdateCompanyDto = {
  name?: string;
  description?: string;
  logo?: File;
  departmentId?: string;
  url?: string | null;
  linkedInUrl?: string | null;
  hiringUrl?: string | null;
  goal?: CompanyGoal;
  businessSectorIds?: string[];
};

export type ContactCompany = {
  firstName: string;
  lastName: string;
  approach: CompanyApproach;
  email: string;
  company: string;
  position: string;
  zone: AdminZone;
  phone?: string;
  heardAbout?: HeardAboutValue;
};

export type ContactNewsletter = {
  email: string;
  zone?: string;
  status?: string;
};

export type CandidateInscription = {
  birthdate: string;
  email: string;
  firstName: string;
  heardAbout: string;
  infoCo?: string;
  lastName: string;
  location: string;
  phone: string;
  workingRight: string;
  tsPrescripteur?: string;
};

export type Media = {
  id: string;
  name: string;
  s3Key: string;
  mimeType: string;
  size: number;
  userId: string;
  signedUrl: string;
};

export enum MessageType {
  USER = 'USER',
  SERVICE = 'SERVICE',
}

export enum ServiceMessageKind {
  CHECKIN_NOTE = 'CHECKIN_NOTE',
}

export type CheckinNoteMetadata = {
  authorFirstName: string;
  quotedText: string;
};

export type Message = {
  id: string;
  content: string;
  authorId: string | null;
  createdAt: string;
  updatedAt: string;
  conversationId: string;
  type: MessageType;
  // Only set for `type: SERVICE` messages.
  serviceMessageKind: ServiceMessageKind | null;
  // Only set for `type: SERVICE` messages, payload specific to `serviceMessageKind`.
  metadata: CheckinNoteMetadata | null;
  // Null only for `type: SERVICE` messages.
  author: User | null;
  medias: Media[];
};

export type ConversationCheckin = {
  id: string;
  conversationId: string;
  userId: string;
  stillInTouch: CheckinStillInTouch | null;
  exchangeModes: CheckinExchangeMode[] | null;
  exchangeFrequency: CheckinExchangeFrequency | null;
  perceivedBenefits: string[] | null;
  employmentType: CheckinEmploymentType | null;
  perceivedSupport: CheckinPerceivedSupport | null;
  rating: number | null;
  comment: string | null;
  contactRequestedAt: string | null;
  noteSentAt: string | null;
  completedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type CheckinOtherParticipant = Pick<
  User,
  'id' | 'firstName' | 'lastName' | 'role' | 'gender'
> & {
  userProfile: Pick<UserProfile, 'hasPicture'> | null;
};

export type CheckinState = {
  eligible: boolean;
  otherParticipant: CheckinOtherParticipant | null;
  checkin: ConversationCheckin | null;
};

export type SubmitCheckinAnswerParams = Partial<{
  stillInTouch: CheckinStillInTouch;
  exchangeModes: CheckinExchangeMode[];
  exchangeFrequency: CheckinExchangeFrequency;
  perceivedBenefits: string[];
  employmentType: CheckinEmploymentType;
  perceivedSupport: CheckinPerceivedSupport;
  rating: number;
  comment: string;
}>;

export type ConversationParticipant = Pick<
  User,
  | 'id'
  | 'firstName'
  | 'lastName'
  | 'role'
  | 'gender'
  | 'zone'
  | 'email'
  | 'elearningCompletedAt'
> & {
  userProfile: Pick<UserProfile, 'hasPicture' | 'unavailableAt'> | null;
  conversationParticipant: {
    id: string;
    seenAt: string;
    createdAt: string;
    updatedAt: string;
  };
};
export type ConversationParticipants = ConversationParticipant[];

export enum ConversationType {
  DIRECT = 'direct',
  GROUP = 'group',
}

export type Conversation = {
  id: string;
  type: ConversationType;
  createdAt?: string;
  updatedAt?: string;
  messages: Message[];
  participants: ConversationParticipants;
  seenAt?: string;
  archivedAt?: string | null;
  assistantBannerDismissedAt?: string | null;
};

export type MessageWithConversation = Message & {
  conversation: Conversation;
};

export type PublicProfile = {
  id: string;
  firstName: string;
  lastName: string;
  linkedinUrl?: string;
  role: UserRoles;
  gender: Genders;
  department: DepartmentName;
  currentJob: string;
  description: string;
  elearningCompletedAt: string | null;
  unavailableAt: string | null;
  customNudges: UserProfileNudge[];
  nudges: Nudge[];
  sectorOccupations: UserProfileSectorOccupation[];
  experiences: Experience[];
  formations: Formation[];
  skills: Skill[];
  userProfileLanguages: UserProfileLanguage[];
  interests: Interest[];
  reviews: Review[];
  contracts: Contract[];
  occupations: Occupation[];
  cvUrl?: string;
  hasExternalCv: boolean;
  hasPicture: boolean;
  company: Company | null;
  lastConnection: string;
  achievements: UserAchievement[];
} & UserStats;

export type PublicCV = Pick<User, 'id' | 'firstName' | 'lastName' | 'role'> & {
  userProfile: Pick<
    UserProfile,
    // Attributes
    | 'department'
    | 'description'
    | 'linkedinUrl'
    | 'hasPicture'

    // Relations
    | 'sectorOccupations'
    | 'skills'
    | 'contracts'
    | 'userProfileLanguages'
    | 'nudges'
    | 'customNudges'
    | 'reviews'
    | 'experiences'
    | 'formations'
    | 'interests'
  >;
};

export type MatchingReason =
  'profile' | 'needs' | 'activity' | 'locationCompatibility';

export type ProfileRecommendation = {
  id: string;
  publicProfile: PublicProfile;
  reason: MatchingReason | null;
};

export type ProfileRecommendationPage = {
  embeddingPending: boolean;
  recommendations: ProfileRecommendation[];
  nextCursor: number | null;
};

export type PrivateProfile = PublicProfile & {
  email: string;
  phone: string;
};

export type PreRegistrationCompatibleProfilesResponse = {
  count: number;
  profiles: PublicProfile[];
  broadened?: boolean;
};

export type Profile = PublicProfile | PrivateProfile;

export type ProfilesFilters = {
  role: UserRoles;
  search?: string;
  nudgeIds: string | string[];
  departments: string | string[];
  businessSectorIds: string | string[];
  contactTypes: ContactTypeEnum | ContactTypeEnum[];
  isAvailable?: boolean;
  sort?: string;
  hasSuperCoachBadge?: boolean;
};

export type EventsFilters = {
  eventTypes: EventType | EventType[];
  search?: string;
  departmentIds: string | string[];
  modes?: EventMode | EventMode[];
  isParticipating?: boolean;
  includePastEvents?: boolean;
  publicSensibilise?: PublicSensibilise | PublicSensibilise[];
};

export type PostAuthSendVerifyEmailParams = {
  token?: string;
  email?: string;
};

export type PostAuthVerifyOtpParams = {
  email: string;
  code: string;
};

export type PostAuthFinalizeAccountParams = {
  // Omitted when the identity is proven by the session of an account without
  // a password (e.g. after an autologin link) instead of an activation link.
  token?: string;
  password: string;
};

export type PostAuthSendFinalizeReferedUserParams = {
  token: string;
};

export type PostAuthAutologinParams = {
  token: string;
};

export type ExternalCv = {
  url: string;
};

export type RecruitementAlert = {
  id: string;
  name: string;
  jobName: string;
  department: DepartmentName | null;
  workingExperienceYears: WorkingExperience | null;
  contractType: ContractValue | null;
  companyId: string;
  businessSectors?: BusinessSector[];
  skills?: Skill[];
  createdAt: string;
  updatedAt: string;
};

export type RecruitementAlertDto = {
  companyId: string;
  name: string;
  jobName: string;
  department: DepartmentName | null;
  businessSectorIds?: string[];
  workingExperienceYears: WorkingExperience | null;
  contractType: ContractValue | null;
  skills?: FilterConstant<string>[];
};

export type UserWithCompanyAndConversations = User & {
  conversations: Conversation[];
  companyUser: CompanyUser;
  userProfile?: Pick<
    UserProfile,
    'hasPicture' | 'unavailableAt' | 'currentJob' | 'sectorOccupations'
  > | null;
  achievements?: UserAchievement[];
  invitations?: Invitation[];
};

export type CompanyWithUsers = Company & {
  users: UserWithCompanyAndConversations[];
  pendingInvitations: Invitation[];
};

export type AiAssistantMessageRole = 'user' | 'assistant';

export type AiAssistantMessage = {
  id: string;
  role: AiAssistantMessageRole;
  content: string;
  createdAt?: string;
};

export type AiAssistantSession = {
  messages: AiAssistantMessage[];
};

/// Help groups ///

export type HelpGroupReactionEmoji = '💪' | '❤️' | '👏' | '🙌' | '🎉';

/**
 * Minimal author: the full last name and the email are never exposed. A
 * deleted account only keeps `isDeleted`.
 */
export type HelpGroupAuthor = {
  id: string | null;
  firstName: string | null;
  lastNameInitial: string | null;
  roleLabel: string | null;
  // Profile picture: its URL is built from the user id
  hasPicture: boolean;
  isDeleted: boolean;
  // Entourage admin: their links open without the external link warning
  isAdmin: boolean;
  profileLinkable: boolean;
  // Only for the author of the original message, when the profile is linkable
  department?: string | null;
};

// Carries no count on purpose: a number of reactions is never displayed
export type HelpGroupReactionsSummary = {
  emojis: HelpGroupReactionEmoji[];
  firstNames: string[];
  hasOthers: boolean;
};

export type HelpGroupContributor = {
  id: string;
  initials: string;
  hasPicture: boolean;
};

export type HelpGroupCard = {
  id: string;
  slug: string;
  name: string;
  description: string;
  membersCount: number;
  isMember: boolean;
  recentContributors: HelpGroupContributor[];
  pinnedAt: string | null;
};

export type HelpGroupViewerState =
  'canWrite' | 'mustJoin' | 'mustCompleteElearning';

/**
 * What the viewer can do in a group, computed by the back: the front picks
 * the invitation shown instead of the write actions from it.
 */
export type HelpGroupViewerPermissions = {
  state: HelpGroupViewerState;
  // The charter is common to every group and accepted once per person
  charterAccepted: boolean;
};

export type HelpGroupPage = {
  id: string;
  slug: string;
  name: string;
  description: string;
  membersCount: number;
  isMember: boolean;
  // "Emails de ce groupe" of the viewer; null when not a member
  emailsEnabled: boolean | null;
  isPublished: boolean;
  viewerPermissions: HelpGroupViewerPermissions;
};

/**
 * A current member of a group, with the same minimal projection as the
 * authors of the messages — `GET /help-groups/:slug/members`.
 */
export type HelpGroupMember = {
  author: HelpGroupAuthor;
  hasPicture: boolean;
  // Date of the current membership
  joinedAt: string;
};

export type HelpGroupMembersPage = {
  members: HelpGroupMember[];
  // Number of members matching the filters
  total: number;
};

// Same motives as every report
export type HelpGroupReportReason = ReportReasonValue;

export type HelpGroupDiscussionItem = {
  id: string;
  title: string | null;
  createdAt: string;
  lastActivityAt: string;
  author: HelpGroupAuthor;
  repliesCount: number;
  reactionsSummary: HelpGroupReactionsSummary | null;
  // Hidden after reports: only listed for its author and the admins
  isUnderReview: boolean;
};

export type HelpGroupDiscussionGroup = {
  id: string;
  slug: string;
  name: string;
  isPublished: boolean;
};

export type HelpGroupDiscussion = HelpGroupDiscussionItem & {
  content: string;
  editedAt: string | null;
  viewerReaction: HelpGroupReactionEmoji | null;
  group: HelpGroupDiscussionGroup;
  // Admins only, on a message under review
  reportReasons?: HelpGroupReportReason[];
};

/**
 * A message hidden after reports, for a reader who is neither its author nor
 * an admin: the back sends neither its content, title, author nor reactions.
 * A hidden reply is exactly this shape.
 */
export type HelpGroupHiddenMessage = {
  id: string;
  isUnderReview: true;
};

/**
 * A hidden discussion stays readable at its address with its replies: for a
 * reader, the back adds its group and replies count (and nothing else) to
 * the minimal projection — `GET /help-groups/:slug/discussions/:id`.
 */
export type HelpGroupHiddenDiscussion = HelpGroupHiddenMessage & {
  group: HelpGroupDiscussionGroup;
  repliesCount: number;
};

export type HelpGroupDiscussionView =
  HelpGroupDiscussion | HelpGroupHiddenDiscussion;

export type HelpGroupReply = {
  id: string;
  content: string;
  createdAt: string;
  editedAt: string | null;
  author: HelpGroupAuthor;
  reactionsSummary: HelpGroupReactionsSummary | null;
  viewerReaction: HelpGroupReactionEmoji | null;
  isUnderReview: boolean;
  // Admins only, on a message under review
  reportReasons?: HelpGroupReportReason[];
};

export type HelpGroupReplyView = HelpGroupReply | HelpGroupHiddenMessage;

export const isHelpGroupHiddenMessage = (
  message: HelpGroupDiscussionView | HelpGroupReplyView
): message is HelpGroupHiddenMessage | HelpGroupHiddenDiscussion =>
  !('content' in message);

// The reported message: the discussion itself or one of its replies
export type HelpGroupReportDto = {
  target: { discussionId: string } | { replyId: string };
  reason: HelpGroupReportReason;
  comment?: string;
};

export type CursorPage<T> = {
  items: T[];
  nextCursor: string | null;
};

export type HelpGroupAdminItem = {
  id: string;
  slug: string;
  name: string;
  description: string;
  publishedAt: string | null;
  pinnedAt: string | null;
  createdAt: string;
  deletedAt: string | null;
  membersCount: number;
  discussionsCount: number;
  lastActivityAt: string | null;
};

export type HelpGroupDto = {
  name: string;
  description: string;
};

export type HelpGroupTitleSource = 'AI_ACCEPTED' | 'AI_EDITED' | 'MANUAL';

export type HelpGroupDiscussionDto = {
  title: string;
  content: string;
  titleSource: HelpGroupTitleSource;
  acceptCharter?: boolean;
};

export type HelpGroupReplyDto = {
  content: string;
  acceptCharter?: boolean;
};

// The reacted message: the discussion itself or one of its replies
export type HelpGroupReactionTarget =
  { discussionId: string } | { replyId: string };

export type HelpGroupReactionResult = {
  targetId: string;
  reactionsSummary: HelpGroupReactionsSummary | null;
  viewerReaction: HelpGroupReactionEmoji | null;
};

export type HelpGroupDeletionReason =
  'PERSONAL_DATA' | 'DISRESPECT' | 'SPAM' | 'OFF_TOPIC' | 'OTHER';

export type HelpGroupModerationDto = {
  reason: HelpGroupDeletionReason;
  comment?: string;
};

export type HelpGroupMessageRevisions = {
  current: { title: string | null; content: string; date: string };
  // Most recent first
  previous: {
    id: string;
    title: string | null;
    content: string;
    createdAt: string;
  }[];
};

export type HelpGroupAdminAction =
  'publish' | 'unpublish' | 'pin' | 'unpin' | 'restore';

// Notifications center (the bell)

export type NotificationType =
  'HELP_GROUP_REPLY' | 'HELP_GROUP_REACTION' | 'HELP_GROUP_DISCUSSION';

/**
 * A notification of the bell, one per subject (a discussion for the replies,
 * a message for the reactions). The label is composed by the back, in first
 * names and never with a number.
 */
export type NotificationItem = {
  id: string;
  type: NotificationType;
  label: string;
  // Beginning of the latest reply, for a reply notification
  excerpt: string | null;
  context: {
    groupName: string;
    discussionTitle: string | null;
  };
  lastEventAt: string;
  seen: boolean;
  destination: {
    slug: string;
    discussionId: string;
    // The first unseen reply, or the reacted reply; null for the discussion
    replyId: string | null;
  };
};

/*
 * Reports admin tab ("Signalements")
 */

export type ReportTargetType =
  'POST' | 'POST_REPLY' | 'CONVERSATION' | 'USER_PROFILE';

// Type filter of the tab: discussions and replies are "group messages"
export type ReportTargetFilter =
  'CONVERSATION' | 'USER_PROFILE' | 'GROUP_MESSAGE';

// PENDING while one of the reports of the target is still to handle
export type ReportTargetStatus = 'PENDING' | 'RESOLVED';

export type ReportReason = ReportDto['reason'];

// A report with a human reporter, or one created automatically (e.g. a
// forbidden expression detected in a help group message)
export type ReportOrigin = 'MEMBER' | 'AUTOMATIC';

export type ReportTargetItem = {
  targetType: ReportTargetType;
  targetId: string;
  label: string;
  zones: AdminZone[];
  origins: ReportOrigin[];
  pendingCount: number;
  reportsCount: number;
  reasons: ReportReason[];
  lastReportedAt: string;
  status: ReportTargetStatus;
};

export type ReportTargetsParams = {
  type?: ReportTargetFilter;
  status?: ReportTargetStatus;
  origin?: ReportOrigin;
  zone?: AdminZone;
  cursor?: string;
};

// Null for a deleted account, shown "Utilisateur supprimé"
export type ReportUser = {
  id: string;
  firstName: string;
  lastName: string;
  role: UserRoles;
  zone: AdminZone | null;
} | null;

export type ReportItem = {
  id: string;
  reporter: ReportUser;
  // Null reporter + MEMBER origin: deleted account. Null reporter +
  // AUTOMATIC origin: no human reporter at all, shown "Détection automatique"
  origin: ReportOrigin;
  reason: ReportReason;
  comment: string | null;
  zone: AdminZone | null;
  status: 'PENDING' | 'RESOLVED';
  createdAt: string;
  resolution: 'RESTORED' | 'DELETED' | 'MANUAL' | 'DISMISSED' | null;
  resolvedAt: string | null;
  resolvedBy: ReportUser;
  resolutionNote: string | null;
};

export type ReportGroupMessageState = 'VISIBLE' | 'HIDDEN' | 'DELETED';

export type ReportTargetContext =
  | { targetType: 'CONVERSATION'; participants: ReportUser[] }
  | { targetType: 'USER_PROFILE'; user: ReportUser }
  | {
      targetType: 'POST' | 'POST_REPLY';
      group: { id: string; name: string; slug: string } | null;
      message: {
        discussionId: string;
        discussionTitle: string;
        isEdited: boolean;
        replyId: string | null;
        title: string | null;
        content: string;
        author: ReportUser;
        state: ReportGroupMessageState;
        createdAt: string;
      } | null;
    };

export type ReportTargetDetail = {
  targetType: ReportTargetType;
  targetId: string;
  label: string;
  status: ReportTargetStatus;
  // False for a group message, handled in its group
  canResolve: boolean;
  reports: ReportItem[];
  context: ReportTargetContext;
};

export type ReportConversationMessagesPage = {
  messages: Message[];
  nextCursor: string | null;
};

/** Password rule in force, served by GET /auth/password-policy */
export interface PasswordPolicy {
  minLength: number;
  maxLength: number;
  requiredCharacterTypes: string[];
  rejectsBreachedPasswords: boolean;
  examplePassphrase: string;
}
