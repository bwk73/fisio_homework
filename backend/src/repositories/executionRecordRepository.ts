import { ExecutionRecord } from "../entities/ExecutionRecord";

interface ExecutionRecordRow {
    id: number;
    protocol_exercise_id: number;
    performed_on: string;
    completed: number;
    pain: number | null;
    created_at: string;
    updated_at: string;
}

function executionRecordFromRow(row: ExecutionRecordRow): ExecutionRecord {
    return new ExecutionRecord(
        row.id,
        row.protocol_exercise_id,
        row.performed_on,
        row.completed === 1,    // converte 0/1 em false/true
        row.pain,
        row.created_at,
        row.updated_at
    );
}