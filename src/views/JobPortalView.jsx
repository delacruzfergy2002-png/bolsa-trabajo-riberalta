import React, { useState, useEffect } from 'react';
import { useJobController } from '../controllers/useJobController'; 

export const JobPortalView = ({ fixedRole }) => {
  const {
    jobs,
    filters,
    handleFilterChange,
  } = useJobController();

  const [userRole, setUserRole] = useState(() => {
    // Detectar automáticamente si viene el rol por parámetro en la URL (ej: ?role=postulante)
    const queryParams = new URLSearchParams(window.location.search);
    const roleFromUrl = queryParams.get('role');

    if (roleFromUrl) {
      localStorage.setItem('castana_user_role', roleFromUrl);
      return roleFromUrl;
    }

    return fixedRole || localStorage.getItem('castana_user_role') || 'postulante';
  });

  useEffect(() => {
    const queryParams = new URLSearchParams(window.location.search);
    const roleFromUrl = queryParams.get('role');
    const activeRole = roleFromUrl || fixedRole;

    if (activeRole) {
      setUserRole(activeRole);
      localStorage.setItem('castana_user_role', activeRole);
    }
  }, [fixedRole]);

  const isAdmin = userRole === 'admin';
  const isObrero = userRole === 'obrero';
  const isPostulante = userRole === 'postulante';

  const [currentTab, setCurrentTab] = useState(() => {
    return localStorage.getItem('castana_current_tab') || 'empleos';
  });

  useEffect(() => {
    localStorage.setItem('castana_current_tab', currentTab);
  }, [currentTab]);

  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [flippedCards, setFlippedCards] = useState({});
  
  const [allJobs, setAllJobs] = useState(() => {
    const savedLocalJobs = localStorage.getItem('castana_all_jobs');
    if (savedLocalJobs) {
      try { return JSON.parse(savedLocalJobs); } catch (e) { return []; }
    }
    return [];
  });

  const [editingJobId, setEditingJobId] = useState(null);

  useEffect(() => {
    if (jobs && jobs.length > 0) {
      setAllJobs(prevJobs => {
        const existingIds = new Set(prevJobs.map(j => j.id));
        const newItems = jobs.filter(j => !existingIds.has(j.id));
        const combined = [...newItems, ...prevJobs];
        localStorage.setItem('castana_all_jobs', JSON.stringify(combined));
        return combined;
      });
    }
  }, [jobs]);

  useEffect(() => {
    if (allJobs.length > 0) {
      localStorage.setItem('castana_all_jobs', JSON.stringify(allJobs));
    }
  }, [allJobs]);

  const [candidateForm, setCandidateForm] = useState({
    nombre: '',
    telefono: '',
    experiencia: '1 a 2 temporadas',
    disponibilidad: 'Inmediata'
  });

  const [newJobForm, setNewJobForm] = useState({
    title: '',
    obreroPrincipal: '',
    beneficiadora: '',
    zona: '',
    labor: 'Quebrado',
    pago: 'Destajo',
    turno: 'Mañana',
    contacto: ''
  });

  const toggleCardInfo = (id) => {
    setFlippedCards(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleOpenApplyModal = (job) => {
    setSelectedJob(job);
    setIsApplyModalOpen(true);
  };

  const handleApplySubmit = (e) => {
    e.preventDefault();
    if (!candidateForm.nombre || !candidateForm.telefono) {
      alert('Por favor complete los campos obligatorios de Nombre y Teléfono.');
      return;
    }

    const mensaje = `Hola ${selectedJob.obreroPrincipal}, me llamo *${candidateForm.nombre}*. Estoy postulando a su oferta: *${selectedJob.title}* (${selectedJob.beneficiadora}). \n\n📋 *Detalles del postulante:*\n- Celular: ${candidateForm.telefono}\n- Experiencia: ${candidateForm.experiencia}\n- Disponibilidad: ${candidateForm.disponibilidad}`;
    
    const numeroCelularReal = selectedJob.contacto || '70000000';
    const urlWhatsApp = `https://wa.me/591${numeroCelularReal}?text=${encodeURIComponent(mensaje)}`;
    
    window.open(urlWhatsApp, '_blank');
    setIsApplyModalOpen(false);
    setCandidateForm({ nombre: '', telefono: '', experiencia: '1 a 2 temporadas', disponibilidad: 'Inmediata' });
  };

  const handleCreateJobSubmit = (e) => {
    e.preventDefault();
    if (!newJobForm.title || !newJobForm.obreroPrincipal || !newJobForm.beneficiadora) {
      alert('Por favor complete los campos obligatorios.');
      return;
    }

    let updatedJobs = [];
    if (editingJobId) {
      updatedJobs = allJobs.map(job => 
        job.id === editingJobId ? { ...job, ...newJobForm } : job
      );
      alert('¡Empleo actualizado exitosamente!');
      setEditingJobId(null);
    } else {
      const createdJob = {
        id: Date.now(),
        ...newJobForm
      };
      updatedJobs = [createdJob, ...allJobs];
      alert('¡Solicitud creada exitosamente!');
    }

    setAllJobs(updatedJobs);
    localStorage.setItem('castana_all_jobs', JSON.stringify(updatedJobs));

    setNewJobForm({
      title: '',
      obreroPrincipal: '',
      beneficiadora: '',
      zona: '',
      labor: 'Quebrado',
      pago: 'Destajo',
      turno: 'Mañana',
      contacto: ''
    });
    setCurrentTab('empleos');
  };

  const handleStartEdit = (job) => {
    setEditingJobId(job.id);
    setNewJobForm({
      title: job.title || '',
      obreroPrincipal: job.obreroPrincipal || '',
      beneficiadora: job.beneficiadora || '',
      zona: job.zona || '',
      labor: job.labor || 'Quebrado',
      pago: job.pago || 'Destajo',
      turno: job.turno || 'Mañana',
      contacto: job.contacto || ''
    });
    setCurrentTab('agregar');
  };

  const handleDeleteJob = (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este empleo de la bolsa de trabajo?')) {
      const filtered = allJobs.filter(job => job.id !== id);
      setAllJobs(filtered);
      localStorage.setItem('castana_all_jobs', JSON.stringify(filtered));
    }
  };

  const handleAcceptJob = (id) => {
    const filtered = allJobs.filter(job => job.id !== id);
    setAllJobs(filtered);
    localStorage.setItem('castana_all_jobs', JSON.stringify(filtered));
    alert('¡Solicitud aceptada y cubierta! La tarjeta se ha eliminado de la bolsa de trabajo.');
  };

  const filteredJobs = allJobs.filter((job) => {
    const matchesSearch = 
      !filters?.search || 
      (job.title && job.title.toLowerCase().includes(filters.search.toLowerCase())) ||
      (job.obreroPrincipal && job.obreroPrincipal.toLowerCase().includes(filters.search.toLowerCase())) ||
      (job.beneficiadora && job.beneficiadora.toLowerCase().includes(filters.search.toLowerCase()));

    const matchesLabor = !filters?.labor || (job.labor && job.labor.toLowerCase() === filters.labor.toLowerCase());
    const matchesPago = !filters?.pago || (job.pago && job.pago.toLowerCase() === filters.pago.toLowerCase());
    const matchesTurno = !filters?.turno || (job.turno && job.turno.toLowerCase() === filters.turno.toLowerCase());

    return matchesSearch && matchesLabor && matchesPago && matchesTurno;
  });

  return (
    <div className="min-h-screen bg-gray-50" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      <style>{`
        .perspective-container { perspective: 1000px; }
        .card-inner { position: relative; width: 100%; height: 100%; transition: transform 0.6s; transform-style: preserve-3d; }
        .card-flipped { transform: rotateY(180deg); }
        .card-front, .card-back { position: absolute; width: 100%; height: 100%; top: 0; left: 0; backface-visibility: hidden; -webkit-backface-visibility: hidden; }
        .card-back { transform: rotateY(180deg); }
      `}</style>

      {/* BARRA SUPERIOR DINÁMICA */}
      <div className="bg-emerald-900 text-white px-6 py-4 flex flex-col md:flex-row justify-between items-center shadow-md gap-4">
        <div className="flex items-center gap-3">
          <h1 className="text-lg font-bold tracking-tight cursor-pointer" onClick={() => { setEditingJobId(null); setCurrentTab('empleos'); }}>
            CastañaWork
          </h1>
        </div>
        
        <div className="flex flex-wrap gap-2 items-center">
          <button 
            onClick={() => { setEditingJobId(null); setCurrentTab('empleos'); }} 
            className={`text-sm font-medium px-3 py-1.5 rounded-lg transition ${currentTab === 'empleos' ? 'bg-emerald-800 underline' : 'hover:bg-emerald-800'}`}
          >
            Ver Empleos
          </button>

          {isAdmin && (
            <button 
              onClick={() => setCurrentTab('historial')} 
              className={`text-sm font-medium px-3 py-1.5 rounded-lg transition ${currentTab === 'historial' ? 'bg-emerald-800 underline' : 'hover:bg-emerald-800'}`}
            >
              Mis Solicitudes
            </button>
          )}
          
          {!isPostulante && (
            <button 
              onClick={() => {
                setEditingJobId(null);
                setNewJobForm({ title: '', obreroPrincipal: '', beneficiadora: '', zona: '', labor: 'Quebrado', pago: 'Destajo', turno: 'Mañana', contacto: '' });
                setCurrentTab('agregar');
              }} 
              className={`text-sm font-medium px-3 py-1.5 rounded-lg transition bg-emerald-700 border border-emerald-600 ${currentTab === 'agregar' ? 'ring-2 ring-white' : 'hover:bg-emerald-600'}`}
            >
              + Publicar Oferta
            </button>
          )}
        </div>
      </div>

      {/* VISTA 1: LISTADO DE EMPLEOS */}
      {currentTab === 'empleos' && (
        <>
          <div className="bg-white shadow-sm p-6 sticky top-0 z-40 border-b border-gray-100">
            <div className="max-w-7xl mx-auto">
              <h1 className="text-2xl font-extrabold text-emerald-900 mb-2 tracking-tight">
                {isAdmin ? 'Panel General de Administración - CastañaWork' : isObrero ? 'Panel de Obrero - CastañaWork' : 'Bolsa de Trabajo - CastañaWork'}
              </h1>
              <p className="text-sm text-gray-500 mb-5">
                {isAdmin ? 'Supervisa todas las publicaciones activas y administra la plataforma.' : isObrero ? 'Consulta las ofertas y publica tus requerimientos.' : 'Consulta las ofertas de empleo disponibles y postúlate.'}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="relative col-span-1 md:col-span-1">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                  </span>
                  <input 
                    type="text" 
                    placeholder="Buscar por obrero, beneficiadora..."
                    value={filters?.search || ''}
                    onChange={(e) => handleFilterChange && handleFilterChange('search', e.target.value)}
                    className="w-full pl-10 p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-200 focus:border-emerald-500 transition"
                  />
                </div>
                
                <select 
                  value={filters?.labor || ''} 
                  onChange={(e) => handleFilterChange && handleFilterChange('labor', e.target.value)}
                  className="p-3 border border-gray-200 rounded-lg bg-white focus:ring-2 focus:ring-emerald-200 focus:border-emerald-500 transition"
                >
                  <option value="">Todas las Labores</option>
                  <option value="quebrado">Quebrado</option>
                  <option value="seleccion">Selección</option>
                  <option value="secado">Secado</option>
                  <option value="liberar">Liberar</option>
                </select>
                
                <select 
                  value={filters?.pago || ''} 
                  onChange={(e) => handleFilterChange && handleFilterChange('pago', e.target.value)}
                  className="p-3 border border-gray-200 rounded-lg bg-white focus:ring-2 focus:ring-emerald-200 focus:border-emerald-500 transition"
                >
                  <option value="">Cualquier Pago</option>
                  <option value="destajo">Destajo</option>
                  <option value="diario">Diario</option>
                  <option value="semanal">Semanal</option>
                </select>
                
                <select 
                  value={filters?.turno || ''} 
                  onChange={(e) => handleFilterChange && handleFilterChange('turno', e.target.value)}
                  className="p-3 border border-gray-200 rounded-lg bg-white focus:ring-2 focus:ring-emerald-200 focus:border-emerald-500 transition"
                >
                  <option value="">Cualquier Turno</option>
                  <option value="mañana">Mañana</option>
                  <option value="tarde">Tarde</option>
                  <option value="completo">Completo</option>
                </select>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto p-6">
            <p className="text-sm font-semibold text-gray-600 mb-6">SOLICITUDES ACTIVAS ( {filteredJobs.length} )</p>
            
            {filteredJobs.length === 0 ? (
              <div className="bg-white p-12 rounded-2xl border border-gray-100 text-center shadow-sm">
                <p className="text-gray-500 text-lg font-medium">No se encontraron solicitudes con los filtros seleccionados.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredJobs.map((job) => {
                  const isFlipped = flippedCards[job.id];
                  let montoBsEstimado = "Bs. 80 - 120 por día";
                  const laborLower = (job.labor || '').toLowerCase();
                  const pagoLower = (job.pago || '').toLowerCase();

                  if (pagoLower.includes('destajo') || laborLower.includes('quebrado')) {
                    montoBsEstimado = "Bs. 3.50 - Bs. 5.50 por kilo";
                  } else if (laborLower.includes('seleccion')) {
                    montoBsEstimado = "Bs. 90 - Bs. 130 por día";
                  } else if (pagoLower.includes('semanal')) {
                    montoBsEstimado = "Bs. 700 - Bs. 1,000 por semana";
                  } else if (pagoLower.includes('diario')) {
                    montoBsEstimado = "Bs. 80 - Bs. 110 por día";
                  }

                  return (
                    <div key={job.id} className="perspective-container h-96">
                      <div className={`card-inner rounded-2xl shadow-sm border border-gray-100 bg-white ${isFlipped ? 'card-flipped' : ''}`}>
                        
                        {/* FRENTE DE LA TARJETA */}
                        <div className="card-front p-5 flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-start mb-2">
                              <span className="text-xs font-bold px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-full uppercase tracking-wider">
                                {job.labor}
                              </span>
                              <span className="text-xs text-gray-500 font-medium truncate max-w-[130px]">{job.zona || 'Riberalta'}</span>
                            </div>
                            
                            <h3 className="font-extrabold text-base text-gray-900 leading-tight mt-1">{job.title}</h3>
                            <p className="text-xs text-gray-700 mt-1.5">Obrero: <strong className="font-semibold text-gray-900">{job.obreroPrincipal}</strong></p>
                            <p className="text-xs text-emerald-800 font-medium mt-0.5">Empresa: {job.beneficiadora}</p>
                          </div>

                          <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
                            <div className="flex justify-between text-[11px] text-gray-600 font-medium">
                              <span>Pago: {job.pago}</span>
                              <span>Turno: {job.turno}</span>
                            </div>

                            <div className={`grid ${isObrero ? 'grid-cols-1' : 'grid-cols-2'} gap-2`}>
                              <button 
                                onClick={() => toggleCardInfo(job.id)}
                                className="bg-gray-100 text-gray-700 py-2 px-2 rounded-xl text-xs font-bold hover:bg-gray-200 transition text-center truncate"
                              >
                                ℹ️ Información
                              </button>
                              
                              {!isObrero && (
                                <button 
                                  onClick={() => handleOpenApplyModal(job)}
                                  className="bg-emerald-700 text-white py-2 px-2 rounded-xl text-xs font-bold hover:bg-emerald-800 transition shadow-sm text-center truncate"
                                >
                                  Postularme
                                </button>
                              )}
                            </div>

                            {isAdmin && (
                              <div className="grid grid-cols-3 gap-1 pt-1">
                                <button 
                                  onClick={() => handleStartEdit(job)}
                                  className="bg-amber-500 text-white py-1.5 rounded-lg text-[10px] font-bold hover:bg-amber-600 transition truncate"
                                >
                                  ✏️ Editar
                                </button>
                                <button 
                                  onClick={() => handleDeleteJob(job.id)}
                                  className="bg-red-500 text-white py-1.5 rounded-lg text-[10px] font-bold hover:bg-red-600 transition truncate"
                                >
                                  🗑️ Borrar
                                </button>
                                <button 
                                  onClick={() => handleAcceptJob(job.id)}
                                  className="bg-blue-600 text-white py-1.5 rounded-lg text-[10px] font-bold hover:bg-blue-700 transition truncate"
                                >
                                  ✓ Cubrir
                                </button>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* DORSO DE LA TARJETA */}
                        <div className="card-back p-5 bg-emerald-900 text-white rounded-2xl flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-center mb-2">
                              <span className="text-xs font-bold px-3 py-1 bg-emerald-800 text-emerald-200 rounded-full uppercase tracking-wider">
                                Pago Estimado
                              </span>
                            </div>
                            
                            <div className="mt-2 bg-emerald-950/80 p-3 rounded-xl border border-emerald-700 text-center">
                              <p className="text-base font-black text-white">{montoBsEstimado}</p>
                            </div>

                            <div className="mt-2 space-y-1 text-xs text-emerald-200">
                              <p>📍 <strong>Planta:</strong> {job.zona || 'Riberalta'}</p>
                              <p>🏭 <strong>Empresa:</strong> {job.beneficiadora}</p>
                              {job.contacto && <p>📞 <strong>Contacto:</strong> {job.contacto}</p>}
                            </div>
                          </div>

                          <div className={`pt-3 border-t border-emerald-800 grid ${isObrero ? 'grid-cols-1' : 'grid-cols-2'} gap-2`}>
                            <button 
                              onClick={() => toggleCardInfo(job.id)}
                              className="bg-emerald-800 text-emerald-100 py-2 px-2 rounded-xl text-xs font-bold hover:bg-emerald-700 transition text-center truncate"
                            >
                              ← Volver
                            </button>

                            {!isObrero && (
                              <button 
                                onClick={() => handleOpenApplyModal(job)}
                                className="bg-white text-emerald-900 py-2 px-2 rounded-xl text-xs font-bold hover:bg-emerald-50 transition shadow text-center truncate"
                              >
                                Postularme
                              </button>
                            )}
                          </div>
                        </div>

                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </>
      )}

      {/* VISTA 2: GESTIÓN DE SOLICITUDES (SOLO ADMIN) */}
      {isAdmin && currentTab === 'historial' && (
        <div className="max-w-4xl mx-auto p-6">
          <h2 className="text-2xl font-extrabold text-emerald-950 mb-2">
            Panel de Administración de Solicitudes
          </h2>
          <p className="text-gray-600 mb-6">Administra, edita o da de baja las ofertas de empleo creadas.</p>

          {allJobs.length === 0 ? (
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
              <p className="text-gray-500 mb-4">Aún no hay solicitudes registradas.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {allJobs.map((job) => (
                <div key={job.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <span className="text-xs font-bold px-2.5 py-0.5 bg-emerald-50 text-emerald-700 rounded-full uppercase">
                      {job.labor}
                    </span>
                    <h3 className="font-bold text-lg text-gray-900 mt-1">{job.title}</h3>
                    <p className="text-sm text-gray-600">Empresa: {job.beneficiadora} | Turno: {job.turno} | Obrero: {job.obreroPrincipal}</p>
                  </div>
                  
                  <div className="flex gap-2 w-full sm:w-auto justify-end">
                    <button 
                      onClick={() => handleStartEdit(job)}
                      className="bg-amber-500 text-white px-3 py-2 rounded-xl text-xs font-bold hover:bg-amber-600 transition"
                    >
                      ✏️ Editar
                    </button>
                    <button 
                      onClick={() => handleDeleteJob(job.id)}
                      className="bg-red-500 text-white px-3 py-2 rounded-xl text-xs font-bold hover:bg-red-600 transition"
                    >
                      🗑️ Eliminar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* VISTA 3: AGREGAR O EDITAR SOLICITUD */}
      {currentTab === 'agregar' && (
        <div className="max-w-2xl mx-auto p-6">
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <h2 className="text-2xl font-extrabold text-emerald-950 mb-2">
              {editingJobId ? 'Editar Solicitud de Empleo' : 'Publicar Nueva Oferta de Trabajo'}
            </h2>
            <p className="text-sm text-gray-600 mb-6">
              Complete los campos necesarios para que los postulantes puedan ver la vacante y comunicarse por WhatsApp.
            </p>

            <form onSubmit={handleCreateJobSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-900">Título del Anuncio *</label>
                <input 
                  type="text" 
                  required
                  placeholder="Ej. Busco Ayudante para Quebrado"
                  className="w-full mt-1 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-200 focus:border-emerald-500"
                  value={newJobForm.title}
                  onChange={(e) => setNewJobForm({...newJobForm, title: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-900">Nombre del Obrero / Planillero *</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Ej. Don Jacinto Vargas"
                    className="w-full mt-1 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-200 focus:border-emerald-500"
                    value={newJobForm.obreroPrincipal}
                    onChange={(e) => setNewJobForm({...newJobForm, obreroPrincipal: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900">Empresa Beneficiadora *</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Ej. Manutata SRL"
                    className="w-full mt-1 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-200 focus:border-emerald-500"
                    value={newJobForm.beneficiadora}
                    onChange={(e) => setNewJobForm({...newJobForm, beneficiadora: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-900">Labor</label>
                  <select 
                    className="w-full mt-1 p-3 border border-gray-200 rounded-xl bg-white"
                    value={newJobForm.labor}
                    onChange={(e) => setNewJobForm({...newJobForm, labor: e.target.value})}
                  >
                    <option value="Quebrado">Quebrado</option>
                    <option value="Selección">Selección</option>
                    <option value="Secado">Secado</option>
                    <option value="Liberar">Liberar</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900">Tipo de Pago</label>
                  <select 
                    className="w-full mt-1 p-3 border border-gray-200 rounded-xl bg-white"
                    value={newJobForm.pago}
                    onChange={(e) => setNewJobForm({...newJobForm, pago: e.target.value})}
                  >
                    <option value="Destajo">Destajo</option>
                    <option value="Diario">Diario</option>
                    <option value="Semanal">Semanal</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900">Turno</label>
                  <select 
                    className="w-full mt-1 p-3 border border-gray-200 rounded-xl bg-white"
                    value={newJobForm.turno}
                    onChange={(e) => setNewJobForm({...newJobForm, turno: e.target.value})}
                  >
                    <option value="Mañana">Mañana</option>
                    <option value="Tarde">Tarde</option>
                    <option value="Completo">Completo</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-900">Zona / Planta</label>
                  <input 
                    type="text" 
                    placeholder="Ej. Carretera a Cobija, Km 3"
                    className="w-full mt-1 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-200 focus:border-emerald-500"
                    value={newJobForm.zona}
                    onChange={(e) => setNewJobForm({...newJobForm, zona: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900">Celular de Contacto (WhatsApp)</label>
                  <input 
                    type="tel" 
                    placeholder="Ej. 71122334"
                    className="w-full mt-1 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-200 focus:border-emerald-500"
                    value={newJobForm.contacto}
                    onChange={(e) => setNewJobForm({...newJobForm, contacto: e.target.value})}
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-6 border-t border-gray-100">
                <button 
                  type="button"
                  onClick={() => { setEditingJobId(null); setCurrentTab('empleos'); }}
                  className="px-6 py-3 rounded-xl border border-gray-200 text-gray-700 font-semibold hover:bg-gray-50 transition"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="bg-emerald-700 text-white px-8 py-3 rounded-xl font-bold hover:bg-emerald-800 transition shadow"
                >
                  {editingJobId ? 'Guardar Cambios' : 'Publicar Solicitud'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal de Postulación */}
      {isApplyModalOpen && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl border border-gray-100">
            <h2 className="text-2xl font-extrabold text-emerald-950 mb-2">Postular al Empleo</h2>
            <p className="text-base text-gray-700 mb-6 leading-relaxed">
              {selectedJob?.title} en la beneficiadora <span className="font-bold text-emerald-900">{selectedJob?.beneficiadora}</span>.
            </p>

            <form onSubmit={handleApplySubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-900">Tu Nombre Completo *</label>
                <input 
                  type="text" 
                  required 
                  placeholder="Ej. Carlos Mendoza Choque"
                  className="w-full mt-1.5 p-3.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-200 focus:border-emerald-500"
                  value={candidateForm.nombre}
                  onChange={(e) => setCandidateForm({...candidateForm, nombre: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900">Tu Número de Celular (WhatsApp) *</label>
                <input 
                  type="tel" 
                  required 
                  placeholder="Ej. 71122334"
                  className="w-full mt-1.5 p-3.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-200 focus:border-emerald-500"
                  value={candidateForm.telefono}
                  onChange={(e) => setCandidateForm({...candidateForm, telefono: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-900">Experiencia</label>
                  <select 
                    className="w-full mt-1.5 p-3.5 border border-gray-200 rounded-xl bg-white"
                    value={candidateForm.experiencia}
                    onChange={(e) => setCandidateForm({...candidateForm, experiencia: e.target.value})}
                  >
                    <option value="Aprendiz (Sin experiencia)">Aprendiz (Sin experiencia)</option>
                    <option value="1 a 2 temporadas">1 a 2 temporadas</option>
                    <option value="Más de 3 temporadas">Más de 3 temporadas</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900">Disponibilidad</label>
                  <select 
                    className="w-full mt-1.5 p-3.5 border border-gray-200 rounded-xl bg-white"
                    value={candidateForm.disponibilidad}
                    onChange={(e) => setCandidateForm({...candidateForm, disponibilidad: e.target.value})}
                  >
                    <option value="Inmediata">Inmediata</option>
                    <option value="Desde mañana">Desde mañana</option>
                    <option value="A coordinar">A coordinar</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-6 border-t border-gray-100 mt-6">
                <button 
                  type="button"
                  onClick={() => setIsApplyModalOpen(false)}
                  className="px-6 py-3.5 rounded-xl border border-gray-200 text-gray-700 font-semibold hover:bg-gray-100"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="bg-emerald-700 text-white px-8 py-3.5 rounded-xl font-bold hover:bg-emerald-800 shadow-lg"
                >
                  Enviar por WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};