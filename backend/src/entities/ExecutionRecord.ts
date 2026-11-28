export { ExecutionRecord }

class ExecutionRecord {
    public id: number;
    public protocolExerciseId: number;
    public performedOn: string;
    public completed: boolean;
    public pain: number | null;
    public createdAt: string;
    public updatedAt: string;

    constructor(id:number, protocolExerciseId:number, performedOn:string, completed:boolean, 
                pain:number|null, createdAt:string, updatedAt:string) {
        if (pain !== null && (pain < 0 || pain > 10)) {
            throw new Error("A dor deve estar entre 0 e 10.");
        }

        this.id = id;
        this.protocolExerciseId = protocolExerciseId;
        this.performedOn = performedOn;
        this.completed = completed;
        this.pain = pain;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
}