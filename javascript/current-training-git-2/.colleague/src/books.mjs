export const books = [
  { id: 1, title: 'Clean Code', author: 'Robert C. Martin', price: 34.9 },
  { id: 2, title: 'The Pragmatic Programmer', author: 'David Thomas', price: 42.5 },
  { id: 3, title: 'Refactoring', author: 'Martin Fowler', price: 47 },
];

export const findBookById = (id) => books.find((book) => book.id === id);
