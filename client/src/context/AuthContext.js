import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  const login = (loginData) => {
    console.log('[AuthContext] loginData received:', loginData);

    if (loginData.token) {
      setToken(loginData.token);
    }

    if (loginData.userType === 'anggota' && loginData.user) {
      const userWithRole = { ...loginData.user, userType: 'anggota' };
      console.log('[AuthContext] Setting user as anggota:', userWithRole);
      setUser(userWithRole);
    } else {
      console.log('[AuthContext] Setting user as other:', { userType: loginData.userType });
      setUser({ userType: loginData.userType });
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};