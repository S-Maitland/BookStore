import { Injectable, Scope } from "@nestjs/common";
import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber } from "class-validator";
import { AppResponse } from "src/application/common/requests/app-response";
import { RequestHandler } from "src/application/common/requests/request-handler";
import { BookEntity } from "src/core/entities/book-entity";
import { DataSource } from "typeorm";

export class HardDeleteBookCommand {
  @ApiProperty({ description: 'The ID of the book to hard delete', nullable: false, required: true })
  @IsNumber()
  @IsNotEmpty()
  id: number;
}

@Injectable({
  scope: Scope.REQUEST,
})
export class HardDeleteBookCommandHandler implements RequestHandler<HardDeleteBookCommand> {
  constructor(private readonly dataSource: DataSource) { }

  async handle(request: HardDeleteBookCommand): Promise<AppResponse> {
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

    if (!book.isSoftDeleted) {
      return {
        status: 400,
        message: `${book.title} is not soft deleted, you can only hard delete a soft deleted book`,
      }
    }

    await this.dataSource
      .getRepository(BookEntity)
      .createQueryBuilder()
      .delete()
      .where('id = :id', { id: request.id })
      .execute();

    return {
      status: 200,
      message: `${book.title} was hard deleted successfully`,
    }
  }
}