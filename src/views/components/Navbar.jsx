import React from 'react';

export const Navbar = () => {
  // Detectar si estamos en el entorno local de desarrollo o en Vercel
  const esEntornoLocal = typeof window !== 'undefined' && 
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

  return (
    <nav className="bg-emerald-900 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <div className="flex items-center gap-2">
        <h1 className="font-bold text-lg tracking-wide">Zafra Riberalta BO</h1>
      </div>

      <div className="flex items-center gap-4">
        <button className="text-sm font-semibold hover:text-emerald-200 transition">
          Empleos
        </button>

        {/* El apartado "Mi Historial" solo se muestra en local */}
        {esEntornoLocal && (
          <button className="text-sm font-semibold hover:text-emerald-200 transition">
            Mi Historial
          </button>
        )}
      </div>
    </nav>
  );
};