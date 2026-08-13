import React, { useState } from 'react';

export const NewJobModal = ({ isOpen, onClose, onAdd }) => {
  const [form, setForm] = useState({
    title: '',
    obreroPrincipal: '',
    beneficiadora: 'Manutata S.R.L.',
    labor: 'quebrado',
    pago: 'destajo',
    turno: 'mañana',
    zona: 'Carretera a Cobija, Km 3',
    contacto: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.obreroPrincipal || !form.contacto) {
      alert('Por favor complete los campos obligatorios.');
      return;
    }
    onAdd(form);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl space-y-4 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center border-b pb-3">
          <h3 className="font-bold text-slate-800 text-base">Publicar Solicitud de Ayudante</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="text-xs font-bold text-slate-600">Título del Anuncio</label>
            <input 
              type="text" 
              placeholder="Ej. Busco Ayudante para Quebrado Urgente"
              value={form.title}
              onChange={e => setForm({...form, title: e.target.value})}
              className="w-full p-2.5 border rounded-xl text-sm mt-1 focus:ring-2 focus:ring-emerald-600 outline-none"
              required
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-600">Nombre del Obrero (Planillado)</label>
            <input 
              type="text" 
              placeholder="Ej. Don Jacinto Vargas (Planillado)"
              value={form.obreroPrincipal}
              onChange={e => setForm({...form, obreroPrincipal: e.target.value})}
              className="w-full p-2.5 border rounded-xl text-sm mt-1 focus:ring-2 focus:ring-emerald-600 outline-none"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-600">Beneficiadora</label>
              <select 
                value={form.beneficiadora}
                onChange={e => setForm({...form, beneficiadora: e.target.value})}
                className="w-full p-2.5 border rounded-xl text-sm mt-1 bg-white"
              >
                <option value="Manutata S.R.L.">Manutata S.R.L.</option>
                <option value="Agroindustrias Riberalta S.A.">Agroindustrias Riberalta S.A.</option>
                <option value="Beni Export S.R.L.">Beni Export S.R.L.</option>
                <option value="Castaña Amazónica SRL (CASA)">Castaña Amazónica SRL (CASA)</option>
                <option value="Beneficiadora El Progreso">Beneficiadora El Progreso</option>
                <option value="Procesadora La Flor de la Almendra">Procesadora La Flor de la Almendra</option>
                <option value="Bolinter S.R.L.">Bolinter S.R.L.</option>
                <option value="Agro Amazónica Beni">Agro Amazónica Beni</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-600">Labor</label>
              <select 
                value={form.labor}
                onChange={e => setForm({...form, labor: e.target.value})}
                className="w-full p-2.5 border rounded-xl text-sm mt-1 bg-white"
              >
                <option value="quebrado">Quebrado</option>
                <option value="seleccion">Selección</option>
                <option value="secado">Secado</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-600">Pago</label>
              <select 
                value={form.pago}
                onChange={e => setForm({...form, pago: e.target.value})}
                className="w-full p-2.5 border rounded-xl text-sm mt-1 bg-white"
              >
                <option value="destajo">Destajo</option>
                <option value="diario">Diario</option>
                <option value="semanal">Semanal</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-600">Turno</label>
              <select 
                value={form.turno}
                onChange={e => setForm({...form, turno: e.target.value})}
                className="w-full p-2.5 border rounded-xl text-sm mt-1 bg-white"
              >
                <option value="mañana">Mañana</option>
                <option value="tarde">Tarde</option>
                <option value="completo">Completo</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-600">Celular / WhatsApp</label>
              <input 
                type="text" 
                placeholder="70000000"
                value={form.contacto}
                onChange={e => setForm({...form, contacto: e.target.value})}
                className="w-full p-2.5 border rounded-xl text-sm mt-1 outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-600">Zona / Dirección</label>
            <input 
              type="text" 
              placeholder="Ej. Carretera a Cobija, Km 3"
              value={form.zona}
              onChange={e => setForm({...form, zona: e.target.value})}
              className="w-full p-2.5 border rounded-xl text-sm mt-1 outline-none"
            />
          </div>

          <div className="pt-3 flex justify-end space-x-2">
            <button type="button" onClick={onClose} className="px-4 py-2 border rounded-xl text-sm text-slate-600 hover:bg-slate-50">Cancelar</button>
            <button type="submit" className="px-4 py-2 bg-emerald-700 text-white rounded-xl text-sm font-bold hover:bg-emerald-800">Publicar Solicitud</button>
          </div>
        </form>
      </div>
    </div>
  );
};