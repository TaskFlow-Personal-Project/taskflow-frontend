import { axiosInstance } from "../../api/axiosInstance";
import type { ApiResponse } from "../../types/api";
import type { UserMeResponse } from "./userTypes";

export const getMyInfo = async (): Promise<ApiResponse<UserMeResponse>> => {
    const response = await axiosInstance.get<ApiResponse<UserMeResponse>>(
        "/api/users/me"
    );

    return response.data;
};