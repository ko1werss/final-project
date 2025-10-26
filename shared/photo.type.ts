export type Photo = {
    id: string;
    created_at: string;
    updated_at: string;
    description: string | null;
    alt_description: string | null;
    urls: {
        raw: string;
        full: string;
        regular: string;
        small: string;
        thumb: string;
        small_s3: string;
    };
    user: {
        id: string;
        name: string;
    };
}
