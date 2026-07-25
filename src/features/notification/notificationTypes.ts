export type NotificationType = "TASK_ASSIGNED" | "TASK_COMMENTED";

export interface NotificationResponse {
    notificationId: number;
    receiverId: number;
    workspaceId: number;
    projectId: number;
    taskId: number;
    type: NotificationType;
    message: string;
    readStatus: boolean;
    createdAt: string;
}