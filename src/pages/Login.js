import React, {useState} from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.js';

export default function Login(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const nav = useNavigate();
  const { login } = useAuth();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function handleSubmit(e){
    e.preventDefault();
    // clear previous errors
    setEmailError('');
    setPasswordError('');

    // simple email format check
    let valid = true;

    if (!emailRegex.test(email)){
      setEmailError('Please enter a valid email address');
      valid = false;
    }

    if (password.length < 8){
      setPasswordError('Password must be at least 8 characters');
      valid = false;
    }

    if (!valid) return;

    // mock auth: accept any email for demo purposes
    login({ email });
    nav('/');
  }

  function validateEmailField(value){
    const v = value !== undefined ? value : email;
    if (!emailRegex.test(v)){
      setEmailError('Please enter a valid email address');
      return false;
    }
    setEmailError('');
    return true;
  }

  function validatePasswordField(value){
    const v = value !== undefined ? value : password;
    if (v.length < 8){
      setPasswordError('Password must be at least 8 characters');
      return false;
    }
    setPasswordError('');
    return true;
  }

  return (
    <main className="container login-page">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} className="login-form">
        <label>Email
          <input
            type="email"
            value={email}
            onChange={e=>{ setEmail(e.target.value); if (emailError) validateEmailField(e.target.value); }}
            onBlur={() => validateEmailField()}
            required
          />
        </label>
        {emailError && <div className="error">{emailError}</div>}

        <label>Password
          <input
            type="password"
            value={password}
            onChange={e=>{ setPassword(e.target.value); if (passwordError) validatePasswordField(e.target.value); }}
            onBlur={() => validatePasswordField()}
            required
          />
        </label>
        {passwordError && <div className="error">{passwordError}</div>}
        <button type="submit">Sign in</button>
      </form>
    </main>
  );
}
