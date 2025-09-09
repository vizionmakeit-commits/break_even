import React, { useState } from 'react';
import { X, Save, Calendar, DollarSign, FileText, Tag, User, Edit } from 'lucide-react';
import { useGastos } from '../../hooks/useGastos';
import { GastoOperativo } from '../../lib/supabase';

interface GastoFormProps {
  isOpen: boolean;
  onClose: () => void;
  editingGasto?: GastoOperativo | null;
}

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

export function GastoForm({ isOpen, onClose, editingGasto }: GastoFormProps) {
  const [formData, setFormData] = useState({
    fecha: editingGasto?.fecha || new Date().toISOString().split('T')[0],
    monto: editingGasto?.monto?.toString() || '',
    descripcion: editingGasto?.descripcion || '',
    categoria: editingGasto?.categoria || '',
    subcategoria: editingGasto?.subcategoria || '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { createGasto, updateGasto } = useGastos();

  const isEditing = !!editingGasto;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const gastoData = {
        fecha: formData.fecha,
        monto: parseFloat(formData.monto),
        descripcion: formData.descripcion,
        categoria: formData.categoria,
        subcategoria: formData.subcategoria || null,
      };

      const { error } = isEditing
        ? await updateGasto(editingGasto.id, gastoData)
        : await createGasto({ ...gastoData, id_usuario: '' });

      if (error) {
        setError(error);
      } else {
        // Resetear formulario y cerrar modal
        setFormData({
          fecha: new Date().toISOString().split('T')[0],
          monto: '',
          descripcion: '',
          categoria: '',
          subcategoria: '',
        });
        onClose();
      }
    } catch (err) {
      setError(`Error inesperado al ${isEditing ? 'actualizar' : 'crear'} el gasto`);
    } finally {
      setLoading(false);
    }
  };

  // Resetear formulario cuando se abre/cierra el modal
  React.useEffect(() => {
    if (isOpen) {
      if (editingGasto) {
        setFormData({
          fecha: editingGasto.fecha,
          monto: editingGasto.monto.toString(),
          descripcion: editingGasto.descripcion,
          categoria: editingGasto.categoria,
          subcategoria: editingGasto.subcategoria || '',
        });
      } else {
        setFormData({
          fecha: new Date().toISOString().split('T')[0],
          monto: '',
          descripcion: '',
          categoria: '',
          subcategoria: '',
        });
      }
      setError('');
    }
  }, [isOpen, editingGasto]);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            {isEditing ? (
              <Edit className="w-6 h-6 text-indigo-600" />
            ) : (
              <Save className="w-6 h-6 text-indigo-600" />
            )}
            <h2 className="text-xl font-bold text-gray-900">
              {isEditing ? 'Editar Gasto Operativo' : 'Agregar Gasto Operativo'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}

          <div>
            <label htmlFor="fecha" className="block text-sm font-medium text-gray-700 mb-2">
              Fecha
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                id="fecha"
                name="fecha"
                type="date"
                value={formData.fecha}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="monto" className="block text-sm font-medium text-gray-700 mb-2">
              Monto (MXN)
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                id="monto"
                name="monto"
                type="number"
                step="0.01"
                min="0"
                value={formData.monto}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
                placeholder="0.00"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="categoria" className="block text-sm font-medium text-gray-700 mb-2">
              Categoría
            </label>
            <div className="relative">
              <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select
                id="categoria"
                name="categoria"
                value={formData.categoria}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors appearance-none bg-white"
                required
              >
                <option value="">Selecciona una categoría</option>
                {CATEGORIAS.map((categoria) => (
                  <option key={categoria} value={categoria}>
                    {categoria}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="descripcion" className="block text-sm font-medium text-gray-700 mb-2">
              Descripción
            </label>
            <div className="relative">
              <FileText className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <textarea
                id="descripcion"
                name="descripcion"
                value={formData.descripcion}
                onChange={handleChange}
                rows={3}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors resize-none"
                placeholder="Describe el gasto..."
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="subcategoria" className="block text-sm font-medium text-gray-700 mb-2">
              Subcategoría <span className="text-gray-400">(Opcional)</span>
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                id="subcategoria"
                name="subcategoria"
                type="text"
                value={formData.subcategoria}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
                placeholder="Ej: Nombre del proveedor, empleado..."
              />
            </div>
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors font-medium"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-indigo-600 text-white px-4 py-3 rounded-lg hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                <>
                  <Save className="w-5 h-5 mr-2" />
                  {isEditing ? 'Actualizar Gasto' : 'Guardar Gasto'}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}