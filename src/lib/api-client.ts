import axios, { AxiosError, AxiosRequestConfig, InternalAxiosRequestConfig } from 'axios';
import { toast } from 'sonner';
import { queryClient } from './query-client';

// Use the Next.js proxy route for same-domain cookie handling
const API_URL = '/api/proxy/v1';

// Custom error class for approval-required responses
export class ApprovalRequiredError extends Error {
    approval: unknown;
    constructor(message: string, approval?: unknown) {
        super(message);
        this.name = 'ApprovalRequiredError';
        this.approval = approval;
    }
}

/**
 * Type guard to check if an error is an ApprovalRequiredError
 */
export function isApprovalRequired(error: unknown): error is ApprovalRequiredError {
    return error instanceof ApprovalRequiredError;
}

// Create axios instance
export const apiClient = axios.create({
    baseURL: API_URL,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Response interceptor for error handling
apiClient.interceptors.response.use(
    (response) => {
        // Detect approval-required responses (HTTP 202)
        const data = response.data;
        if (response.status === 202 || data?.approval_required === true) {
            toast.info(data?.message || 'Approval request submitted.');
            throw new ApprovalRequiredError(data?.message || 'Approval required', data?.data);
        }
        return response;
    },
    (error: AxiosError) => {
        if (error.response?.status === 401) {
            if (typeof window !== 'undefined' && !window.location.pathname.includes('/login')) {
                window.location.href = '/login';
            }
        }
        return Promise.reject(error);
    }
);

// API Response types
export interface ApiResponse<T = unknown> {
    success: boolean;
    message?: string;
    data?: T;
    errors?: string[];
    approval_required?: boolean;
}

// Generic API functions
export const api = {
    get: async <T>(url: string, config?: AxiosRequestConfig): Promise<T> => {
        const response = await apiClient.get<ApiResponse<T>>(url, config);
        return response.data.data as T;
    },

    post: async <T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> => {
        const response = await apiClient.post<ApiResponse<T>>(url, data, config);
        return response.data.data as T;
    },

    put: async <T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> => {
        const response = await apiClient.put<ApiResponse<T>>(url, data, config);
        return response.data.data as T;
    },

    patch: async <T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> => {
        const response = await apiClient.patch<ApiResponse<T>>(url, data, config);
        return response.data.data as T;
    },

    delete: async <T>(url: string, config?: AxiosRequestConfig): Promise<T> => {
        const response = await apiClient.delete<ApiResponse<T>>(url, config);
        return response.data.data as T;
    },
};

export default api;
