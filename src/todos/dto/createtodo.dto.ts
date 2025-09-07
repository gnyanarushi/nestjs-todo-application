import {IsNotEmpty, IsOptional , IsString , IsDateString, isDateString} from 'class-validator'

export class CreateTodoDto {
    @IsString()
    @IsNotEmpty()
    todo :string ; 
    @IsString()
    @IsOptional()
    description: string ; 
    @IsDateString()
    @IsOptional()
    timeLimit :string;
}