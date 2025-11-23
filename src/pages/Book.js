import React from 'react';
import { useParams } from 'react-router-dom';
import books from '../data/books.json';
import images from '../assets';

export default function Book(){
  const { id } = useParams();
  const bookId = parseInt(id, 10);
  const book = books.find(b => b.book_id === bookId);

  if (!book) return (
    <main className="container">
      <h2>Book not found</h2>
      <p>We couldn't find the book you requested.</p>
    </main>
  );

  const coverSrc = book.cover && (images[book.cover] || book.cover);

  return (
    <main className="container">
      <section style={{display:'flex',gap:20,alignItems:'flex-start'}}>
        {coverSrc && <img src={coverSrc} alt={book.title} style={{width:180,height:240,objectFit:'cover',borderRadius:8}} />}
        <div>
          <h2>{book.title}</h2>
          <p style={{fontWeight:600}}>{book.author}</p>
          <p style={{color:'#6b7280'}}>{book.category}</p>
          <p style={{marginTop:12}}>{book.description}</p>
          <p style={{marginTop:12,fontSize:'0.9rem',color:'#475569'}}>ISBN: {book.isbn}</p>
        </div>
      </section>
    </main>
  );
}
