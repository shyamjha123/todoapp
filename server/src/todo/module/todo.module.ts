
import { Module } from '@nestjs/common';
import { todoController } from '../controller/todo.controller';
import { todoServices } from '../services/todo.services';

@Module({
    imports:[],
    controllers:[todoController],
    providers:[todoServices],
    exports:[]
})

export class todomodule{}