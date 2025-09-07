import { IsDateString, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";

export class GetTodoDto{
    @IsNotEmpty()
    @IsNumber()
    id:number ;

    @IsNotEmpty()
    @IsString()
    todo: string;

    @IsNotEmpty()
    @IsString()
    description : string | null;

    @IsNotEmpty()
    @IsDateString()
    timeLimit : Date | null; 

    @IsOptional()
    @IsDateString()
    updatedAt: Date;


    @IsOptional()
    @IsDateString()
    createdAt: Date;
}