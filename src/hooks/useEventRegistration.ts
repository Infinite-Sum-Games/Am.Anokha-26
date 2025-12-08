import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { RegistrationService } from '@/services/registration.service';

export const useEventRegistration = (eventId: string) => {
  const queryClient = useQueryClient();

  const { data: registrationStatus, isLoading: isStatusLoading } = useQuery({
    queryKey: ['eventRegistration', eventId],
    queryFn: () => RegistrationService.checkRegistrationStatus(eventId),
    enabled: !!eventId,
    retry: false,
  });

  const registerMutation = useMutation({
    mutationFn: (data?: any) =>
      RegistrationService.registerForEvent(eventId, data),
    onSuccess: () => {
      toast.success('Successfully registered for event!');
      queryClient.invalidateQueries({ queryKey: ['event', eventId] });
      queryClient.invalidateQueries({ queryKey: ['events'] });
      queryClient.invalidateQueries({ queryKey: ['registeredEvents'] });
      queryClient.invalidateQueries({
        queryKey: ['eventRegistration', eventId],
      });
    },
    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message || 'Failed to register for event',
      );
    },
  });

  return {
    registrationStatus,
    isStatusLoading,
    register: registerMutation.mutate,
    isRegistering: registerMutation.isPending,
  };
};
