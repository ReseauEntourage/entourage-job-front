import { Api } from '@/src/api';
import {
  SupportCampaign,
  SupportCampaignSendDto,
  SupportCampaignSendResult,
  SupportCampaignState,
} from '@/src/api/types';
import { api } from '@/src/store/api/api.slice';

export const supportCampaignApi = api.injectEndpoints({
  endpoints: (builder) => ({
    /** State of the year-end support campaign for the current coach. */
    getSupportCampaign: builder.query<SupportCampaign, void>({
      queryFn: async () => {
        try {
          const { data } = await Api.getSupportCampaign();
          return { data };
        } catch (error) {
          console.error(error);
          return { error };
        }
      },
    }),
    /** Light state for the dashboard banner: no candidate selection. */
    getSupportCampaignStatus: builder.query<SupportCampaignState, void>({
      queryFn: async () => {
        try {
          const { data } = await Api.getSupportCampaignStatus();
          return { data };
        } catch (error) {
          console.error(error);
          return { error };
        }
      },
    }),
    /**
     * Sends the support message. When at least one message went out, the
     * campaign is used up: the cached state switches to `sent` right away, so
     * the dashboard banner disappears and the page shows the confirmation.
     */
    sendSupportCampaign: builder.mutation<
      SupportCampaignSendResult,
      SupportCampaignSendDto
    >({
      queryFn: async (params) => {
        try {
          const { data } = await Api.postSupportCampaignSend(params);
          return { data };
        } catch (error) {
          console.error(error);
          return { error };
        }
      },
      onQueryStarted: async (_arg, { dispatch, queryFulfilled }) => {
        try {
          const { data } = await queryFulfilled;
          if (data.sent.length > 0) {
            dispatch(
              supportCampaignApi.util.updateQueryData(
                'getSupportCampaign',
                undefined,
                (draft) => {
                  draft.status = 'sent';
                  draft.recipients = data.sent;
                  draft.candidates = [];
                  draft.defaultMessage = null;
                }
              )
            );
            dispatch(
              supportCampaignApi.util.updateQueryData(
                'getSupportCampaignStatus',
                undefined,
                (draft) => {
                  draft.status = 'sent';
                }
              )
            );
          }
        } catch {
          // The page shows the error and keeps the coach's input
        }
      },
    }),
  }),
});

export const {
  useGetSupportCampaignQuery,
  useGetSupportCampaignStatusQuery,
  useSendSupportCampaignMutation,
} = supportCampaignApi;
