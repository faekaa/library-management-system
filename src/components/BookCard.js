import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import images from '../assets';

export default function BookCard({book, onBorrow, onReturn}) {
  const [open, setOpen] = useState(false);
  const coverSrc = book.cover && (images[book.cover] || book.cover);

  return (
    <div className="book-card" role="article">
      {coverSrc && <img src={coverSrc} alt={book.title} className="book-cover" />}
      <div className="book-meta">
        <div className="meta-top">
          <h3><Link to={`/book/${book.book_id}`}>{book.title}</Link></h3>
          <span className={"pill " + (book.available ? 'pill-available' : 'pill-unavailable')}>{book.available ? 'Available' : 'Unavailable'}</span>
        </div>
        <p className="author">{book.author}</p>
        <p className="category">{book.category}</p>

        <div className="meta-actions">
          {book.available ? (
            <button className="borrow-btn" onClick={() => onBorrow && onBorrow(book.book_id)}>Borrow</button>
          ) : (
            <>
              <button className="borrow-btn" onClick={() => onReturn && onReturn(book.book_id)}>Return</button>
            </>
          )}

          <button className="details-btn" onClick={() => setOpen(s => !s)} aria-expanded={open}>{open ? 'Hide' : 'Details'}</button>
        </div>

        {open && (
          <div className="book-details">
            <p className="isbn">ISBN: {book.isbn}</p>
            <p className="description">{book.description || 'No description available for this title.'}</p>
          </div>
        )}
      </div>
    </div>
  );
}
