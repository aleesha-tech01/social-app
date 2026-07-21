import { createContext, useState, useCallback } from 'react';
import storage, { generateId } from '../utils/storage';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Initialise straight from localStorage so a refresh doesn't log anyone out.
  const [currentUser, setCurrentUser] = useState(() => storage.getCurrentUser());

  const signup = useCallback(({ name, email, password }) => {
    const users = storage.getUsers();
    const emailTaken = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (emailTaken) {
      throw new Error('Email already registered');
    }

    const newUser = {
      id: generateId('usr'),
      name,
      email,
      password,
      bio: '',
      location: '',
      avatar: null,
      coverImage: null,
      joinedAt: new Date().toISOString(),
    };

    storage.setUsers([...users, newUser]);
    return newUser;
  }, []);

  const login = useCallback(({ email, password }) => {
    const users = storage.getUsers();
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!found) {
      throw new Error('Invalid email or password');
    }
    const { password: _pw, ...safeUser } = found;
    storage.setCurrentUser(safeUser);
    setCurrentUser(safeUser);
    return safeUser;
  }, []);

  const logout = useCallback(() => {
    storage.clearCurrentUser();
    setCurrentUser(null);
  }, []);

  const updateCurrentUser = useCallback(
    (updatedData) => {
      if (!currentUser) return;
      const merged = { ...currentUser, ...updatedData };
      setCurrentUser(merged);
      storage.setCurrentUser(merged);

      // keep the users table (which still holds the password) in sync too
      const users = storage.getUsers();
      const nextUsers = users.map((u) => (u.id === merged.id ? { ...u, ...updatedData } : u));
      storage.setUsers(nextUsers);
    },
    [currentUser]
  );

  const value = {
    currentUser,
    isAuthenticated: !!currentUser,
    signup,
    login,
    logout,
    updateCurrentUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthContext;
