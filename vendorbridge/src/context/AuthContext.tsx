/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { mockUsers } from '../data/mockData';
import { auth, signInWithGooglePopup } from '../lib/firebase';
import { onAuthStateChanged, signOut as fbSignOut } from 'firebase/auth';

interface AuthContextType {
  user: User | null;
  allUsers: User[];
  signIn: (email: string) => boolean;
  signOut: () => void;
  register: (userData: Partial<User>) => void;
  switchUser: (name: string) => void;
  signInWithGoogle: (credential: string) => boolean;
  signInWithFirebaseGoogle: () => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  // Properly initialize the user state from localStorage for persistent authentication
  const [user, setUser] = useState<User | null>(() => {
    const persisted = localStorage.getItem('vb_logged_user');
    if (persisted) {
      try {
        return JSON.parse(persisted);
      } catch (e) {
        console.error('Stale user profile in storage, clearing:', e);
        localStorage.removeItem('vb_logged_user');
      }
    }
    return null; // Force start on login screen for proper authentication
  });

  // Keep Firebase Auth state in synchronization
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        const newUser: User = {
          name: firebaseUser.displayName || 'Google Colleague',
          role: 'Accredited Specialist',
          dept: 'Google Security Cloud',
          avatarUrl: firebaseUser.photoURL || undefined,
          email: firebaseUser.email || undefined,
        };
        setUser(newUser);
        localStorage.setItem('vb_logged_user', JSON.stringify(newUser));
      }
    });

    return () => unsubscribe();
  }, []);

  const signIn = (email: string) => {
    // Try to match email or name with mock users, otherwise simulate successful login
    const found = mockUsers.find(
      (u) =>
        u.name.toLowerCase().replace(' ', '') === email.split('@')[0].toLowerCase() ||
        email.toLowerCase().includes(u.name.split(' ')[0].toLowerCase())
    );
    let newUser: User;
    if (found) {
      newUser = found;
    } else {
      // Create user dummy based on email
      const name = email.split('@')[0]
        .split('.')
        .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
        .join(' ');
      newUser = {
        name,
        role: 'Procurement Specialist',
        dept: 'Procurement Dept.'
      };
    }
    setUser(newUser);
    localStorage.setItem('vb_logged_user', JSON.stringify(newUser));
    return true;
  };

  const signOut = async () => {
    try {
      await fbSignOut(auth);
    } catch (e) {
      console.warn('Firebase logout issue ignored:', e);
    }
    setUser(null);
    localStorage.removeItem('vb_logged_user');
  };

  const register = (userData: Partial<User>) => {
    const newUser = {
      name: `${userData.name || 'New Procurement User'}`,
      role: 'Procurement Officer',
      dept: 'Procurement Department'
    };
    setUser(newUser);
    localStorage.setItem('vb_logged_user', JSON.stringify(newUser));
  };

  const switchUser = (name: string) => {
    const found = mockUsers.find((u) => u.name === name);
    if (found) {
      setUser(found);
      localStorage.setItem('vb_logged_user', JSON.stringify(found));
    }
  };

  const signInWithGoogle = (credential: string) => {
    try {
      const base64Url = credential.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        window.atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      const payload = JSON.parse(jsonPayload);

      const newUser = {
        name: payload.name || 'Google Colleague',
        role: 'Accredited Specialist',
        dept: 'Google Security Cloud',
        avatarUrl: payload.picture
      };
      setUser(newUser);
      localStorage.setItem('vb_logged_user', JSON.stringify(newUser));
      return true;
    } catch (e) {
      console.error('Error decoding secure Google identity credential:', e);
      return false;
    }
  };

  const signInWithFirebaseGoogle = async () => {
    try {
      const result = await signInWithGooglePopup();
      if (result.user) {
        const newUser: User = {
          name: result.user.displayName || 'Google Colleague',
          role: 'Accredited Specialist',
          dept: 'Google Security Cloud',
          avatarUrl: result.user.photoURL || undefined,
          email: result.user.email || undefined,
        };
        setUser(newUser);
        localStorage.setItem('vb_logged_user', JSON.stringify(newUser));
        return true;
      }
      return false;
    } catch (e) {
      console.error('Error signing in with Firebase Google logic:', e);
      return false;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        allUsers: mockUsers,
        signIn,
        signOut,
        register,
        switchUser,
        signInWithGoogle,
        signInWithFirebaseGoogle,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
