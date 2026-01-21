import { Scope, Controller, Get } from '@nestjs/common';
import { ListBooksQueryHandler } from 'src/application/books/queries/list/listBooks';

@Controller({
  path: 'api/books',
  scope: Scope.REQUEST,
})
export class BooksController {
  constructor(private listBooksQueryHandler: ListBooksQueryHandler) {}

  @Get()
  getBooks(): string[] {
    return this.listBooksQueryHandler.handle();
  }
}
