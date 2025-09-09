import { useState, useEffect } from 'react';
import { supabase, GastoOperativo } from '../lib/supabase';
import { useAuth } from './useAuth';

interface GastosFilters {
  search: string;
  categoria: string;
  fechaDesde: string;
  fechaHasta: string;
  montoMin: string;
  montoMax: string;
}
export function useGastos() {
  const [gastos, setGastos] = useState<GastoOperativo[]>([]);
  const [filteredGastos, setFilteredGastos] = useState<GastoOperativo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<GastosFilters>({
    search: '',
    categoria: '',
    fechaDesde: '',
    fechaHasta: '',
    montoMin: '',
    montoMax: '',
  });
  const { user } = useAuth();

  // Función para refrescar datos manualmente
  const refreshGastos = async () => {
    await fetchGastos();
  };

  // Aplicar filtros cuando cambien los gastos o filtros
  useEffect(() => {
    let filtered = [...gastos];

    // Filtro de búsqueda
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(gasto => 
        gasto.descripcion.toLowerCase().includes(searchLower) ||
        (gasto.subcategoria && gasto.subcategoria.toLowerCase().includes(searchLower))
      );
    }

    // Filtro de categoría
    if (filters.categoria) {
      filtered = filtered.filter(gasto => gasto.categoria === filters.categoria);
    }

    // Filtro de fecha desde
    if (filters.fechaDesde) {
      filtered = filtered.filter(gasto => gasto.fecha >= filters.fechaDesde);
    }

    // Filtro de fecha hasta
    if (filters.fechaHasta) {
      filtered = filtered.filter(gasto => gasto.fecha <= filters.fechaHasta);
    }

    // Filtro de monto mínimo
    if (filters.montoMin) {
      const minAmount = parseFloat(filters.montoMin);
      filtered = filtered.filter(gasto => gasto.monto >= minAmount);
    }

    // Filtro de monto máximo
    if (filters.montoMax) {
      const maxAmount = parseFloat(filters.montoMax);
      filtered = filtered.filter(gasto => gasto.monto <= maxAmount);
    }

    setFilteredGastos(filtered);
  }, [gastos, filters]);
  const fetchGastos = async () => {
    if (!user) return;
    
    setLoading(true);
    setError(null);

    try {
      const { data, error } = await supabase
        .from('gastos_operativos')
        .select('*')
        .eq('id_usuario', user.id)
        .order('fecha', { ascending: false });

      if (error) throw error;
      setGastos(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar gastos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGastos();
  }, [user]);

  const createGasto = async (gasto: Omit<GastoOperativo, 'id' | 'created_at'>) => {
    if (!user) return { error: 'Usuario no autenticado' };

    try {
      const { data, error } = await supabase
        .from('gastos_operativos')
        .insert([{ ...gasto, id_usuario: user.id }])
        .select()
        .single();

      if (error) throw error;
      
      setGastos(prev => [data, ...prev]);
      return { data, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al crear gasto';
      setError(errorMessage);
      return { error: errorMessage };
    }
  };

  const updateGasto = async (id: string, updates: Partial<Omit<GastoOperativo, 'id' | 'created_at' | 'id_usuario'>>) => {
    if (!user) return { error: 'Usuario no autenticado' };

    try {
      const { data, error } = await supabase
        .from('gastos_operativos')
        .update(updates)
        .eq('id', id)
        .eq('id_usuario', user.id)
        .select()
        .single();

      if (error) throw error;
      
      setGastos(prev => prev.map(gasto => gasto.id === id ? data : gasto));
      return { data, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al actualizar gasto';
      setError(errorMessage);
      return { error: errorMessage };
    }
  };

  const deleteGasto = async (id: string) => {
    if (!user) return { error: 'Usuario no autenticado' };

    try {
      const { error } = await supabase
        .from('gastos_operativos')
        .delete()
        .eq('id', id)
        .eq('id_usuario', user.id);

      if (error) throw error;
      
      setGastos(prev => prev.filter(gasto => gasto.id !== id));
      return { error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al eliminar gasto';
      setError(errorMessage);
      return { error: errorMessage };
    }
  };
  return {
    gastos: filteredGastos,
    allGastos: gastos,
    loading,
    error,
    filters,
    setFilters,
    createGasto,
    updateGasto,
    deleteGasto,
    refetch: fetchGastos,
    refresh: refreshGastos,
  };
}