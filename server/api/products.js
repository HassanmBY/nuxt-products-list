import mysql from 'mysql2/promise';

export default defineEventHandler(async (event) => {

  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'fruits_market',
  });

  if (event.method === 'GET') {
    try {
      const [rows] = await connection.execute('SELECT * FROM products');
      return rows;
    } catch (error) {
      console.error(error);
      return { error: 'Database query failed' };
    } finally {
      await connection.end();
    }
  }

  if (event.method === 'POST') {
    const body = await readBody(event);
    try {
      const { name } = body;

      const [result] = await connection.execute(
        'INSERT INTO products (name) VALUES (?)',
        [name]
      );

      return {
        id: result.insertId,
        name,
      };
    } catch (error) {
      console.error(error);
      return { error: 'Failed to add product' };
    } finally {
      await connection.end();
    }
  }
});
