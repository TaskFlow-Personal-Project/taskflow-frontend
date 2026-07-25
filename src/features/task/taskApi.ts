import { axiosInstance } from "../../api/axiosInstance";
import type { ApiResponse, PageResponse } from "../../types/api";
import type {
    TaskCreateRequest,
    TaskResponse,
    TaskSearchParams,
    TaskStatusUpdateRequest,
    TaskUpdateRequest,
} from "./taskTypes";

export const getTasks = async (
    workspaceId: number,
    projectId: number,
    params: TaskSearchParams
): Promise<ApiResponse<PageResponse<TaskResponse>>> => {
    const response = await axiosInstance.get<
        ApiResponse<PageResponse<TaskResponse>>
    >(`/api/workspaces/${workspaceId}/projects/${projectId}/tasks`, {
        params,
    });

    return response.data;
};

export const getTask = async (
    workspaceId: number,
    projectId: number,
    taskId: number
): Promise<ApiResponse<TaskResponse>> => {
    const response = await axiosInstance.get<ApiResponse<TaskResponse>>(
        `/api/workspaces/${workspaceId}/projects/${projectId}/tasks/${taskId}`
    );

    return response.data;
};

export const createTask = async (
    workspaceId: number,
    projectId: number,
    request: TaskCreateRequest
): Promise<ApiResponse<TaskResponse>> => {
    const response = await axiosInstance.post<ApiResponse<TaskResponse>>(
        `/api/workspaces/${workspaceId}/projects/${projectId}/tasks`,
        request
    );

    return response.data;
};

export const updateTask = async (
    workspaceId: number,
    projectId: number,
    taskId: number,
    request: TaskUpdateRequest
): Promise<ApiResponse<TaskResponse>> => {
    const response = await axiosInstance.patch<ApiResponse<TaskResponse>>(
        `/api/workspaces/${workspaceId}/projects/${projectId}/tasks/${taskId}`,
        request
    );

    return response.data;
};

export const updateTaskStatus = async (
    workspaceId: number,
    projectId: number,
    taskId: number,
    request: TaskStatusUpdateRequest
): Promise<ApiResponse<TaskResponse>> => {
    const response = await axiosInstance.patch<ApiResponse<TaskResponse>>(
        `/api/workspaces/${workspaceId}/projects/${projectId}/tasks/${taskId}/status`,
        request
    );

    return response.data;
};

export const deleteTask = async (
    workspaceId: number,
    projectId: number,
    taskId: number
): Promise<ApiResponse<null>> => {
    const response = await axiosInstance.delete<ApiResponse<null>>(
        `/api/workspaces/${workspaceId}/projects/${projectId}/tasks/${taskId}`
    );

    return response.data;
};