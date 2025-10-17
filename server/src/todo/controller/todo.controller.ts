
import { Body, Controller, Post, ValidationPipe, Request, UseGuards, Get, Delete, Param, ParseIntPipe, Put } from '@nestjs/common';
import { todoCart, todoDto } from '../dto/todo.dto';
import { todoServices } from '../services/todo.services';
import { AuthGuard } from '@nestjs/passport';
import { RoleGuard } from 'src/auth/guard/role.guard';


@Controller('todo')
export class todoController {
  constructor(private readonly todoService: todoServices) { }
  //ADD TODO
  @Post('/add-todo')
  @UseGuards(AuthGuard("jwt"), new RoleGuard('USER'))
  addTodo(@Body(ValidationPipe) todo: todoDto, @Request() req: any) {
    console.log(req, 'req');
    const userId = req.user.id
    return this.todoService.addTodo(userId, todo)
  };
  // GET TODO
  @Get('/get-todo')
  @UseGuards(AuthGuard("jwt"), new RoleGuard('USER'))
  getTodo(@Request() req: any) {
    const userId = req.user.id;
    return this.todoService.getTodo(userId)
  };

  // DELETE TODO 
  @Delete('/:id')
  @UseGuards(AuthGuard("jwt"), new RoleGuard('USER'))
  deleteTodo(@Request() req: any, @Param('id', ParseIntPipe) id: number) {
    console.log( typeof id, "dkfdkfkfdf")
    const userId = req.user.id
    return this.todoService.deleteTodo(userId, id)
  };

  // UPDATED TODO
  @Put('/update-todo/:id')
  @UseGuards(AuthGuard("jwt"), new RoleGuard('USER'))
  updatedTodo(@Request() req:any, @Body(ValidationPipe) todoData:todoDto, @Param('id', ParseIntPipe) id:number  ){
     const UserId = req.user.id;
    return this.todoService.updateTodo(UserId, id, todoData)
  }

  // admin register-user

  @Get('/admin-user')
  @UseGuards(AuthGuard("jwt"), new RoleGuard('ADMIN'))
  getallusers(){
  return this.todoService.getallUsers()
    // return 'all users get'
  }

  // todo-addtocart

  @Post('/todo-cart')
  @UseGuards(AuthGuard("jwt"), new RoleGuard('USER'))
  addToCart(@Body(ValidationPipe) todocart:todoCart, @Request() req:any){
    const userId = req.user.id;
    // return 'todo added to cart'
    return this.todoService.addtoCart(userId,todocart)
  };

// getcart 
  @Get('/get-cart')
    @UseGuards(AuthGuard("jwt"), new RoleGuard('USER'))
  getCartsItem(@Request() req:any){
     const userId = req.user.id;
    return this.todoService.getToCart(userId)
    // return 'get todo cart Item'
  };

  // get user-profile

  @Get('/user-profile')
   @UseGuards(AuthGuard("jwt"))
  getUserprofile(@Request() req:any){
  const userId = req.user.id;
  return this.todoService.getUserprofile(userId)
  }
};
