import { Injectable, NotFoundException } from '@nestjs/common';
import { Book } from './book.interface';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Injectable()
export class BooksService {
  private books: Book[] = [
    { id: 1, title: 'Harry Potter', author: 'J.K. Rowling', year: 1997 },
    { id: 2, title: 'Senhor dos Anéis', author: 'J.R.R. Tolkien', year: 1954 },
  ];

  findAll(): Book[] {
    return this.books;
  }

  findById(id: number): Book {
    const book = this.books.find(book => book.id === id);
    if (!book) {
      throw new NotFoundException(`Book with id ${id} not found`);
    }
    return book;
  }

  create(createBookDto: CreateBookDto): Book {
    const newBook: Book = {
      id: this.books.length + 1,
      ...createBookDto,
    };
    this.books.push(newBook);
    return newBook;
  }

  update(id: number, updateBookDto: UpdateBookDto): Book {
    const index = this.books.findIndex(book => book.id === id);
    if (index === -1) {
      throw new NotFoundException(`Book with id ${id} not found`);
    }
    this.books[index] = {
      ...this.books[index],
      ...updateBookDto,
    };
    return this.books[index];
  }

  remove(id: number) {
    const index = this.books.findIndex(book => book.id === id);
    if (index === -1) {
      throw new NotFoundException(`Book with id ${id} not found`);
    }
    this.books.splice(index, 1);
    return {
      message: `Book with id ${id} deleted successfully`,
    };
  }
}
