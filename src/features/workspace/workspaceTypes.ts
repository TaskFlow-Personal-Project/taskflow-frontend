export interface WorkspaceCreateRequest {
    name: string;
    description: string;
}

export interface WorkspaceUpdateRequest {
    name: string;
    description: string;
}

export interface WorkspaceResponse {
    workspaceId?: number;
    id?: number;
    name: string;
    description: string;
    createdAt?: string;
    updatedAt?: string;
}