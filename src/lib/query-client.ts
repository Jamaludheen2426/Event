import { QueryClient, QueryCache, MutationCache } from '@tanstack/react-query';
import { toast } from 'sonner';

/**
 * Standard Query Client configuration
 */
export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 5 * 60 * 1000, // 5 minutes
            gcTime: 10 * 60 * 1000, // 10 minutes
            retry: 1,
            refetchOnWindowFocus: false,
        },
    },
    queryCache: new QueryCache({
        onError: (error: any) => {
            // Don't show toast for 401s (handled by api-client interceptor)
            if (error?.response?.status !== 401) {
                toast.error(error?.response?.data?.message || 'Something went wrong');
            }
        },
    }),
    mutationCache: new MutationCache({
        onError: (error: any) => {
            if (error?.response?.status !== 401) {
                toast.error(error?.response?.data?.message || 'Action failed');
            }
        },
    }),
});

/**
 * Common query keys
 */
export const queryKeys = {
    auth: {
        user: () => ['auth', 'user'] as const,
    },
    events: {
        all: () => ['events'] as const,
        list: (params: any) => ['events', 'list', params] as const,
        detail: (id: string) => ['events', 'detail', id] as const,
    },
    // Placeholders for other keys
    approvals: {
        lists: () => ['approvals'] as const,
        pending: () => ['approvals', 'pending'] as const,
    }
};
