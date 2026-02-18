import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { apiClient } from '@/lib/api-client';
import { queryKeys } from '@/lib/query-client';
import { toast } from 'sonner';
import type {
    AuthUser,
    LoginDto,
    RegisterDto,
    ForgotPasswordDto,
    ResetPasswordDto,
    UpdateProfileDto,
} from '@/types';

// API functions
const authApi = {
    me: async (): Promise<AuthUser> => {
        const response = await apiClient.get('/auth/me');
        return response.data.data.user;
    },

    login: async (data: LoginDto): Promise<AuthUser> => {
        const response = await apiClient.post('/auth/login', data);
        return response.data.data.user;
    },

    register: async (data: RegisterDto): Promise<AuthUser> => {
        const response = await apiClient.post('/auth/register', data);
        return response.data.data.user;
    },

    logout: async (): Promise<void> => {
        await apiClient.post('/auth/logout');
    },

    forgotPassword: async (data: ForgotPasswordDto): Promise<void> => {
        await apiClient.post('/auth/forgot-password', data);
    },

    resetPassword: async (data: ResetPasswordDto): Promise<void> => {
        await apiClient.post('/auth/reset-password', data);
    },

    updateProfile: async (data: UpdateProfileDto): Promise<AuthUser> => {
        const response = await apiClient.put('/auth/update-profile', data);
        return response.data.data.user;
    },
};

// Get current user
export function useCurrentUser() {
    return useQuery({
        queryKey: queryKeys.auth.user(),
        queryFn: authApi.me,
        retry: false,
        staleTime: 10 * 60 * 1000,
    });
}

// Login mutation
export function useLogin() {
    const queryClient = useQueryClient();
    const router = useRouter();

    return useMutation({
        mutationFn: authApi.login,
        onSuccess: (user) => {
            queryClient.setQueryData(queryKeys.auth.user(), user);
            toast.success('Login successful');

            if (typeof window !== 'undefined') {
                const expiryDate = new Date();
                expiryDate.setSeconds(expiryDate.getSeconds() + 15);
                document.cookie = `auth_pending=true; path=/; expires=${expiryDate.toUTCString()}; SameSite=Lax`;
            }

            setTimeout(() => {
                router.push('/');
            }, 300);
        },
        onError: (error: any) => {
            console.error('Login error:', error);
            toast.error(error.response?.data?.message || 'Login failed');
        },
    });
}

// Register mutation
export function useRegister() {
    const queryClient = useQueryClient();
    const router = useRouter();

    return useMutation({
        mutationFn: authApi.register,
        onSuccess: (user) => {
            queryClient.setQueryData(queryKeys.auth.user(), user);
            toast.success('Registration successful');

            if (typeof window !== 'undefined') {
                const expiryDate = new Date();
                expiryDate.setSeconds(expiryDate.getSeconds() + 15);
                document.cookie = `auth_pending=true; path=/; expires=${expiryDate.toUTCString()}; SameSite=Lax`;
            }

            setTimeout(() => {
                router.push('/');
            }, 300);
        },
        onError: (error: any) => {
            console.error('Registration error:', error);
            toast.error(error.response?.data?.message || 'Registration failed');
        },
    });
}

// Logout mutation
export function useLogout() {
    const queryClient = useQueryClient();
    const router = useRouter();

    return useMutation({
        mutationFn: authApi.logout,
        onSuccess: () => {
            queryClient.clear();
            if (typeof window !== 'undefined') {
                document.cookie = 'auth_pending=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC; SameSite=Lax';
            }
            toast.success('Logged out successfully');
            router.push('/login');
        },
        onError: () => {
            queryClient.clear();
            router.push('/login');
        },
    });
}

// Auth context helper
export function useAuth() {
    const { data: user, isLoading, error } = useCurrentUser();

    return {
        user,
        isLoading,
        isAuthenticated: !!user && !error,
        isError: !!error,
    };
}
