import {} from '@nestjs/common';
import { IsNotEmpty } from 'class-validator';

// todo dto 
export class todoDto{
  @IsNotEmpty() 
  todo:string
}

// todo-cart

export class todoCart{
  @IsNotEmpty()
  cart:string
}