import { axiosInstance } from "../../api/axiosInstance";
import type { ApiResponse } from "../../types/api";
import type {
    WorkspaceCreateRequest,
    WorkspaceResponse,
    WorkspaceUpdateRequest,
} from "./workspaceTypes";

export const getWorkspaces = async (): Promise<
    ApiResponse<WorkspaceResponse[]>
> => {
    const response = await axiosInstance.get<ApiResponse<WorkspaceResponse[]>>(
        "/api/workspaces"
    );

    return response.data;
};

export const createWorkspace = async (
    request: WorkspaceCreateRequest
): Promise<ApiResponse<WorkspaceResponse>> => {
    const response = await axiosInstance.post<ApiResponse<WorkspaceResponse>>(
        "/api/workspaces",
        request
    );

    return response.data;
};

export const updateWorkspace = async (
    workspaceId: number,
    request: WorkspaceUpdateRequest
): Promise<ApiResponse<WorkspaceResponse>> => {
    const response = await axiosInstance.patch<ApiResponse<WorkspaceResponse>>(
        `/api/workspaces/${workspaceId}`,
        request
    );

    return response.data;
};

export const deleteWorkspace = async (
    workspaceId: number
): Promise<ApiResponse<null>> => {
    const response = await axiosInstance.delete<ApiResponse<null>>(
        `/api/workspaces/${workspaceId}`
    );

    return response.data;
};