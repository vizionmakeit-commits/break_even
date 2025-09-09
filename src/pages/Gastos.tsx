import React, { useState } from 'react';
import { Plus, Receipt, Filter, Calendar } from 'lucide-react';
import { useGastos } from '../hooks/useGastos';
import { GastosTable } from '../components/Gastos/GastosTable';
import { GastoForm } from '../components/Gastos/GastoForm';
import { DeleteConfirmModal } from '../components/Gastos/DeleteConfirmModal';
import { GastosFilters } from '../components/Gastos/GastosFilters';
import { GastoOperativo } from '../lib/supabase';

const CATEGORIAS = [
  'Inmueble / Ocupación',
  'Tarifas / Servicios',
  'Prestadores de Servicios / Honorarios / Tercerizados',
  'Nómina / Salarios / Comisiones',
  'Impuestos / Cargos',
  'Marketing',
  'Mantención / Reparaciones',
  'Financieros',
  'Compras Bienes de Uso / Utensilios / Equipos',
];
export function Gastos() {
  const { gastos, allGastos, loading, error, filters, setFilters, deleteGasto } = useGastos();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingGasto, setEditingGasto] = useState<GastoOperativo | null>(null);
  const [deletingGasto, setDeletingGasto] = useState<GastoOperativo | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const handleEdit = (gasto: GastoOperativo) => {
    setEditingGasto(gasto);
    setIsFormOpen(true);
  };

  const handleDelete = (gasto: GastoOperativo) => {
    setDeletingGasto(gasto);
  };

  const confirmDelete = async () => {
    if (!deletingGasto) return;
    
    setDeleteLoading(true);
    const { error } = await deleteGasto(deletingGasto.id);
    
    if (!error) {
      setDeletingGasto(null);
    }
    setDeleteLoading(false);
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
    setEditingGasto(null);
  };

  const handleFiltersChange = (newFilters: any) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({
      search: '',
      categoria: '',
      fechaDesde: '',
      fechaHasta: '',
      montoMin: '',
      montoMax: '',
    });
  };

  const totalGastos = allGastos.reduce((sum, gasto) => sum + gasto.monto, 0);
  const totalFiltrados = gastos.reduce((sum, gasto) => sum + gasto.monto, 0);

  return (
    <>
      <div className="space-y-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Gastos Operativos</h1>
            <p className="text-gray-600 mt-2">
              Gestiona y controla todos los gastos de tu negocio
            </p>
          </div>
          <button 
            onClick={() => setIsFormOpen(true)}
            className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors shadow-sm"
          >
            <Plus className="w-5 h-5 mr-2" />
            Agregar Gasto
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center">
              <Receipt className="w-5 h-5 text-red-600 mr-2" />
              <span className="text-red-700 text-sm">{error}</span>
            </div>
          </div>
        )}

        <GastosFilters
          filters={filters}
          onFiltersChange={handleFiltersChange}
          onClearFilters={handleClearFilters}
          categorias={CATEGORIAS}
        />

        {/* Estadísticas rápidas */}
        {allGastos.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center">
                <Receipt className="w-5 h-5 text-blue-600 mr-2" />
                <div>
                  <p className="text-sm text-gray-600">Total de gastos</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(totalGastos)}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center">
                <Filter className="w-5 h-5 text-green-600 mr-2" />
                <div>
                  <p className="text-sm text-gray-600">Gastos filtrados</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(totalFiltrados)}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center">
                <Calendar className="w-5 h-5 text-purple-600 mr-2" />
                <div>
                  <p className="text-sm text-gray-600">Registros mostrados</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {gastos.length} de {allGastos.length}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
        <GastosTable 
          gastos={gastos} 
          loading={loading}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      <GastoForm 
        isOpen={isFormOpen}
        onClose={handleFormClose}
        editingGasto={editingGasto}
      />

      <DeleteConfirmModal
        isOpen={!!deletingGasto}
        gasto={deletingGasto}
        onClose={() => setDeletingGasto(null)}
        onConfirm={confirmDelete}
        loading={deleteLoading}
      />
    </>
  );
}