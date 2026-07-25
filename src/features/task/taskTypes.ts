export type TaskStatus = "TODO" | "IN_PROGRESS" | "DONE";

export interface TaskCreateRequest {
    title: string;
    description: string;
    assigneeId: number | null;
    dueDate: string | null;
}

export interface TaskUpdateRequest {
    title: string;
    description: string;
    assigneeId: number | null;
    dueDate: string | null;
}

export interface TaskStatusUpdateRequest {
    status: TaskStatus;
}

export interface TaskSearchParams {
    status?: TaskStatus | "";
    assigneeId?: number | "";
    keyword?: string;
    page?: number;
    size?: number;
}

export interface TaskResponse {
    taskId: number;
    projectId: number;
    creatorId: number;
    assigneeId: number | null;
    title: string;
    description: string;
    status: TaskStatus;
    dueDate: string | null;
    version: number;
}