import { Injectable, Scope } from '@nestjs/common';
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber } from 'class-validator';
import { AppResponseContent } from 'src/application/common/requests/app-response';
import { ContentRequestHandler } from 'src/application/common/requests/request-handler';
import { BookEntity } from 'src/core/entities/book-entity';
import { DataSource } from 'typeorm';

export class GetBookByIdQuery {
  @ApiProperty({ description: 'The ID of the book' })
  @IsNumber()
  @IsNotEmpty()
  id: number;
}

@Injectable({
  scope: Scope.REQUEST,
})
export class GetBookByIdQueryHandler implements ContentRequestHandler<
  GetBookByIdQuery,
  BookEntity
> {
  constructor(private readonly dataSource: DataSource) { }

  async handle(
    request: GetBookByIdQuery,
  ): Promise<AppResponseContent<BookEntity>> {
    const book = await this.dataSource
      .getRepository(BookEntity)
      .createQueryBuilder()
      .where('id = :id', { id: request.id })
      .getOne();

    console.log("request", request);

    if (!book) {
      return {
        status: 404,
        message: 'Book not found',
      };
    }

    return {
      status: 200,
      content: book,
    };
  }
}
