import { IsNotEmpty, IsString } from "class-validator";
import { CreateTodoDto } from "./createtodo.dto";
import { GetTodoDto } from "./gettodo.dto";
import { UpdateTodoDto } from "./updatetodo.dto";

export class TodoResponseDto{

    @IsNotEmpty()
    @IsString()
    response : string | Array<CreateTodoDto> | Array<GetTodoDto> | Array<UpdateTodoDto> | UpdateTodoDto | CreateTodoDto| GetTodoDto ; 

    @IsNotEmpty()
    @IsString()
    status : string;
}

