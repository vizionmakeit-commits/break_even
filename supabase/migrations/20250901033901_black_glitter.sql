/*
  # Funciones RPC para Métricas Financieras

  1. Nuevas Funciones
    - `get_venta_bruta_total(start_date, end_date)` - Calcula el total de ventas brutas en un período
    - `get_cmv_total(start_date, end_date)` - Calcula el Costo de Mercancía Vendida total en un período

  2. Propósito
    - Optimizar consultas de métricas financieras
    - Centralizar lógica de cálculo en la base de datos
    - Mejorar rendimiento de consultas complejas

  3. Parámetros
    - `start_date`: Fecha de inicio del período (formato: YYYY-MM-DD)
    - `end_date`: Fecha de fin del período (formato: YYYY-MM-DD)

  4. Retorno
    - Ambas funciones retornan `numeric` con el total calculado
    - Usan COALESCE para manejar valores NULL y retornar 0 si no hay datos
*/

-- Función para calcular Venta Bruta Total
CREATE OR REPLACE FUNCTION get_venta_bruta_total(start_date date, end_date date)
RETURNS numeric AS $$
BEGIN
  RETURN (
    SELECT COALESCE(SUM(precio_total_venta), 0)
    FROM public.ventas
    WHERE timestamp >= start_date AND timestamp <= end_date
  );
END;
$$ LANGUAGE plpgsql;

-- Función para calcular CMV (Costo de Mercancía Vendida) Total
CREATE OR REPLACE FUNCTION get_cmv_total(start_date date, end_date date)
RETURNS numeric AS $$
BEGIN
  RETURN (
    SELECT COALESCE(SUM(costo_transaccion), 0)
    FROM public.transacciones
    WHERE id_venta IS NOT NULL
    AND timestamp >= start_date AND timestamp <= end_date
  );
END;
$$ LANGUAGE plpgsql;