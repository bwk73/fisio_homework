import { ProtocolExercise } from "../entities/ProtocolExercise";

interface ProtocolExerciseRow {
    id: number;
    protocol_id: number;
    exercise_id: number;
    series: number;
    reps: number | null;
    position: number;
    instructions: string;
    created_at: string;
    updated_at: string;
}

function protocolExerciseFromRow(row: ProtocolExerciseRow): ProtocolExercise {
    return new ProtocolExercise(
        row.id,
        row.protocol_id,
        row.exercise_id,
        row.series,    // converte 0/1 em false/true
        row.reps,
        row.position,
        row.instructions,
        row.created_at,
        row.updated_at
    );
}