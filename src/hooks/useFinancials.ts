import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

interface UseFinancialsParams {
  startDate: string;
  endDate: string;
}

interface FinancialMetrics {
  totalVentas: number;
  totalCMV: number;
  isLoading: boolean;
  error: string | null;
}

export function useFinancials({ startDate, endDate }: UseFinancialsParams): FinancialMetrics {
  const [totalVentas, setTotalVentas] = useState<number>(0);
  const [totalCMV, setTotalCMV] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFinancials = async () => {
      setIsLoading(true);
      setError(null);

      try {
        // Llamar ambas funciones RPC simultáneamente
        const [ventasResult, cmvResult] = await Promise.all([
          supabase.rpc('get_venta_bruta_total', {
            start_date: startDate,
            end_date: endDate
          }),
          supabase.rpc('get_cmv_total', {
            start_date: startDate,
            end_date: endDate
          })
        ]);

        if (ventasResult.error) throw ventasResult.error;
        if (cmvResult.error) throw cmvResult.error;

        setTotalVentas(ventasResult.data || 0);
        setTotalCMV(cmvResult.data || 0);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error al obtener métricas financieras');
      } finally {
        setIsLoading(false);
      }
    };

    if (startDate && endDate) {
      fetchFinancials();
    }
  }, [startDate, endDate]);

  return {
    totalVentas,
    totalCMV,
    isLoading,
    error,
  };
}