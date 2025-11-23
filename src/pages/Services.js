import React from 'react';

export default function Services(){
  return (
    <main className="container">
      <section className="hero">
        <h2>Services & Features</h2>
        <p>We provide catalog browsing, simple borrowing (client-side), and account mockups.</p>
      </section>

      <ul>
        <li>Browse and view book details</li>
        <li>Mock borrow / return workflow (client-only)</li>
        <li>User mock-auth (login/logout)</li>
      </ul>
    </main>
  );
}
