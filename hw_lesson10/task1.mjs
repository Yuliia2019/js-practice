import { Book } from "./Book.mjs";
import { EBook } from "./EBook.mjs";


const book1 = new Book("The Great Gatsby", "F. Scott Fitzgerald", 1925);
book1.printInfo();
const book2 = new Book("To Kill a Mockingbird", "Harper Lee", 1960);
book2.printInfo();

const ebook1 = new EBook("1984", "George Orwell", 1949, "PDF");
ebook1.printInfo();

book1.year = 2000; 
console.log(book1.year);

ebook1.format = "EPUB";
console.log(ebook1.format);

const book3 = new Book("Кобзар", "Тарас Шевченко", 1840);
const book4 = new Book("1984", "Джордж Орвелл", 1949);
const ebook2 = new EBook("Clean Code", "Robert Martin", 2008, "PDF");

const books = [book3, book4, ebook2];
const oldest = Book.findOldest(books);
oldest.printInfo();

const paperBook = new Book("Кобзар", "Тарас Шевченко", 1840);

const ebookFromBook = EBook.fromBook(paperBook, "EPUB");

ebookFromBook.printInfo();





