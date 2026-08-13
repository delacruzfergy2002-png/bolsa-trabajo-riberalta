import React from 'react';
import { useUserController } from '../controllers/useUserController';

export const ProfileView = () => {
  const { user, activeTab, setActiveTab } = useUserController();

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-12">
      {/* Tarjeta de Información Personal */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 text-center">
        <div className="w-20 h-20 bg-emerald-700 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto shadow-md">
          {user.nombre.charAt(0)}
        </div>
        <h2 className="font-bold text-slate-800 mt-3 text-lg">{user.nombre}</h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">{user.laborPrincipal} • {user.telefono}</p>
      </div>

      {/* Pestañas de Historial */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="flex border-b border-slate-100">
          <button 
            onClick={() => setActiveTab('historial')}
            className={`flex-1 py-3.5 text-xs sm:text-sm font-bold transition ${activeTab === 'historial' ? 'text-emerald-700 border-b-2 border-emerald-700 bg-slate-50' : 'text-slate-400 hover:text-slate-600'}`}
          >
            Historial de Zafra
          </button>
          <button 
            onClick={() => setActiveTab('certificados')}
            className={`flex-1 py-3.5 text-xs sm:text-sm font-bold transition ${activeTab === 'certificados' ? 'text-emerald-700 border-b-2 border-emerald-700 bg-slate-50' : 'text-slate-400 hover:text-slate-600'}`}
          >
            Constancias / Avales
          </button>
        </div>

        <div className="p-6">
          {activeTab === 'historial' ? (
            <div className="space-y-3">
              {user.historial.map(item => (
                <div key={item.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-sm text-slate-800">{item.beneficiadora}</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Labor: {item.labor} ({item.temporada})</p>
                  </div>
                  <span className="text-xs bg-green-100 text-green-800 px-3 py-1 rounded-full font-bold">
                    {item.estado}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 text-xs sm:text-sm text-slate-400">
              <p>No hay constancias físicas cargadas actualmente.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};