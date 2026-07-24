export type ProjectStatus = "ACTIVE" | "ARCHIVED";

export interface ProjectCreateRequest {
    name: string;
    description: string;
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