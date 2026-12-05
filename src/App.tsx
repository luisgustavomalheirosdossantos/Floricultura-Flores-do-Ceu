import { useEffect, useState } from 'react';
import { useAuth } from './context/AuthContext';
import { LoginCard } from './components/LoginCard';
import { RegisterCard } from './components/RegisterCard';
import { Dashboard } from './components/Dashboard';
import { PublicSite } from './components/site/PublicSite';
import { Loader2 } from 'lucide-react';

function isAdminPath(): boolean {
  return window.location.pathname.startsWith('/admin');
}

export function App() {
  const { user, loading } = useAuth();
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [inAdmin, setInAdmin] = useState<boolean>(isAdminPath);

  useEffect(() => {
    const onPopState = () => setInAdmin(isAdminPath());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = (path: '/' | '/admin') => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setInAdmin(path === '/admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!inAdmin) {
    return <PublicSite onNavigateAdmin={() => navigateTo('/admin')} />;
  }

  // Tela de carregamento enquanto verifica a sessão atual no painel administrativo
  if (loading) {
    return (
      <div className="min-h-screen bg-flora-beige-50 flex flex-col items-center justify-center text-flora-green-800">
        <Loader2 className="w-10 h-10 animate-spin text-flora-green-700 mb-4" />
        <p className="text-sm font-medium">Verificando sessão segura...</p>
      </div>
    );
  }

  if (user) {
    return <Dashboard onViewSite={() => navigateTo('/')} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-flora-green-50 via-flora-beige-50 to-flora-rose-50 flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      <div className="absolute top-0 -left-12 w-96 h-96 bg-flora-green-100/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -right-12 w-96 h-96 bg-flora-rose-100/60 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full flex justify-center">
        {authMode === 'login' ? (
          <LoginCard
            onSwitchToRegister={() => setAuthMode('register')}
            onBackToSite={() => navigateTo('/')}
          />
        ) : (
          <RegisterCard
            onSwitchToLogin={() => setAuthMode('login')}
            onBackToSite={() => navigateTo('/')}
          />
        )}
      </div>
    </div>
  );
}

export default App;
