import { Scope, Controller, Get, Body, Res, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ListBooksQueryHandler } from '../../application/books/queries/list/list-books-query';
import { BookEntity } from 'src/core/entities/book-entity';
import type { Response } from 'express';
import { AppResponse, AppResponseContent } from 'src/application/common/requests/app-response';
import ToExpressResponse from '../extensions/app-response-extension';
import { CreateBookCommand, CreateBookCommandHandler } from 'src/application/books/commands/create/create-book-command';

@ApiTags('Books')
@Controller({
  path: 'api/books',
  scope: Scope.REQUEST,
})
export class BooksController {
  constructor(
    private listBooksQueryHandler: ListBooksQueryHandler,
    private createBookCommandHandler: CreateBookCommandHandler
  ) { }

  @Get()
  @ApiOperation({ summary: 'Get all books' })
  @ApiResponse({ status: 200, description: 'List of books' })
  async getBooks(@Res() response: Response): Promise<Response> {
    const appResponse: AppResponseContent<BookEntity[]> = await this.listBooksQueryHandler.handle({});
    return ToExpressResponse(appResponse, response);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new book' })
  @ApiResponse({ status: 201, description: 'Book created successfully' })
  async createBook(@Body() createBookCommand: CreateBookCommand, @Res() response: Response): Promise<Response> {
    const appResponse: AppResponse = await this.createBookCommandHandler.handle(createBookCommand);
    return ToExpressResponse(appResponse, response);
  }
}
