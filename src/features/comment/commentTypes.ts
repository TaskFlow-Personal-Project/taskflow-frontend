export interface CommentCreateRequest {
    content: string;
}

export interface CommentUpdateRequest {
    content: string;
}

export interface CommentResponse {
    commentId: number;
    taskId: number;
    writerId: number;
    writerName: string;
    content: string;
    createdAt: string;
    updatedAt: string;
}