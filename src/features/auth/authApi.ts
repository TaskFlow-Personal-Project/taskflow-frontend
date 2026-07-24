import { axiosInstance } from "../../api/axiosInstance";
import type { ApiResponse } from "../../types/api";
import type {
    LoginRequest,
    LoginResponse,
    SignupRequest,
    SignupResponse,
} from "./authTypes";

export const signup = async (
    request: SignupRequest
): Promise<ApiResponse<SignupResponse>> => {
    const response = await axiosInstance.post<ApiResponse<SignupResponse>>(
        "/api/auth/signup",
        request
    );

    return response.data;
};

export const login = async (
    request: LoginRequest
): Promise<ApiResponse<LoginResponse>> => {
    const response = await axiosInstance.post<ApiResponse<LoginResponse>>(
        "/api/auth/login",
        request
    );

    return response.data;
};