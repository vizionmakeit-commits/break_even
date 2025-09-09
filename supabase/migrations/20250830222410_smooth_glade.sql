/*
  # Crear tabla de gastos operativos

  1. Nueva Tabla
    - `gastos_operativos`
      - `id` (uuid, clave primaria)
      - `created_at` (timestamptz, zona horaria America/Mazatlan)
      - `id_usuario` (uuid, clave foránea a auth.users.id)
      - `fecha` (date, fecha del gasto)
      - `monto` (numeric, cantidad del gasto)
      - `descripcion` (text, descripción del gasto)
      - `categoria` (text, categoría del gasto)
      - `subcategoria` (text, subcategoría opcional)

  2. Seguridad
    - Habilitar RLS en tabla `gastos_operativos`
    - Política para que usuarios autenticados solo vean sus propios gastos
    - Política para que usuarios autenticados solo puedan crear sus propios gastos
    - Política para que usuarios autenticados solo puedan actualizar sus propios gastos
    - Política para que usuarios autenticados solo puedan eliminar sus propios gastos
*/

-- Crear tabla de gastos operativos
CREATE TABLE IF NOT EXISTS gastos_operativos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz DEFAULT timezone('America/Mazatlan', now()),
  id_usuario uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  fecha date NOT NULL,
  monto numeric(12,2) NOT NULL CHECK (monto > 0),
  descripcion text NOT NULL,
  categoria text NOT NULL,
  subcategoria text DEFAULT ''
);

-- Habilitar Row Level Security
ALTER TABLE gastos_operativos ENABLE ROW LEVEL SECURITY;

-- Política para SELECT: usuarios solo ven sus propios gastos
CREATE POLICY "Usuarios pueden ver sus propios gastos"
  ON gastos_operativos
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id_usuario);

-- Política para INSERT: usuarios solo pueden crear gastos para sí mismos
CREATE POLICY "Usuarios pueden crear sus propios gastos"
  ON gastos_operativos
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id_usuario);

-- Política para UPDATE: usuarios solo pueden actualizar sus propios gastos
CREATE POLICY "Usuarios pueden actualizar sus propios gastos"
  ON gastos_operativos
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id_usuario)
  WITH CHECK (auth.uid() = id_usuario);

-- Política para DELETE: usuarios solo pueden eliminar sus propios gastos
CREATE POLICY "Usuarios pueden eliminar sus propios gastos"
  ON gastos_operativos
  FOR DELETE
  TO authenticated
  USING (auth.uid() = id_usuario);

-- Crear índices para mejorar el rendimiento
CREATE INDEX IF NOT EXISTS idx_gastos_operativos_usuario 
  ON gastos_operativos(id_usuario);

CREATE INDEX IF NOT EXISTS idx_gastos_operativos_fecha 
  ON gastos_operativos(fecha DESC);

CREATE INDEX IF NOT EXISTS idx_gastos_operativos_categoria 
  ON gastos_operativos(categoria);