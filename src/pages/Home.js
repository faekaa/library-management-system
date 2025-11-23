import React from 'react';
import BookList from '../components/BookList.js';
import books from '../data/books.json';

export default function Home(){
  return (
    <main className="container">
      <section className="hero">
        <h2>Welcome to UniLibrary</h2>
        <p>Explore books, e-resources and study rooms across campuses.</p>
      </section>

      <h2 className="section-title">New & Recommended</h2>
      <BookList books={books} />
    </main>
  );
}
