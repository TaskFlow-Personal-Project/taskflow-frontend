export interface TaskFileResponse {
    fileId: number;
    taskId: number;
    uploaderId: number;
    uploaderName: string;
    originalFileName: string;
    contentType: string;
    fileSize: number;
    createdAt: string;
}