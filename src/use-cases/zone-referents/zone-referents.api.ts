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

// Explicit code of a 400 from the back. UNKNOWN_LINE cannot come from the
// page (its zones and profiles are fixed): it is reported as a failure.
export const getInvalidField = (code: unknown) => {
  if (code === 'INVALID_CONTACT_EMAIL') {
    return ZoneReferentSaveError.INVALID_EMAIL;
  }
  if (code === 'INVALID_REFERENT') {
    return ZoneReferentSaveError.INVALID_REFERENT;
  }
  return ZoneReferentSaveError.FAILED;
};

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
                ? getInvalidField(error.response.data?.error)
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
