import React, { useState } from 'react';

export default function Contact(){
  const [sent, setSent] = useState(false);

  function handleSubmit(e){
    e.preventDefault();
    setSent(true);
  }

  return (
    <main className="container">
      <section className="hero">
        <h2>Contact</h2>
        <p>If you have feedback or questions about this demo, send a quick message.</p>
      </section>

      {!sent ? (
        <form onSubmit={handleSubmit} className="login-form" style={{maxWidth:480}}>
          <label>Name<input required type="text"/></label>
          <label>Email<input required type="email"/></label>
          <label>Message<textarea required rows={4}></textarea></label>
          <button type="submit">Send</button>
        </form>
      ) : (
        <p>Thanks — your message was sent (mock).</p>
      )}
    </main>
  );
}
