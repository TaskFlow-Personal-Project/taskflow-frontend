export type ProjectStatus = "ACTIVE" | "ARCHIVED";

export interface ProjectCreateRequest {
    name: string;
    description: string;
}

export interface ProjectUpdateRequest {
    name: string;
    description: string;
}

export interface ProjectStatusUpdateRequest {
    status: ProjectStatus;
}

export interface ProjectResponse {
    projectId?: number;
    id?: number;
    workspaceId?: number;
    creatorId?: number;
    name: string;
    description: string;
    status: ProjectStatus;
    createdAt?: string;
    updatedAt?: string;
}