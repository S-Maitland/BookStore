import { BookEntity } from 'src/core/entities/book-entity';
import { DataSource } from 'typeorm';

export class TestEntityFactory {
  constructor(private dataSource: DataSource) {}

  async createBook(bookData: BookEntity): Promise<BookEntity> {
    const repository = this.dataSource.getRepository(BookEntity);
    const book = repository.create(bookData);
    const saved = await repository.save(book);
    return saved;
  }

  async clearAllBooks(): Promise<void> {
    await this.dataSource.getRepository(BookEntity).clear();
  }
}
