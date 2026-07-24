import { axiosInstance } from "../../api/axiosInstance";
import type { ApiResponse } from "../../types/api";
import type {
    ProjectCreateRequest,
    ProjectResponse,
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