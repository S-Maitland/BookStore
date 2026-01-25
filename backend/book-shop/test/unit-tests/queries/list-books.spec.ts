import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { ListBooksQueryHandler } from 'src/application/books/queries/list/list-books-query';
import { BookEntity } from 'src/core/entities/book-entity';

describe('ListBooksQueryHandler', () => {
  let listBooksQueryHandler: ListBooksQueryHandler;
  let mockRepository: { find: jest.Mock };

  beforeEach(async () => {
    mockRepository = {
      find: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ListBooksQueryHandler,
        {
          provide: getRepositoryToken(BookEntity),
          useValue: mockRepository,
        },
      ],
    }).compile();

    listBooksQueryHandler = module.get<ListBooksQueryHandler>(
      ListBooksQueryHandler,
    );
  });

  it('should return an empty list of books', async () => {
    // Arrange
    mockRepository.find.mockResolvedValue([]);

    // Act
    const books = await listBooksQueryHandler.handle();

    // Assert
    expect(books).toEqual([]);
    expect(mockRepository.find).toHaveBeenCalledTimes(1);
  });

  it('should return a list of books', async () => {
    // Arrange
    const mockBooks: BookEntity[] = [
      {
        id: 1,
        title: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        price: 10.99,
        description: 'A classic novel about the American Dream',
        createdAt: new Date('2024-01-15T10:00:00Z'),
        updatedAt: new Date('2024-01-15T10:00:00Z'),
      },
      {
        id: 2,
        title: '1984',
        author: 'George Orwell',
        price: 9.99,
        description: 'A dystopian novel about the dangers of totalitarianism',
        createdAt: new Date('2024-01-16T10:00:00Z'),
        updatedAt: new Date('2024-01-16T11:00:00Z'),
      },
    ];
    mockRepository.find.mockResolvedValue(mockBooks);

    // Act
    const result = await listBooksQueryHandler.handle();

    // Assert
    expect(result).toEqual(mockBooks);
    expect(mockRepository.find).toHaveBeenCalledTimes(1);
  });
});
