import { isAxiosError } from 'axios';
import { Api } from '@/src/api';
import {
  ZoneReferentAdmin,
  ZoneReferentGroup,
  ZoneReferentLine,
  ZoneReferentUpdateDto,
} from '@/src/api/types';
import { AdminZone } from '@/src/constants/departements';
import { api } from '@/src/store/api/api.slice';

export const ZONE_REFERENTS_TAG = 'ZoneReferents';

/** Failures of a save, so that the modal can point at the faulty field. */
export enum ZoneReferentSaveError {
  // 400 on the contact email (refused by @IsEmail on the back)
  INVALID_EMAIL = 'INVALID_EMAIL',
  // 400 on the referent: the account is not an active admin
  INVALID_REFERENT = 'INVALID_REFERENT',
  FAILED = 'FAILED',
}

// The validation messages of the back name the faulty field
const getInvalidField = (message: unknown) =>
  [message].flat().some((text) => String(text).includes('contactEmail'))
    ? ZoneReferentSaveError.INVALID_EMAIL
    : ZoneReferentSaveError.INVALID_REFERENT;

const zoneReferentsTaggedApi = api.enhanceEndpoints({
  addTagTypes: [ZONE_REFERENTS_TAG],
});

export const zoneReferentsApi = zoneReferentsTaggedApi.injectEndpoints({
  endpoints: (builder) => ({
    /** The 28 lines of the page, confirmed or still pending. */
    getZoneReferents: builder.query<ZoneReferentLine[], void>({
      queryFn: async () => {
        try {
          const { data } = await Api.getZoneReferents();
          return { data };
        } catch (error) {
          console.error(error);
          return { error: ZoneReferentSaveError.FAILED };
        }
      },
      providesTags: [ZONE_REFERENTS_TAG],
    }),

    /** Admin accounts matching a name or an email, 20 at most. */
    searchZoneReferentAdmins: builder.query<ZoneReferentAdmin[], string>({
      queryFn: async (search) => {
        try {
          const { data } = await Api.getZoneReferentAdmins(search);
          return { data };
        } catch (error) {
          console.error(error);
          return { error: ZoneReferentSaveError.FAILED };
        }
      },
    }),

    /** Saves the referent and the contact email of a line. */
    updateZoneReferent: builder.mutation<
      ZoneReferentLine,
      { zone: AdminZone; group: ZoneReferentGroup; dto: ZoneReferentUpdateDto }
    >({
      queryFn: async ({ zone, group, dto }) => {
        try {
          const { data } = await Api.putZoneReferent(zone, group, dto);
          return { data };
        } catch (error) {
          return {
            error:
              isAxiosError(error) && error.response?.status === 400
                ? getInvalidField(error.response.data?.message)
                : ZoneReferentSaveError.FAILED,
          };
        }
      },
      invalidatesTags: [ZONE_REFERENTS_TAG],
    }),
  }),
});

export const {
  useGetZoneReferentsQuery,
  useLazySearchZoneReferentAdminsQuery,
  useUpdateZoneReferentMutation,
} = zoneReferentsApi;
