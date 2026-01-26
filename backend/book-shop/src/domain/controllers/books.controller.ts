import { Scope, Controller, Get, Body, Res, Post, Param, Delete, Put } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ListBooksQueryHandler } from '../../application/books/queries/list/list-books-query';
import { BookEntity } from 'src/core/entities/book-entity';
import type { Response } from 'express';
import { AppResponse, AppResponseContent } from 'src/application/common/requests/app-response';
import ToExpressResponse from '../extensions/app-response-extension';
import { CreateBookCommand, CreateBookCommandHandler } from 'src/application/books/commands/create/create-book-command';
import { GetBookByIdQueryHandler } from 'src/application/books/queries/get-by-id/get-book-by-id-query';
import { SoftDeleteBookCommandHandler } from 'src/application/books/commands/soft-delete/soft-delete-book-command';
import { RecoverBookCommandHandler } from 'src/application/books/commands/recover/recover-book-command';
import { HardDeleteBookCommandHandler } from 'src/application/books/commands/hard-delete/hard-delete-book-command';
import { UpdateBookCommand, UpdateBookCommandHandler } from 'src/application/books/commands/update/update-book-command';

@ApiTags('Books')
@Controller({
  path: 'api/books',
  scope: Scope.REQUEST,
})
export class BooksController {
  constructor(
    private listBooksQueryHandler: ListBooksQueryHandler,
    private createBookCommandHandler: CreateBookCommandHandler,
    private getBookByIdQueryHandler: GetBookByIdQueryHandler,
    private softDeleteBookCommandHandler: SoftDeleteBookCommandHandler,
    private recoverBookCommandHandler: RecoverBookCommandHandler,
    private hardDeleteBookCommandHandler: HardDeleteBookCommandHandler,
    private updateBookCommandHandler: UpdateBookCommandHandler
  ) { }

  @Get()
  @ApiOperation({ summary: 'Get all books' })
  @ApiResponse({ status: 200, description: 'List of books' })
  async getBooks(@Res() response: Response): Promise<Response> {
    const appResponse: AppResponseContent<BookEntity[]> = await this.listBooksQueryHandler.handle({});
    return ToExpressResponse(appResponse, response);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a book by ID' })
  @ApiResponse({ status: 200, description: 'Book found' })
  async getBookById(@Param('id') id: number, @Res() response: Response): Promise<Response> {
    const appResponse: AppResponseContent<BookEntity> = await this.getBookByIdQueryHandler.handle({ id });
    return ToExpressResponse(appResponse, response);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new book' })
  @ApiResponse({ status: 201, description: 'Book created successfully' })
  async createBook(@Body() createBookCommand: CreateBookCommand, @Res() response: Response): Promise<Response> {
    const appResponse: AppResponse = await this.createBookCommandHandler.handle(createBookCommand);
    return ToExpressResponse(appResponse, response);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Soft delete a book by ID' })
  @ApiResponse({ status: 200, description: 'Book soft deleted successfully' })
  async softDeleteBook(@Param('id') id: number, @Res() response: Response): Promise<Response> {
    const appResponse: AppResponse = await this.softDeleteBookCommandHandler.handle({ id });
    return ToExpressResponse(appResponse, response);
  }

  @Post(':id/recover')
  @ApiOperation({ summary: 'Recover a soft deleted book by ID' })
  @ApiResponse({ status: 200, description: 'Book recovered successfully' })
  async recoverBook(@Param('id') id: number, @Res() response: Response): Promise<Response> {
    const appResponse: AppResponse = await this.recoverBookCommandHandler.handle({ id });
    return ToExpressResponse(appResponse, response);
  }

  @Delete(':id/hard')
  @ApiOperation({ summary: 'Hard delete a book by ID' })
  @ApiResponse({ status: 200, description: 'Book hard deleted successfully' })
  async hardDeleteBook(@Param('id') id: number, @Res() response: Response): Promise<Response> {
    const appResponse: AppResponse = await this.hardDeleteBookCommandHandler.handle({ id });
    return ToExpressResponse(appResponse, response);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a book by ID' })
  @ApiResponse({ status: 200, description: 'Book updated successfully' })
  async updateBook(@Param('id') id: number, @Body() updateBookCommand: UpdateBookCommand, @Res() response: Response): Promise<Response> {
    updateBookCommand.id = id;
    const appResponse: AppResponse = await this.updateBookCommandHandler.handle(updateBookCommand);
    return ToExpressResponse(appResponse, response);
  }
}
