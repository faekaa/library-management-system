import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.js';

export default function Header(){ 
  const { isAuthenticated, user, logout } = useAuth();
  const nav = useNavigate();

  function handleLogout(){
    logout();
    nav('/');
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <h1 className="logo"><Link to="/">UniLibrary</Link></h1>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/contact">Contact</Link>
          {isAuthenticated ? (
            <>
              <span style={{ margin: '0 12px', color: '#6b7280' }}>{user?.email}</span>
              <button className="logout" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <Link to="/login">Login</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
