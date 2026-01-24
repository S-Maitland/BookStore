async function seedBooks() {
  const dataSource = new DataSource({
    type: 'postgres',
    host: 'localhost',
    port: 5432,
    username: 'root',
    password: 'root',
    database: 'book_store',
    entities: [BookEntity],
    synchronize: true, // Enable to create tables
  });

  try {
    await dataSource.initialize();
    console.log('✅ Connected to PostgreSQL database');

    // Wait for tables to be created
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const bookRepository = dataSource.getRepository(BookEntity);

    // Try to check existing books, but handle if table doesn't exist yet
    let existingCount = 0;
    try {
      existingCount = await bookRepository.count();
    } catch (error) {
      console.log('ℹ️  Table does not exist yet, will be created...');
    }

    if (existingCount > 0) {
      console.log(`⚠️  Found ${existingCount} existing books. Clearing...`);
      await bookRepository.clear();
    }
// ... rest of your code