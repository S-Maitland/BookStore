import { Module } from '@nestjs/common';
import { BooksController } from './controllers/books.controller';
import { ListBooksQueryHandler } from 'src/application/books/queries/list/list-books-query';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from 'src/core/entities/user-entity';
import { BookEntity } from 'src/core/entities/book-entity';
import { CreateBookCommandHandler } from 'src/application/books/commands/create/create-book-command';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'root',
      password: 'root',
      database: 'book_store',
      synchronize: true,
      autoLoadEntities: true,
    }),
    TypeOrmModule.forFeature([BookEntity, UserEntity]),
  ],
  controllers: [BooksController],
  providers: [ListBooksQueryHandler, CreateBookCommandHandler],
})
export class AppModule {}
