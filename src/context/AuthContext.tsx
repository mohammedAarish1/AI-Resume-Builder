'use client'
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import axios from 'axios';

// Types
interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  createdAt?: string;
  [key: string]: any;
}

interface SignupData {
  name: string;
  email: string;
  phone: string;
  password: string;
}

interface LoginCredentials {
  email?: string;
  phone?: string;
  password: string;
}

interface AuthResponse {
  success: boolean;
  data?: any;
  error?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  signup: (formData: SignupData) => Promise<AuthResponse>;
  verifyOTP: (email: string, otp: string) => Promise<AuthResponse>;
  login: (credentials: LoginCredentials) => Promise<AuthResponse>;
  logout: () => Promise<void>;
  updateUser: (userData: Partial<User>) => void;
  checkAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Configure axios to send cookies with requests
axios.defaults.withCredentials = true;

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  // Check authentication status on mount
  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async (): Promise<void> => {
    try {
      // Backend will check the cookie automatically
      const response = await axios.get('/api/auth/refresh');

      if (response.data.user) {
        setUser(response.data.user);
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      setUser(null);
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  const signup = async (formData: SignupData): Promise<AuthResponse> => {
    console.log('sign up triggered')
    try {
      const response = await axios.post('/api/auth/signup', formData);
    //   return { success: true, data: response.data };
      return response.data
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.error || 'Signup failed'
      };
    }
  };

  const verifyOTP = async (email: string, otp: string): Promise<AuthResponse> => {
    try {
      const response = await axios.post('/api/auth/verify-otp', { email, otp });
      
      // Cookie is set by backend, just update local state
      if (response.data.user) {
        setUser(response.data.user);
        setIsAuthenticated(true);
      }
return response.data
    //   return { success: true, data: response.data };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.message || 'OTP verification failed'
      };
    }
  };

  const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
    try {
      const response = await axios.post('/api/auth/login', credentials);
      console.log('res', response)
      // Cookie is set by backend, just update local state
      if (response.data.user) {
        setUser(response.data.user);
        setIsAuthenticated(true);
      }

      return { success: true, data: response.data };
    } catch (error: any) {
      console.log('errr', error)
      return {
        success: false,
        error: error.response?.data?.error || 'Login failed'
      };
    }
  };

  const logout = async (): Promise<void> => {
    try {
      // Backend will clear the cookie
      await axios.post('/api/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setUser(null);
      setIsAuthenticated(false);
    }
  };

  const updateUser = (userData: Partial<User>): void => {
    setUser(prev => prev ? { ...prev, ...userData } : null);
  };

  const value: AuthContextType = {
    user,
    isAuthenticated,
    loading,
    signup,
    verifyOTP,
    login,
    logout,
    updateUser,
    checkAuth
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};