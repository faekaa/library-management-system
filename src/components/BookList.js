import React, { useState } from 'react';
import BookCard from './BookCard.js';

export default function BookList({books}) {
  const [items, setItems] = useState(books || []);

  if(!items || items.length===0) return <p>No books to display.</p>;

  function handleBorrow(id){
    setItems(prev => prev.map(b => b.book_id === id ? { ...b, available: false } : b));
  }

  function handleReturn(id){
    setItems(prev => prev.map(b => b.book_id === id ? { ...b, available: true } : b));
  }

  return (
    <section className="book-list container">
      {items.map(b => (
        <BookCard
          key={b.book_id}
          book={b}
          onBorrow={() => handleBorrow(b.book_id)}
          onReturn={() => handleReturn(b.book_id)}
        />
      ))}
    </section>
  );
}
