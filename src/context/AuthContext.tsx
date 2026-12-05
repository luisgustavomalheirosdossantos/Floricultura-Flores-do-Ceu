import React, { createContext, useContext, useState, useEffect } from 'react';

export interface User {
  id: string;
  nome_completo: string;
  email: string;
  telefone?: string;
  tipo_usuario?: string;
  created_at?: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, senha: string) => Promise<{ success: boolean; error?: string }>;
  register: (data: {
    nome_completo: string;
    email: string;
    senha: string;
    confirmacao_senha: string;
    telefone?: string;
  }) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // 9. Manter a sessão ativa verificando /api/auth/me ao carregar
  useEffect(() => {
    async function checkAuth() {
      try {
        const token = localStorage.getItem('flora_token');
        const headers: HeadersInit = { 'Content-Type': 'application/json' };
        if (token) {
          headers['Authorization'] = `Bearer ${token}`;
        }

        const res = await fetch('/api/auth/me', {
          method: 'GET',
          headers,
          credentials: 'include',
        });

        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
        } else {
          localStorage.removeItem('flora_token');
          setUser(null);
        }
      } catch (err) {
        console.error('Falha ao checar autenticação:', err);
        setUser(null);
      } finally {
        setLoading(false);
      }
    }

    checkAuth();
  }, []);

  const login = async (email: string, senha: string) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, senha }),
        credentials: 'include',
      });

      const data = await res.json();

      if (!res.ok) {
        return { success: false, error: data.error || 'Erro ao fazer login.' };
      }

      if (data.token) {
        localStorage.setItem('flora_token', data.token);
      }

      setUser(data.user);
      return { success: true };
    } catch (err) {
      return {
        success: false,
        error: 'Não foi possível conectar ao servidor. Verifique sua conexão.',
      };
    }
  };

  const register = async (formData: {
    nome_completo: string;
    email: string;
    senha: string;
    confirmacao_senha: string;
    telefone?: string;
  }) => {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
        credentials: 'include',
      });

      const data = await res.json();

      if (!res.ok) {
        return { success: false, error: data.error || 'Erro ao realizar cadastro.' };
      }

      if (data.token) {
        localStorage.setItem('flora_token', data.token);
      }

      setUser(data.user);
      return { success: true };
    } catch (err) {
      return {
        success: false,
        error: 'Não foi possível conectar ao servidor. Verifique sua conexão.',
      };
    }
  };

  const logout = async () => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
      });
    } catch (err) {
      console.error('Erro ao deslogar:', err);
    } finally {
      localStorage.removeItem('flora_token');
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
};
