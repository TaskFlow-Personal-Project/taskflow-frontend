export interface ApiResponse<T> {
    code: string;
    message: string;
    data: T;
}

export interface ErrorResponse {
    code: string;
    message: string;
}