import { axiosInstance } from "../../api/axiosInstance";
import type { ApiResponse } from "../../types/api";
import type { TaskFileResponse } from "./taskFileTypes";

export const getTaskFiles = async (
    workspaceId: number,
    projectId: number,
    taskId: number
): Promise<ApiResponse<TaskFileResponse[]>> => {
    const response = await axiosInstance.get<ApiResponse<TaskFileResponse[]>>(
        `/api/workspaces/${workspaceId}/projects/${projectId}/tasks/${taskId}/files`
    );

    return response.data;
};

export const uploadTaskFile = async (
    workspaceId: number,
    projectId: number,
    taskId: number,
    file: File
): Promise<ApiResponse<TaskFileResponse>> => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await axiosInstance.post<ApiResponse<TaskFileResponse>>(
        `/api/workspaces/${workspaceId}/projects/${projectId}/tasks/${taskId}/files`,
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return response.data;
};

export const uploadTaskFiles = async (
    workspaceId: number,
    projectId: number,
    taskId: number,
    files: File[]
): Promise<ApiResponse<TaskFileResponse[]>> => {
    const formData = new FormData();

    files.forEach((file) => {
        formData.append("files", file);
    });

    const response = await axiosInstance.post<ApiResponse<TaskFileResponse[]>>(
        `/api/workspaces/${workspaceId}/projects/${projectId}/tasks/${taskId}/files/multiple`,
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return response.data;
};

export const getTaskFileDownloadUrl = (
    workspaceId: number,
    projectId: number,
    taskId: number,
    fileId: number
) => {
    return `${import.meta.env.VITE_API_BASE_URL}/api/workspaces/${workspaceId}/projects/${projectId}/tasks/${taskId}/files/${fileId}/download`;
};