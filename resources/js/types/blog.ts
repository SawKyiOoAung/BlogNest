export interface User {
    id: number;
    name: string;
    profile_image : string;
}

export interface Category {
    id: number;
    name: string;
    slug : string;
}

export interface Blog {
    id: number;
    title: string;
    slug: string;
    excerpt: string;
    image: string | File | null;
    content: string;
    status : string;
    is_premium : number;
    created_at : string,
    updated_at : string,
    user: User;
    category: Category;

    category_id : number,
}
