const BaseController = require('./BaseController');
class BooksController extends BaseController {
    async getAllBooks() {
        return await this.axiosInstance.get('/BookStore/v1/Books');
    }
    async addBook(userId, isbn , token) {
        return await  this.axiosInstance.post('/BookStore/v1/Books',
			{
				userId,
				collectionOfIsbns: [{isbn}]
			},
			{
				headers: { Authorization: `Bearer ${token}` }}
		);

		
}
 	async removeBook (userId, isbn, token) { 
	return await this.axiosInstance.delete('/BookStore/v1/Book',
      {
        data: {
          userId,
          isbn
        },
        headers: { Authorization: `Bearer ${token}` },
      }
	);
}
	async removeAllBooks(userId, token) {
		return await this.axiosInstance.delete(`/BookStore/v1/Books?UserId=${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    })

}
}

module.exports = new BooksController();