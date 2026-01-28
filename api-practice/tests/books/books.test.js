const axios = require('axios').default;

describe('Public requests', () => {
    test('Get all books', async () => {
        const response = await axios.get('https://bookstore.toolsqa.com/BookStore/v1/Books');
        const books = response.data.books;
        console.log(books);
        expect(books.length).toBeGreaterThan(0);
        expect(response.status).toBe(200);
    })

    test('Get all books and verify first book', async () => {
        const response = await axios.get('https://bookstore.toolsqa.com/BookStore/v1/Books');
        const books = response.data.books;
        const firstBook = books[0];
        expect(response.status).toBe(200);
        expect(firstBook).toHaveProperty('isbn');
        expect(firstBook.title).toBe('Git Pocket Guide');
        expect(firstBook.pages).toBe(234);
        expect(firstBook.website).toBe('http://chimera.labs.oreilly.com/books/1230000000561/index.html');
    })
})
        


