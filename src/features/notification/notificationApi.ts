import { axiosInstance } from "../../api/axiosInstance";
import type { ApiResponse } from "../../types/api";
import type { NotificationResponse } from "./notificationTypes";

export const getNotifications = async (): Promise<
    ApiResponse<NotificationResponse[]>
> => {
    const response = await axiosInstance.get<ApiResponse<NotificationResponse[]>>(
        "/api/notifications"
    );

    return response.data;
};

export const readNotification = async (
    notificationId: number
): Promise<ApiResponse<NotificationResponse>> => {
    const response = await axiosInstance.patch<ApiResponse<NotificationResponse>>(
        `/api/notifications/${notificationId}/read`
    );

    return response.data;
};