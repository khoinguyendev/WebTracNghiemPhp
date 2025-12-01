export type Answer={
    id:number,
    content:string,
    isCorrect:boolean,
    matchKey:string|null,
    orderIndex:number|null,
    createdAt: string;
    updatedAt: string;
}