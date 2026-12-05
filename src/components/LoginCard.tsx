import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff, Lock, Mail, Flower2, ArrowRight, ArrowLeft, Loader2, AlertCircle } from 'lucide-react';

interface LoginCardProps {
  onSwitchToRegister: () => void;
  onBackToSite?: () => void;
}

export const LoginCard: React.FC<LoginCardProps> = ({ onSwitchToRegister, onBackToSite }) => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!email.trim() || !senha) {
      setErrorMessage('Por favor, preencha todos os campos.');
      return;
    }

    setIsSubmitting(true);
    const result = await login(email, senha);
    setIsSubmitting(false);

    if (!result.success) {
      setErrorMessage(result.error || 'Credenciais inválidas.');
    }
  };

  return (
    <div className="w-full max-w-md bg-white/90 backdrop-blur-md p-8 sm:p-10 rounded-3xl shadow-xl shadow-emerald-900/5 border border-emerald-100/80 transition-all duration-300">
      {/* Cabeçalho com Identidade Floricultura Flores do Céu */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-700 mb-3 shadow-inner border border-emerald-100">
          <Flower2 className="w-8 h-8 animate-pulse text-emerald-600" />
        </div>
        <h1 className="text-2xl font-serif font-bold text-emerald-950 tracking-tight">
          Floricultura Flores do Céu
        </h1>
        <p className="text-sm text-emerald-700/70 mt-1">
          Acesse o painel de gestão com sua conta
        </p>
      </div>

      {/* Alerta de Erro Amigável */}
      {errorMessage && (
        <div className="mb-6 flex items-start gap-3 p-3.5 rounded-xl bg-rose-50/90 border border-rose-200 text-rose-800 text-sm animate-in fade-in slide-in-from-top-1">
          <AlertCircle className="w-5 h-5 flex-shrink-0 text-rose-500 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Campo E-mail */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-900/80 mb-1.5 ml-1">
            E-mail
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-emerald-600/60">
              <Mail className="w-4 h-4" />
            </div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu.email@exemplo.com"
              required
              className="w-full pl-10 pr-4 py-2.5 bg-emerald-50/40 border border-emerald-200/70 rounded-xl text-emerald-950 text-sm placeholder-emerald-800/30 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600 transition duration-150"
            />
          </div>
        </div>

        {/* Campo Senha com Visualizar/Ocultar */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-900/80 mb-1.5 ml-1">
            Senha
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-emerald-600/60">
              <Lock className="w-4 h-4" />
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full pl-10 pr-11 py-2.5 bg-emerald-50/40 border border-emerald-200/70 rounded-xl text-emerald-950 text-sm placeholder-emerald-800/30 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600 transition duration-150"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-emerald-700/60 hover:text-emerald-800 focus:outline-none transition-colors"
              title={showPassword ? 'Ocultar senha' : 'Exibir senha'}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Botão Entrar */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full mt-2 flex items-center justify-center gap-2 py-3 px-4 bg-emerald-700 hover:bg-emerald-800 text-white font-medium text-sm rounded-xl shadow-md shadow-emerald-700/20 hover:shadow-lg hover:shadow-emerald-700/30 transition-all duration-200 active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Verificando credenciais...</span>
            </>
          ) : (
            <>
              <span>Entrar no Sistema</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      {/* Alternar para Cadastro */}
      <div className="mt-8 pt-6 border-t border-emerald-100 text-center">
        <p className="text-sm text-emerald-800/80">
          Não tem conta?{' '}
          <button
            type="button"
            onClick={onSwitchToRegister}
            className="font-semibold text-emerald-700 hover:text-emerald-900 hover:underline transition-colors cursor-pointer"
          >
            Cadastre-se
          </button>
        </p>
        {onBackToSite && (
          <button
            type="button"
            onClick={onBackToSite}
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700/80 hover:text-emerald-900 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Voltar para o site da floricultura</span>
          </button>
        )}
      </div>
    </div>
  );
};
