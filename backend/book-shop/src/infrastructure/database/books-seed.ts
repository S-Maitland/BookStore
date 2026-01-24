import { DataSource } from 'typeorm';
import { BookEntity } from '../../core/entities/book-entity';

export async function seedBooks() {
  const dataSource = new DataSource({
    type: 'postgres',
    host: 'localhost',
    port: 5432,
    username: 'root',
    password: 'root',
    database: 'book_store',
    entities: [BookEntity],
    synchronize: true,
  });

  try {
    await dataSource.initialize();
    console.log('✅ Connected to PostgreSQL database');

    const bookRepository = dataSource.getRepository(BookEntity);

    try {
      await bookRepository.clear();
      console.log('🧹 Cleared existing books.');
    } catch (error) {
      console.error('❌ Error clearing books:', error);
    }

    const booksToSeed = [
      {
        title: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        price: 10.99,
        description: 'A classic novel about the American Dream',
      },
      {
        title: '1984',
        author: 'George Orwell',
        price: 9.99,
        description: 'A dystopian novel about the dangers of totalitarianism',
      },
      {
        title: 'To Kill a Mockingbird',
        author: 'Harper Lee',
        price: 12.99,
        description: 'A novel about the racial injustice of the American South',
      },
      {
        title: 'Pride and Prejudice',
        author: 'Jane Austen',
        price: 11.99,
        description:
          'A classic novel about the social norms of the English upper class',
      },
      {
        title: 'Moby Dick',
        author: 'Herman Melville',
        price: 13.99,
        description: 'A novel about the obsession of a man with a white whale',
      },
      {
        title: 'War and Peace',
        author: 'Leo Tolstoy',
        price: 14.99,
        description: 'A novel about the Russian history of the 19th century',
      },
      {
        title: 'Hamlet',
        author: 'William Shakespeare',
        price: 8.99,
        description: 'A tragedy about the Danish prince Hamlet',
      },
      {
        title: 'The Hobbit',
        author: 'J.R.R. Tolkien',
        price: 10.49,
        description: 'A fantasy novel about a hobbit adventure',
      },
      {
        title: 'The Catcher in the Rye',
        author: 'J.D. Salinger',
        price: 9.49,
        description: 'A novel about the alienation of a teenage boy',
      },
      {
        title: 'Brave New World',
        author: 'Aldous Huxley',
        price: 9.89,
        description: 'A dystopian novel about the dangers of technology',
      },
    ];

    await bookRepository.save(booksToSeed);

    const count = await bookRepository.count();
    console.log(`📚 Seeded ${count} books to the database.`);
  } catch (error) {
    console.error('❌ Error seeding books:', error);
  } finally {
    await dataSource.destroy();
  }
}

if (require.main === module) {
  seedBooks()
    .then(() => {
      console.log('✨ Seeding completed successfully!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('💥 Seeding failed:', error);
      process.exit(1);
    });
}
