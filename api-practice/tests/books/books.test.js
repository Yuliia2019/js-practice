const BooksController = require('../../../controllers/BooksController.js');
const UserController = require('../../../controllers/UserController.js');
const books = require('../../test-data/books');
const users = require('../../test-data/users');
const axios = require('axios').default;
const userId = users.user1.userId;
let token;
let firstIsbn;

beforeAll(async () => {
	const responseAuth = await UserController.login(users.user1.username, users.user1.password);
    const userData = responseAuth.data;
	token = userData.token;
	console.log('Auth performed');
})

describe('Public requests', () => {
	test('Get all books', async () => {
		const response = await BooksController.getAllBooks();
		const books = response.data.books;
		console.log(books);
		expect(books.length).toBeGreaterThan(0);
		expect(response.status).toBe(200);
	});

	test('Get all books and verify first book', async () => {
		const response = await BooksController.getAllBooks();
		const books = response.data.books;
		const firstBook = books[0];
		expect(response.status).toBe(200);
		expect(firstBook).toHaveProperty('isbn');
		expect(firstBook.title).toBe('Git Pocket Guide');
		expect(firstBook.pages).toBe(234);
		expect(firstBook.website).toBe('http://chimera.labs.oreilly.com/books/1230000000561/index.html');
	});
});

describe('Book details', () => {
	test('Get book by ISBN', async () => {
		const listRes = await BooksController.getAllBooks();
		expect(listRes.status).toBe(200);
		const isbn = listRes.data.books[0].isbn;
		expect(isbn).toBeTruthy();
		const bookRes = await BooksController.getAllBooks();
		const bookDetails = bookRes.data.books.find((book) => book.isbn === isbn);
		expect(bookRes.status).toBe(200);
		expect(bookDetails).toHaveProperty('isbn', isbn);
		expect(bookDetails).toHaveProperty('title');
		expect(bookDetails).toHaveProperty('author');
		expect(bookDetails).toHaveProperty('pages');
		expect(bookDetails).toHaveProperty('website');
	});
});

describe('Get book with invalid ISBN', () => {
	test('Get book with invalid ISBN', async () => {
		try {
			const res = await axios.get('https://bookstore.toolsqa.com/BookStore/v1/Book', {
				params: { ISBN: 'invalid-isbn-12345' },
				validateStatus: () => true,
});
		} catch (error) {
			expect(error.response.status).toBe(400);
			expect(error.response.data).toHaveProperty('code', '1205');
			expect(error.response.data).toHaveProperty('message', 'ISBN supplied is not available in Books Collection!');
		}
	})
});

describe('Add books', () => {
	afterAll(async () => { 
	const response = await BooksController.removeAllBooks(users.user1.userId, token);
	expect(response.status).toBe(204);
});
	test('Add first book to the user', async () => {
		const booksRes = await BooksController.getAllBooks();
		firstIsbn = booksRes.data.books[0].isbn;
		const response = await BooksController.addBook(users.user1.userId, firstIsbn, token);
		expect(response.status).toBe(201);
	});

	test('Add second book to the user', async () => {
		const booksRes = await BooksController.getAllBooks();
		const secondIsbn = booksRes.data.books[1].isbn;
		const response = await BooksController.addBook(users.user1.userId, secondIsbn, token);
		console.log(secondIsbn, response.status, response.data);
		expect(response.status).toBe(201);
	});
});

describe('Remove books', () => {
  beforeAll(async () => {
    if (!firstIsbn) {
      const booksRes = await BooksController.getAllBooks();
      const gitBook = booksRes.data.books.find(
        b => b.title === 'Git Pocket Guide'
      );
	expect(gitBook).toBeTruthy();
    firstIsbn = gitBook.isbn;
    }
	await BooksController.addBook(users.user1.userId, firstIsbn, token);


  test('Remove "Git Pocket Guide" book', async () => {
    const response = await BooksController.removeBook( users.user1.userId, firstIsbn, token);
	console.log('DELETE:', response.status, response.data);
    expect(response.status).toBe(204);
	const userRes = await axios.get(
      `https://bookstore.toolsqa.com/Account/v1/User/${userId}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    const isbns = (userRes.data.books || []).map(b => b.isbn);
    expect(isbns).not.toContain(firstIsbn);
  });
})
})