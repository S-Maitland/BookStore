import { Injectable, Scope } from '@nestjs/common';
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { AppResponse } from 'src/application/common/requests/app-response';
import { RequestHandler } from 'src/application/common/requests/request-handler';
import { BookEntity } from 'src/core/entities/book-entity';
import { DataSource } from 'typeorm';

export class CreateBookCommand {
  @ApiProperty({ description: 'The title of the book', required: true })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ description: 'The author of the book', required: true })
  @IsString()
  @IsNotEmpty()
  author: string;

  @ApiProperty({ description: 'The price of the book', required: true })
  @IsNumber()
  @IsNotEmpty()
  price: number;

  @ApiProperty({ description: 'The description of the book', required: false })
  @IsString()
  @IsNotEmpty()
  description: string;
}

@Injectable({
  scope: Scope.REQUEST,
})
export class CreateBookCommandHandler implements RequestHandler<CreateBookCommand> {

  constructor(private readonly dataSource: DataSource) { }

  async handle(request: CreateBookCommand): Promise<AppResponse> {
    await this.dataSource.createQueryBuilder().insert().into(BookEntity).values([
      {
        title: request.title,
        author: request.author,
        price: request.price,
        description: request.description,
      }
    ]).execute();

    return {
      status: 201,
      message: 'Book created successfully',
    }
  }
}
