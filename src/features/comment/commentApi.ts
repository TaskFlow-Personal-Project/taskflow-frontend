import { axiosInstance } from "../../api/axiosInstance";
import type { ApiResponse } from "../../types/api";
import type {
    CommentCreateRequest,
    CommentResponse,
    CommentUpdateRequest,
} from "./commentTypes";

export const getComments = async (
    workspaceId: number,
    projectId: number,
    taskId: number
): Promise<ApiResponse<CommentResponse[]>> => {
    const response = await axiosInstance.get<ApiResponse<CommentResponse[]>>(
        `/api/workspaces/${workspaceId}/projects/${projectId}/tasks/${taskId}/comments`
    );

    return response.data;
};

export const createComment = async (
    workspaceId: number,
    projectId: number,
    taskId: number,
    request: CommentCreateRequest
): Promise<ApiResponse<CommentResponse>> => {
    const response = await axiosInstance.post<ApiResponse<CommentResponse>>(
        `/api/workspaces/${workspaceId}/projects/${projectId}/tasks/${taskId}/comments`,
        request
    );

    return response.data;
};

export const updateComment = async (
    workspaceId: number,
    projectId: number,
    taskId: number,
    commentId: number,
    request: CommentUpdateRequest
): Promise<ApiResponse<CommentResponse>> => {
    const response = await axiosInstance.patch<ApiResponse<CommentResponse>>(
        `/api/workspaces/${workspaceId}/projects/${projectId}/tasks/${taskId}/comments/${commentId}`,
        request
    );

    return response.data;
};

export const deleteComment = async (
    workspaceId: number,
    projectId: number,
    taskId: number,
    commentId: number
): Promise<ApiResponse<null>> => {
    const response = await axiosInstance.delete<ApiResponse<null>>(
        `/api/workspaces/${workspaceId}/projects/${projectId}/tasks/${taskId}/comments/${commentId}`
    );

    return response.data;
};