import { Module } from '@nestjs/common';
import { BooksController } from './controllers/books.controller';
import { ListBooksQueryHandler } from 'src/application/books/queries/list/list-books-query';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from 'src/core/entities/user-entity';
import { BookEntity } from 'src/core/entities/book-entity';
import { CreateBookCommandHandler } from 'src/application/books/commands/create/create-book-command';
import { GetBookByIdQueryHandler } from 'src/application/books/queries/get-by-id/get-book-by-id-query';
import { SoftDeleteBookCommandHandler } from 'src/application/books/commands/soft-delete/soft-delete-book-command';
import { RecoverDeletedBookCommandHandler } from 'src/application/books/commands/recover/recover-deleted-book-command';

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
    RecoverDeletedBookCommandHandler],
})
export class AppModule { }
