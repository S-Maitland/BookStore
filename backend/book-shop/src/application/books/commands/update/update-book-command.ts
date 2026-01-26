import { Injectable, Scope } from "@nestjs/common";
import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber, IsString } from "class-validator";
import { AppResponse } from "src/application/common/requests/app-response";
import { RequestHandler } from "src/application/common/requests/request-handler";
import { BookEntity } from "src/core/entities/book-entity";
import { DataSource } from "typeorm";

export class UpdateBookCommand {
  @ApiProperty({ description: 'The ID of the book to update', required: true })
  @IsNumber()
  @IsNotEmpty()
  id: number;

  @ApiProperty({ description: 'The title of the book', required: true })
  @IsString()
  title: string;

  @ApiProperty({ description: 'The author of the book', required: true })
  @IsString()
  author: string;

  @ApiProperty({ description: 'The price of the book', required: true })
  @IsNumber()
  price: number;

  @ApiProperty({ description: 'The description of the book', required: true })
  @IsString()
  description: string;
}

@Injectable({
  scope: Scope.REQUEST
})
export class UpdateBookCommandHandler implements RequestHandler<UpdateBookCommand> {
  constructor(private readonly dataSource: DataSource) { }

  async handle(request: UpdateBookCommand): Promise<AppResponse> {
    const book = await this.dataSource
      .getRepository(BookEntity)
      .createQueryBuilder()
      .where('id = :id', { id: request.id })
      .getOne();

    if (!book) {
      return {
        status: 404,
        message: 'Book not found',
      }
    }

    await this.dataSource
      .getRepository(BookEntity)
      .createQueryBuilder()
      .update()
      .set({
        title: request.title,
        author: request.author,
        price: request.price,
        description: request.description
      })
      .where('id = :id', { id: request.id })
      .execute();

    return {
      status: 200,
      message: `${book.title} was updated successfully`,
    }
  }
}