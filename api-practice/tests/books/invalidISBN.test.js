const axios = require('axios').default;

describe('Get book with invalid ISBN', () => {
  test('Get book with invalid ISBN', async () => {
    try {
      await axios.get('https://bookstore.toolsqa.com/BookStore/v1/Book', {
        params: { ISBN: 'invalid-isbn-12345' },
      });
    } catch (error) {
      expect(error.response.status).toBe(400);
      expect(error.response.data).toHaveProperty('code', '1205');
      expect(error.response.data).toHaveProperty('message', 'ISBN supplied is not available in Books Collection!');
    }
    })
})