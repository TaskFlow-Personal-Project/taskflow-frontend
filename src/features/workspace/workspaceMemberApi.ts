import { axiosInstance } from "../../api/axiosInstance";
import type { ApiResponse } from "../../types/api";
import type { WorkspaceMemberResponse } from "./workspaceMemberTypes";

export const getWorkspaceMembers = async (
    workspaceId: number
): Promise<ApiResponse<WorkspaceMemberResponse[]>> => {
    const response = await axiosInstance.get<
        ApiResponse<WorkspaceMemberResponse[]>
    >(`/api/workspaces/${workspaceId}/members`);

    return response.data;
};