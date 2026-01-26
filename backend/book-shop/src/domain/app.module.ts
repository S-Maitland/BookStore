import { Module } from '@nestjs/common';
import { BooksController } from './controllers/books.controller';
import { ListBooksQueryHandler } from 'src/application/books/queries/list/list-books-query';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from 'src/core/entities/user-entity';
import { BookEntity } from 'src/core/entities/book-entity';
import { CreateBookCommandHandler } from 'src/application/books/commands/create/create-book-command';
import { GetBookByIdQueryHandler } from 'src/application/books/queries/get-by-id/get-book-by-id-query';
import { SoftDeleteBookCommandHandler } from 'src/application/books/commands/soft-delete/soft-delete-book-command';
import { RecoverBookCommandHandler } from 'src/application/books/commands/recover/recover-book-command';
import { HardDeleteBookCommandHandler } from 'src/application/books/commands/hard-delete/hard-delete-book-command';
import { UpdateBookCommandHandler } from 'src/application/books/commands/update/update-book-command';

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
    TypeOrmModule.forFeature([
      BookEntity,
      UserEntity
    ]),
  ],
  controllers: [BooksController],
  providers: [
    ListBooksQueryHandler,
    GetBookByIdQueryHandler,
    CreateBookCommandHandler,
    SoftDeleteBookCommandHandler,
    RecoverBookCommandHandler,
    HardDeleteBookCommandHandler,
    UpdateBookCommandHandler
  ],
})
export class AppModule { }
