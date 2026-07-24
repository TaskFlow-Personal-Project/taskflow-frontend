export type WorkspaceRole = "OWNER" | "MEMBER";

export interface WorkspaceMemberResponse {
    userId: number;
    name: string;
    email: string;
    role: WorkspaceRole;
}