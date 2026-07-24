import { axiosInstance } from "../../api/axiosInstance";
import type { ApiResponse } from "../../types/api";
import type {
    WorkspaceCreateRequest,
    WorkspaceResponse,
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