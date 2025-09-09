import React from 'react';
import { NavLink } from 'react-router-dom';
import { Receipt, BarChart3, DollarSign, Settings, Home } from 'lucide-react';

const navigation = [
  {
    name: 'Dashboard',
    href: '/',
    icon: Home,
  },
  {
    name: 'Gastos Operativos',
    href: '/gastos',
    icon: Receipt,
  },
  {
    name: 'Reportes',
    href: '/reportes',
    icon: BarChart3,
  },
  {
    name: 'Punto de Equilibrio',
    href: '/punto-equilibrio',
    icon: DollarSign,
  },
  {
    name: 'Configuración',
    href: '/configuracion',
    icon: Settings,
  },
];

export function Sidebar() {
  return (
    <div className="w-64 bg-gray-900 min-h-screen">
      <nav className="mt-8 px-4">
        <ul className="space-y-2">
          {navigation.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.href}
                className={({ isActive }) =>
                  `group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    isActive
                      ? 'bg-indigo-600 text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`
                }
              >
                <item.icon className="mr-3 h-5 w-5" />
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}