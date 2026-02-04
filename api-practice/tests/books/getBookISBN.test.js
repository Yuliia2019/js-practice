const axios = require('axios').default;

describe('Book details', () => {
  test('Get book by ISBN', async () => {
    const listRes = await axios.get('https://bookstore.toolsqa.com/BookStore/v1/Books');
    expect(listRes.status).toBe(200);

    const isbn = listRes.data.books[0].isbn;
    expect(isbn).toBeTruthy();

    const bookRes = await axios.get('https://bookstore.toolsqa.com/BookStore/v1/Book', {
      params: { ISBN: isbn },
    });

    expect(bookRes.status).toBe(200);
    expect(bookRes.data).toHaveProperty('isbn', isbn);
    expect(bookRes.data).toHaveProperty('title');
    expect(bookRes.data).toHaveProperty('author');
    expect(bookRes.data).toHaveProperty('pages');
    expect(bookRes.data).toHaveProperty('website');
  });
});