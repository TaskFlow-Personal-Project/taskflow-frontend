export type UserRole = "USER" | "ADMIN";

export interface UserMeResponse {
    userId: number;
    name: string;
    email: string;
    role: UserRole;
}

export interface UserUpdateRequest {
    name: string;
    email: string;
    currentPassword: string;
}

export interface PasswordUpdateRequest {
    currentPassword: string;
    newPassword: string;
}