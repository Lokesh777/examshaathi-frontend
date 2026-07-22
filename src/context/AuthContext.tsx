import React, { createContext, useContext, useEffect, useState } from 'react';
import { authStorage } from '../services/tokenStorage';

export interface User {
  id?: string;
  name: string;
  email: string;
}
export interface LoginResponse {
  success: boolean;
  message: string;
  data: User;
  token: string;
}

type AuthContextType = {
  user: User | null;
  token: string | null;
  loading: boolean;
  loginUser: (data: LoginResponse) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  token: null,
  loading: true,
  loginUser: async () => {},
  logout: async () => {},
});

export const AuthProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const savedUser = await authStorage.getUser();
      const savedToken = await authStorage.getToken();

      setUser(savedUser);
      setToken(savedToken);

      setLoading(false);
    };

    load();
  }, []);

  const loginUser = async (data: LoginResponse) => {
    setUser(data.data);
    setToken(data.token);

    await authStorage.saveUser(data.data);
    await authStorage.saveToken(data.token);
  };

  const logout = async () => {
    setUser(null);
    setToken(null);

    await authStorage.clear();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        loginUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);