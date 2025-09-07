import { Post, Body, Controller, Get, Param, ParseIntPipe, Put, Delete } from '@nestjs/common';
import { TodosService } from './todos.service';
import { CreateTodoDto } from './dto/createtodo.dto';
import { UpdateTodoDto } from './dto/updatewodo.dto';

@Controller('todos')
export class TodosController {
  constructor(private readonly todosService: TodosService) {}



  @Post('/addtodo')
  addTodo(@Body() todo: CreateTodoDto) { 
    return this.todosService.create(todo);
  }

  @Get('/getalltodos')
  async getAllTodos() {
    return this.todosService.findMany();
  }



  @Get("/gettodo/:id")
  getTodoById(@Param("id" , ParseIntPipe) id : number ){
    return this.todosService.findOne(id);
  }


  @Put("updatetodo/:id")
  updateTodoById(@Param("id" , ParseIntPipe) id : number , @Body() updatedtodo : UpdateTodoDto){
    return this.todosService.updateOne(id , updatedtodo);
  }

  @Delete("delete/:id")
  deleteById(@Param("id" , ParseIntPipe) id : number ){
    return this.todosService.delete(id);
  }

}
