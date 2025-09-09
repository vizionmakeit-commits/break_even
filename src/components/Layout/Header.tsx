import React from 'react';
import { LogOut, Calculator, RefreshCw } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useLocation } from 'react-router-dom';

export function Header() {
  const { user, signOut } = useAuth();
  const location = useLocation();
  const [isRefreshing, setIsRefreshing] = React.useState(false);

  const handleSignOut = async () => {
    await signOut();
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    
    // Simular actualización y recargar la página actual
    await new Promise(resolve => setTimeout(resolve, 800));
    window.location.reload();
  };

  const getPageTitle = () => {
    switch (location.pathname) {
      case '/gastos':
        return 'Gastos Operativos';
      case '/reportes':
        return 'Reportes';
      case '/punto-equilibrio':
        return 'Punto de Equilibrio';
      case '/configuracion':
        return 'Configuración';
      default:
        return 'Dashboard';
    }
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-indigo-600 rounded-lg">
              <Calculator className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Break Even</h1>
              <p className="text-xs text-gray-500">{getPageTitle()}</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              title="Actualizar datos"
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
              {isRefreshing ? 'Actualizando...' : 'Actualizar'}
            </button>
            <div className="text-sm text-gray-700">
              <span className="font-medium">{user?.email}</span>
            </div>
            <button
              onClick={handleSignOut}
              className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Salir
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}