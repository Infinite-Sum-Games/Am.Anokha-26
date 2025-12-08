import { apiGet, apiPost } from '@/lib/api';

export const RegistrationService = {
  checkRegistrationStatus: async (eventId: string): Promise<any> => {
    return apiGet(`/events/${eventId}/book`);
  },

  registerForEvent: async (eventId: string, data?: any): Promise<any> => {
    return apiPost(`/events/${eventId}/book`, data);
  },
};
