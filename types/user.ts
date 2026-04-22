export interface User {
  id: string;
  email: string;
  name: string;
  role: 'parent' | 'child';
  createdAt: Date;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
