// Book.ts
export class Book {
  constructor(
    public title: string,
    public author: string,
  ) {}
}

// Iterator.ts (Iterator interface)
export interface Iterator<T> {
  hasNext(): boolean;
  next(): T;
}

// BookIterator.ts (ConcreteIterator)
export class BookIterator implements Iterator<Book> {
  private collection: BookCollection;
  private index: number = 0;

  constructor(collection: BookCollection) {
    this.collection = collection;
  }

  hasNext(): boolean {
    return this.index < this.collection.getCount();
  }

  next(): Book {
    return this.collection.getBookAt(this.index++);
  }
}

// BookCollection.ts (Aggregate)
export class BookCollection {
  private books: Book[] = [];

  addBook(book: Book): void {
    this.books.push(book);
  }

  getBookAt(index: number): Book {
    return this.books[index];
  }

  getCount(): number {
    return this.books.length;
  }

  createIterator(): Iterator<Book> {
    return new BookIterator(this);
  }
}

const library = new BookCollection();
library.addBook(new Book('Clean Code', 'Robert C. Martin'));
library.addBook(new Book('The Pragmatic Programmer', 'Andrew Hunt'));
library.addBook(new Book('Design Patterns', 'Gang of Four'));

const iterator = library.createIterator();

while (iterator.hasNext()) {
  const book = iterator.next();
  console.log(`${book.title} by ${book.author}`);
}
