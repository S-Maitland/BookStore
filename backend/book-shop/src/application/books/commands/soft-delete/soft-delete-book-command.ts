import { Injectable, Scope } from "@nestjs/common";
import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber } from "class-validator";
import { AppResponse } from "src/application/common/requests/app-response";
import { RequestHandler } from "src/application/common/requests/request-handler";
import { BookEntity } from "src/core/entities/book-entity";
import { DataSource } from "typeorm";

export class SoftDeleteBookCommand {
  @ApiProperty({ description: 'The ID of the book to soft delete' })
  @IsNumber()
  @IsNotEmpty()
  id: number;
}

@Injectable({
  scope: Scope.REQUEST,
})
export class SoftDeleteBookCommandHandler implements RequestHandler<SoftDeleteBookCommand> {
  constructor(private readonly dataSource: DataSource) { }

  async handle(request: SoftDeleteBookCommand): Promise<AppResponse> {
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

    if (book.isSoftDeleted) {
      return {
        status: 400,
        message: `${book.title} is already soft deleted`,
      }
    }

    await this.dataSource
      .getRepository(BookEntity)
      .createQueryBuilder()
      .update()
      .set({ isSoftDeleted: true })
      .where('id = :id', { id: request.id })
      .execute();

    return {
      status: 200,
      message: 'Book soft deleted successfully',
    }
  }
}