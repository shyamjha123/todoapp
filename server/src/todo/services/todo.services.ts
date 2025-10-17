import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { todoCart, todoDto } from '../dto/todo.dto';

@Injectable()
export class todoServices {
  constructor(private readonly prisma: PrismaService) { }
  // add todos 
  async addTodo(userId: number, todoDto: todoDto) {
    return this.prisma.todoItem.create({
      data: {
        data: todoDto.todo,
        userId: userId
      }
    });
  };
  // get todo 
  async getTodo(userId: number) {
    return this.prisma.todoItem.findMany({
      where: { userId: userId },
      orderBy: { createdAt: 'desc' },
    })
  };
  // delete todo 
  async deleteTodo(userId: number, id: number) {
    console.log(userId, id, "ids of users")
    // Find the todo to make sure it belongs to the user
    const todo = await this.prisma.todoItem.findMany({
      where: { userId: userId },
    });

    if (!todo) {
      throw new Error(`Todo with id ${id} not found`);
    }

    // Delete the todo
    return await this.prisma.todoItem.delete({
      where: { id: id },
    });
  };


  // updated todo 

  async updateTodo(userId: number, id: number, todoDto: todoDto) {
    // First, find the todo to ensure it belongs to the user
    const todo = await this.prisma.todoItem.findMany({
      where: { userId: userId },
    });

    if (!todo) {
      throw new Error(`Todo with id ${id} not found`);
    }

    // Update the todo
    return await this.prisma.todoItem.update({
      where: { id: id },
      data: {
        data: todoDto.todo, // update the data field
      },
    });
  }

  // get all register users 

  async getallUsers() {
    try {
      return this.prisma.user.findMany();
    } catch (error) {
      console.log(error)
    }
  };

  // added to cart
  async addtoCart(userId: number, addToCart: todoCart) {

    return this.prisma.cartItem.create({
      data: {
        cart: addToCart.cart,
        userId: userId
      }
    })

  };

  //get to cart 
  async getToCart(userId: number) {
    return this.prisma.cartItem.findMany({
      where: { userId: userId },
      orderBy: { createdAt: 'desc' },
    })
  }

  // get user-profile

  async getUserprofile(userId: number) {
    return this.prisma.user.findMany({
      where: { id: userId },
      orderBy: { createdAt: 'desc' },
    })
  }

};

