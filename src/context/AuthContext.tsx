import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from 'react';
import { type User } from 'firebase/auth';
import {
  onAuthChange,
  signInWithGoogle as firebaseSignIn,
  signOut as firebaseSignOut,
} from '../lib/firebase/auth';

export interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  calendarAccessToken: string | null;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: (auth: AuthState) => ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [calendarAccessToken, setCalendarAccessToken] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthChange((firebaseUser) => {
      setUser(firebaseUser);
      setIsLoading(false);
    });
    return unsubscribe;
  }, []);

  const signIn = useCallback(async () => {
    const result = await firebaseSignIn();
    setCalendarAccessToken(result.calendarAccessToken);
  }, []);

  const signOut = useCallback(async () => {
    await firebaseSignOut();
    setCalendarAccessToken(null);
  }, []);

  const auth: AuthState = {
    user,
    isLoading,
    isAuthenticated: !!user,
    calendarAccessToken,
    signIn,
    signOut,
  };

  return (
    <AuthContext.Provider value={auth}>
      {children(auth)}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
