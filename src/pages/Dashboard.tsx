import React from 'react';
import { TrendingUp, Receipt, DollarSign, Calendar, RefreshCw } from 'lucide-react';
import { useFinancials } from '../hooks/useFinancials';

export function Dashboard() {
  const [dateRange, setDateRange] = React.useState(() => {
    const endDate = new Date().toISOString().split('T')[0];
    const startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    return { startDate, endDate };
  });

  const { totalVentas, totalCMV, isLoading, error } = useFinancials(dateRange);
  const margenBruto = totalVentas - totalCMV;
  const porcentajeMargen = totalVentas > 0 ? (margenBruto / totalVentas) * 100 : 0;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Resumen general de tu negocio</p>
      </div>

      {/* Selector de fechas */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Período de análisis</h3>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <label className="text-sm text-gray-600">Desde:</label>
              <input
                type="date"
                value={dateRange.startDate}
                onChange={(e) => setDateRange(prev => ({ ...prev, startDate: e.target.value }))}
                className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div className="flex items-center space-x-2">
              <label className="text-sm text-gray-600">Hasta:</label>
              <input
                type="date"
                value={dateRange.endDate}
                onChange={(e) => setDateRange(prev => ({ ...prev, endDate: e.target.value }))}
                className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-700 text-sm">{error}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Ventas Brutas */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 relative">
          {isLoading && (
            <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center rounded-xl">
              <RefreshCw className="w-5 h-5 animate-spin text-indigo-600" />
            </div>
          )}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Ventas Brutas</p>
              <p className="text-2xl font-bold text-gray-900">
                {new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(totalVentas)}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        {/* CMV */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 relative">
          {isLoading && (
            <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center rounded-xl">
              <RefreshCw className="w-5 h-5 animate-spin text-indigo-600" />
            </div>
          )}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">CMV Total</p>
              <p className="text-2xl font-bold text-gray-900">
                {new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(totalCMV)}
              </p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <Receipt className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>

        {/* Margen Bruto */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 relative">
          {isLoading && (
            <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center rounded-xl">
              <RefreshCw className="w-5 h-5 animate-spin text-indigo-600" />
            </div>
          )}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Margen Bruto</p>
              <p className="text-2xl font-bold text-gray-900">
                {new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(margenBruto)}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {porcentajeMargen.toFixed(1)}% de margen
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        {/* Días del período */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 relative">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Período</p>
              <p className="text-2xl font-bold text-gray-900">
                {Math.ceil((new Date(dateRange.endDate).getTime() - new Date(dateRange.startDate).getTime()) / (1000 * 60 * 60 * 24)) + 1}
              </p>
              <p className="text-xs text-gray-500 mt-1">días analizados</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Bienvenido a Break Even</h2>
        <p className="text-gray-600 mb-4">
          Sistema ERP conectado con StockFlow. Las métricas se actualizan automáticamente con los datos de ventas.
        </p>
        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
          <h3 className="font-medium text-indigo-900 mb-2">Métricas disponibles:</h3>
          <ul className="text-sm text-indigo-700 space-y-1">
            <li>• Ventas brutas totales del período seleccionado</li>
            <li>• Costo de mercancía vendida (CMV)</li>
            <li>• Margen bruto calculado automáticamente</li>
            <li>• Análisis de rentabilidad por período</li>
          </ul>
        </div>
      </div>
    </div>
  );
}