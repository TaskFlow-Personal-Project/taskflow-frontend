export type UserRole = "USER" | "ADMIN";

export interface UserMeResponse {
    userId: number;
    name: string;
    email: string;
    role: UserRole;
}