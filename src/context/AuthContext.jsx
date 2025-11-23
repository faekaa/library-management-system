import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }){
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('lms_user');
      if (raw) setUser(JSON.parse(raw));
    } catch (e) {
      // ignore parse errors
    }
  }, []);

  useEffect(() => {
    if (user) localStorage.setItem('lms_user', JSON.stringify(user));
    else localStorage.removeItem('lms_user');
  }, [user]);

  function login(payload){
    // payload can be an object (e.g., {email}) or string
    const u = typeof payload === 'string' ? { email: payload } : payload;
    setUser(u);
  }

  function logout(){
    setUser(null);
  }

  const value = { user, login, logout, isAuthenticated: !!user };
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(){
  return useContext(AuthContext);
}

export default AuthContext;
