import { axiosInstance } from "../../api/axiosInstance";
import type { ApiResponse } from "../../types/api";
import type {
    ProjectCreateRequest,
    ProjectResponse,
    ProjectStatusUpdateRequest,
    ProjectUpdateRequest,
} from "./projectTypes";

export const getProjects = async (
    workspaceId: number
): Promise<ApiResponse<ProjectResponse[]>> => {
    const response = await axiosInstance.get<ApiResponse<ProjectResponse[]>>(
        `/api/workspaces/${workspaceId}/projects`
    );

    return response.data;
};

export const createProject = async (
    workspaceId: number,
    request: ProjectCreateRequest
): Promise<ApiResponse<ProjectResponse>> => {
    const response = await axiosInstance.post<ApiResponse<ProjectResponse>>(
        `/api/workspaces/${workspaceId}/projects`,
        request
    );

    return response.data;
};

export const updateProject = async (
    workspaceId: number,
    projectId: number,
    request: ProjectUpdateRequest
): Promise<ApiResponse<ProjectResponse>> => {
    const response = await axiosInstance.patch<ApiResponse<ProjectResponse>>(
        `/api/workspaces/${workspaceId}/projects/${projectId}`,
        request
    );

    return response.data;
};

export const updateProjectStatus = async (
    workspaceId: number,
    projectId: number,
    request: ProjectStatusUpdateRequest
): Promise<ApiResponse<ProjectResponse>> => {
    const response = await axiosInstance.patch<ApiResponse<ProjectResponse>>(
        `/api/workspaces/${workspaceId}/projects/${projectId}/status`,
        request
    );

    return response.data;
};

export const deleteProject = async (
    workspaceId: number,
    projectId: number
): Promise<ApiResponse<null>> => {
    const response = await axiosInstance.delete<ApiResponse<null>>(
        `/api/workspaces/${workspaceId}/projects/${projectId}`
    );

    return response.data;
};