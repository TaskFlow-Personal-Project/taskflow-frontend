import { axiosInstance } from "../../api/axiosInstance";
import type { ApiResponse } from "../../types/api";
import type {
    PasswordUpdateRequest,
    UserMeResponse,
    UserUpdateRequest,
} from "./userTypes";

export const getMyInfo = async (): Promise<ApiResponse<UserMeResponse>> => {
    const response = await axiosInstance.get<ApiResponse<UserMeResponse>>(
        "/api/users/me"
    );

    return response.data;
};

export const updateMyInfo = async (
    request: UserUpdateRequest
): Promise<ApiResponse<UserMeResponse>> => {
    const response = await axiosInstance.patch<ApiResponse<UserMeResponse>>(
        "/api/users/me",
        request
    );

    return response.data;
};

export const updateMyPassword = async (
    request: PasswordUpdateRequest
): Promise<ApiResponse<null>> => {
    const response = await axiosInstance.patch<ApiResponse<null>>(
        "/api/users/me/password",
        request
    );

    return response.data;
};