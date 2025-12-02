export type Answer={
    id:number,
    content:string,
    is_correct:number,
    matchKey:string|null,
    orderIndex:number|null,
    createdAt: string;
    updatedAt: string;
}