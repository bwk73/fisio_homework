import { Exercise } from "../entities/Exercise";

interface ExerciseRow {
    id: number;
    name: string;
    description: string;
    external_id: number;
    source: "WGER" | "MANUAL";
    created_at: string;
    updated_at: string;
}

function exerciseFromRow(row: ExerciseRow): Exercise {
    return new Exercise(
        row.id,
        row.name,
        row.description,
        row.external_id,
        row.source,
        row.created_at,
        row.updated_at
    );
}