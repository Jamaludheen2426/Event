export interface AuthUser {
    id: string;
    email: string;
    firstName?: string;
    lastName?: string;
    role?: {
        id: string;
        name: string;
        slug: string;
    };
    permissions?: string[];
    companyId?: string;
    avatar?: string;
}

export interface LoginDto {
    email: string;
    password?: string;
}

export interface RegisterDto {
    email: string;
    password?: string;
    firstName: string;
    lastName: string;
}

export interface ChangePasswordDto {
    currentPassword?: string;
    newPassword?: string;
    confirmPassword?: string;
}

export interface ForgotPasswordDto {
    email: string;
}

export interface VerifyOTPDto {
    email: string;
    otp: string;
}

export interface ResetPasswordDto {
    email: string;
    otp: string;
    newPassword?: string;
}

export interface UpdateProfileDto {
    firstName?: string;
    lastName?: string;
    email?: string;
    avatar?: string;
}
