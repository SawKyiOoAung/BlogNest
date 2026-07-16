export interface Role {
    id: number;
    name: string;
}

export interface User {
    id: number;
    name: string;
    email: string;
    password: string;
    profile_image: string | File | null;
    role: Role;
    is_premium: boolean;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
}

export interface UserData {
    id: number;
    name: string;
    email: string;
    password: string;
    profile_image: string | File | null;
    role: Role;
    is_premium: boolean;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
}