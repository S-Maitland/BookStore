import { Scope, Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ListBooksQueryHandler } from 'src/application/books/queries/list/list-books';

@ApiTags('Books')
@Controller({
  path: 'api/books',
  scope: Scope.REQUEST,
})
export class BooksController {
  constructor(private listBooksQueryHandler: ListBooksQueryHandler) {}

  @Get()
  @ApiOperation({ summary: 'Get all books' })
  @ApiResponse({ status: 200, description: 'List of books' })
  getBooks(): string[] {
    return this.listBooksQueryHandler.handle();
  }
}
