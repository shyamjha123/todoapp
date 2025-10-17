import { Module } from '@nestjs/common';
import { todomodule } from './todo/module/todo.module';
import { PrismaModule } from './prisma/prisma.module';
import { authmodule } from './auth/module/auth.mdoule';


@Module({
  imports: [todomodule, PrismaModule, authmodule],
  controllers: [],
  providers: [],
})
export class AppModule {}
