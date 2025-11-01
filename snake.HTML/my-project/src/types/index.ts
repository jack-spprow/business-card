export interface User {
    id: number;
    name: string;
    email: string;
}

export interface ResponseData<T> {
    success: boolean;
    data: T;
    message?: string;
}