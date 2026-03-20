import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost', // або '127.0.0.1'
      port: 5432,
      username: 'postgres',
      password: 'pass', // той самий пароль, що задавав при запуску
      database: 'todo_app',
      autoLoadEntities: true,
      synchronize: true,
    }),
  ],
})
export class AppModule {}
