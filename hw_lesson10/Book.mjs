class Book {
  constructor(name, author, year) {
    this.name = name;
    this.author = author;
    this.year = year;
  }

  get name() {
    return this._name;
  }
  set name(value) {
    if (typeof value !== "string" || value.trim() === "") {
      throw new Error("Назва книги не може бути порожньою");
    }
    this._name = value.trim();
  }

  get author() {
    return this._author;
  }
  set author(value) {
    if (typeof value !== "string" || value.trim() === "") {
      throw new Error("Автор книги не може бути порожнім");
    }
    this._author = value.trim();
  }

  get year() {
    return this._year;
  }
  set year(value) {
    const currentYear = new Date().getFullYear();
    if (!Number.isInteger(value) || value < 0 || value > currentYear) {
      throw new Error("Рік видання книги некоректний");
    }
    this._year = value;
  }

  printInfo() {
    console.log(`${this.name} was written by ${this.author} in ${this.year}`);
  }

  static findOldest(books) {
    if (!Array.isArray(books) || books.length === 0) {
      throw new Error("Масив книг порожній");
    }

    let oldestBook = books[0];
    for (const book of books) {
      if (book.year < oldestBook.year) oldestBook = book;
    }
    return oldestBook;
  }
}

export { Book };


