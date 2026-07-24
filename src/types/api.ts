export interface ApiResponse<T> {
    code: string;
    message: string;
    data: T;
}

export interface ErrorResponse {
    code: string;
    message: string;
}

export interface PageResponse<T> {
    content: T[];
    page: number;
    size: number;
    totalElements: number;
    totalPages: number;
    first: boolean;
    last: boolean;
}