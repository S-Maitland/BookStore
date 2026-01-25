import { Injectable, Scope } from '@nestjs/common';
import { AppResponseContent } from 'src/application/common/requests/app-response';
import { ContentRequestHandler } from 'src/application/common/requests/request-handler';
import { BookEntity } from 'src/core/entities/book-entity';
import { DataSource } from 'typeorm';

export class ListBooksQuery { }

@Injectable({
  scope: Scope.REQUEST,
})
export class ListBooksQueryHandler implements ContentRequestHandler<
  ListBooksQuery,
  BookEntity[]
> {
  constructor(private readonly dataSource: DataSource) { }

  async handle(
    request: ListBooksQuery,
  ): Promise<AppResponseContent<BookEntity[]>> {
    const books: BookEntity[] = await this.dataSource.getRepository(BookEntity).createQueryBuilder('book').getMany();

    console.log("request", request);

    return {
      status: 200,
      content: books,
    };
  }
}
