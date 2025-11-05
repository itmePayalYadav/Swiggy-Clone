export type Role =
    | "customer"
    | "owner"
    | "delivery"
    | "manager"
    | "chef"
    | "admin"
    | "superadmin";

export interface User {
    id: string;
    name: string;
    email: string;
    phone: string;
    avatar: string | null;
    role: Role; 
    is_verified: boolean;
    date_joined: string;
    last_login: string | null;
}