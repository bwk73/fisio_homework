import { User } from "../entities/User";

interface UserRow {
    id: number;
    name: string;
    email: string;
    password_hash: string;
    role: "PATIENT" | "PHYSIO";
    crefito: string | null;
    physio_id: number | null;
    created_at: string;
    updated_at: string;
}

function userFromRow(row: UserRow): User {
    return new User(
        row.id,
        row.name,
        row.email,
        row.password_hash,
        row.role,
        row.crefito,
        row.physio_id,
        row.created_at,
        row.updated_at
    );
}