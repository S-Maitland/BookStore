import { Module } from '@nestjs/common';
import { BooksController } from './controllers/books.controller';
import { ListBooksQueryHandler } from 'src/application/books/queries/list/listBooks';

@Module({
  imports: [],
  controllers: [BooksController],
  providers: [ListBooksQueryHandler],
})
export class AppModule {}
