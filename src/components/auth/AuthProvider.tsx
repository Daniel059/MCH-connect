import { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  parentName: string;
  childName: string;
  email: string;
  phone: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (phone: string, password: string) => Promise<boolean>;
  signup: (data: SignupData) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
  error: string | null;
}

interface SignupData {
  parentName: string;
  childName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Mock user storage - in a real app, this would be replaced with actual API calls
  const getStoredUsers = (): Array<User & { password: string }> => {
    const stored = localStorage.getItem('mch_users');
    return stored ? JSON.parse(stored) : [];
  };

  const saveUser = (userData: User & { password: string }) => {
    const users = getStoredUsers();
    users.push(userData);
    localStorage.setItem('mch_users', JSON.stringify(users));
  };

  const login = async (phone: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const users = getStoredUsers();
      const foundUser = users.find(u => u.phone === phone && u.password === password);
      
      if (foundUser) {
        const { password: _, ...userWithoutPassword } = foundUser;
        setUser(userWithoutPassword);
        localStorage.setItem('mch_current_user', JSON.stringify(userWithoutPassword));
        return true;
      } else {
        setError('Invalid phone number or password');
        return false;
      }
    } catch (err) {
      setError('Login failed. Please try again.');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (data: SignupData): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const users = getStoredUsers();
      
      // Check if user already exists
      if (users.find(u => u.phone === data.phone || u.email === data.email)) {
        setError('An account with this phone number or email already exists');
        return false;
      }
      
      // Create new user
      const newUser: User & { password: string } = {
        id: `user_${Date.now()}`,
        parentName: data.parentName,
        childName: data.childName,
        email: data.email,
        phone: data.phone,
        password: data.password
      };
      
      saveUser(newUser);
      
      const { password: _, ...userWithoutPassword } = newUser;
      setUser(userWithoutPassword);
      localStorage.setItem('mch_current_user', JSON.stringify(userWithoutPassword));
      
      return true;
    } catch (err) {
      setError('Signup failed. Please try again.');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setError(null);
    localStorage.removeItem('mch_current_user');
  };

  // Check for existing session on app load
  useState(() => {
    const storedUser = localStorage.getItem('mch_current_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  });

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    login,
    signup,
    logout,
    isLoading,
    error
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}