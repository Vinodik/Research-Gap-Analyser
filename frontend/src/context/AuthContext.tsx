import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { authService, OTPResponse } from '../services/authService';

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  register: (name: string, email: string, pass: string) => Promise<void>;
  sendOtp: (email: string, purpose: 'login' | 'registration', pass?: string, name?: string) => Promise<OTPResponse>;
  verifyOtp: (email: string, otp_code: string, purpose: 'login' | 'registration') => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const initAuth = async () => {
      if (token) {
        try {
          const userData = await authService.getMe();
          setUser(userData);
        } catch (err) {
          console.error('Auth check failed:', err);
          authService.logout();
        }
      }
      setLoading(false);
    };
    initAuth();
  }, [token]);

  const sendOtp = async (email: string, purpose: 'login' | 'registration', pass?: string, name?: string): Promise<OTPResponse> => {
    return await authService.sendOtp(email, purpose, pass, name);
  };

  const verifyOtp = async (email: string, otp_code: string, purpose: 'login' | 'registration') => {
    const data = await authService.verifyOtp(email, otp_code, purpose);
    setToken(data.access_token);
    setUser(data.user);
  };

  const login = async (email: string, pass: string) => {
    const data = await authService.login(email, pass);
    setToken(data.access_token);
    setUser(data.user);
  };

  const register = async (name: string, email: string, pass: string) => {
    const data = await authService.register(name, email, pass);
    setToken(data.access_token);
    setUser(data.user);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    authService.logout();
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, sendOtp, verifyOtp, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
