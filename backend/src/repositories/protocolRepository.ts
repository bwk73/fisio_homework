import { Protocol } from "../entities/Protocol";

interface ProtocolRow {
    id: number;
    title: string;
    start_date: string;
    end_date: string | null;
    patient_id: number;
    physio_id: number;
    sessions_per_week: number;
    created_at: string;
    archived_at: string;
    updated_at: string;
}

function protocolFromRow(row: ProtocolRow): Protocol {
    return new Protocol(
        row.id,
        row.title,
        row.start_date,
        row.end_date,
        row.patient_id,
        row.physio_id,
        row.sessions_per_week,
        row.created_at,
        row.archived_at,
        row.updated_at
    );
}