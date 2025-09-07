import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateTodoDto } from './dto/createtodo.dto';
import { TodoResponseDto } from './dto/todo.responsedto';
import { UpdateTodoDto } from './dto/updatetodo.dto';



@Injectable()
export class TodosService {
  getAllTodos(): CreateTodoDto[] {
    throw new Error('Method not implemented.');
  }

  constructor(private prisma: PrismaService) {}

  // this is method to create todo
  async create(createTodo: CreateTodoDto): Promise<TodoResponseDto> {
    try {
      let response = await this.prisma.todo.create({
        data: {
          todo: createTodo.todo,
          description: createTodo.description,
          timeLimit: createTodo.timeLimit
            ? new Date(createTodo.timeLimit)
            : null,
        },
      });
      return {
        response: response,
        status: 'success',
      };
    } catch (error) {
      return {
        response: `Failed to create todo : ${error.message}`,
        status: 'failed',
      };
    }
  }

  // this method will return the response string of all todos
  async findMany(): Promise<TodoResponseDto> {
    try {
      let response = await this.prisma.todo.findMany();
      return {
        response: response,
        status: 'success',
      };
    } catch (error) {
      return {
        response: error.message,
        status: 'failed',
      };
    }
  }

  async findOne(id: number): Promise<TodoResponseDto> {
    try {
      let response = await this.prisma.todo.findUniqueOrThrow({
        where: { id },
      });
      return {
        response: response,
        status: 'success',
      };
    } catch (error) {
      return {
        response: error.message,
        status: 'failed',
      };
    }
  }

  async updateOne(
    id: number,
    updatedTodo: UpdateTodoDto,
  ): Promise<TodoResponseDto> {
    try {
      let response = await this.prisma.todo.update({
        where: { id },
        data: {
          todo: updatedTodo.todo,
          description: updatedTodo.description,
          timeLimit: updatedTodo.timeLimit
            ? new Date(updatedTodo.timeLimit)
            : null,
        },
      });
      return {
        response: response,
        status: 'success',
      };
    } catch (error) {
      return {
        response: error.message,
        status: 'failed',
      };
    }
  }

  async delete(id: number): Promise<TodoResponseDto> {
    try {
      await this.prisma.todo.delete({ where: { id } });
      return {
        response: 'todo delted successfully ',
        status: 'success',
      };
    } catch (error) {
      return {
        response: `failed to delete todo ${error.message} `,
        status: 'failed',
      };
    }
  }
}
