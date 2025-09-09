import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Tipos para TypeScript
export interface GastoOperativo {
  id: string;
  created_at: string;
  id_usuario: string;
  fecha: string;
  monto: number;
  descripcion: string;
  categoria: string;
  subcategoria?: string;
}

export interface Database {
  public: {
    Tables: {
      gastos_operativos: {
        Row: GastoOperativo;
        Insert: Omit<GastoOperativo, 'id' | 'created_at'>;
        Update: Partial<Omit<GastoOperativo, 'id' | 'created_at' | 'id_usuario'>>;
      };
    };
  };
}