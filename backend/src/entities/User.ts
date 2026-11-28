export { User };

class User {
    private id: number;
    public name: string;
    public email: string;
    private passwordHash: string;
    public role: "PATIENT" | "PHYSIO";
    public crefito: string | null;
    public physioId: number | null;
    public createdAt: string;
    public updatedAt: string;

    constructor(id:number, name:string, email: string, passwordHash:string, 
                role:"PATIENT" | "PHYSIO", crefito:string|null, physioId:number|null, 
                createdAt:string, updatedAt:string){
        this.id = id;
        this.name = name;
        this.email= email;
        this.passwordHash = passwordHash
        this.role = role;
        this.crefito = crefito;
        this.physioId = physioId;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    toJSON() {
        return {
            id: this.id,
            name: this.name,
            email: this.email,
            role: this.role,
            crefito: this.crefito,
            physioId: this.physioId,
            createdAt: this.createdAt,
            updatedAt: this.updatedAt
        };
    }
}