import { Book } from './Book.mjs';
class EBook extends Book {
    format; 

    constructor(name, author, year, format) {
        super(name, author, year);
        this.format = format;
    }
    get format() {
  return this._format;
}

    set format(value) {
        if (typeof value !== "string" || value.trim() === "") {
        throw new Error("Формат файлу не може бути порожнім");
  }
    this._format = value;
    }

    printInfo() {
        console.log(`${this.name} was written by ${this.author} in ${this.year} and is available in ${this.format} format`);
    }

    static fromBook(book, format) {
        if (!(book instanceof Book)) {
            throw new Error("Параметр book повинен бути екземпляром класу Book");
        }
        return new EBook(book.name, book.author, book.year, format);
    }
}

export { EBook };

