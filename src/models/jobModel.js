const STORAGE_KEY = 'zafra_ayudantes_jobs';

export const initialJobs = [
  {
    id: 1,
    title: "Busco Ayudante para Quebrado",
    obreroPrincipal: "Don Jacinto Vargas (Planillado)",
    beneficiadora: "Manutata S.R.L.",
    labor: "quebrado",
    pago: "destajo",
    turno: "mañana",
    zona: "Carretera a Cobija, Km 3",
    contacto: "70000001"
  },
  {
    id: 2,
    title: "Se necesita Ayudante de Selección",
    obreroPrincipal: "Doña Carmen Rivero (Planillada)",
    beneficiadora: "Agroindustrias Riberalta S.A.",
    labor: "seleccion",
    pago: "diario",
    turno: "tarde",
    zona: "Zona Industrial Central",
    contacto: "70000002"
  },
  {
    id: 3,
    title: "Ayudante para Secado en Patio",
    obreroPrincipal: "Ramiro Choque (Planillado)",
    beneficiadora: "Beni Export S.R.L.",
    labor: "secado",
    pago: "semanal",
    turno: "completo",
    zona: "Avenida Circunvalación",
    contacto: "70000003"
  },
  {
    id: 4,
    title: "Busco Familiar/Ayudante para Quebrado",
    obreroPrincipal: "Efraín Mamani (Planillado)",
    beneficiadora: "Castaña Amazónica SRL (CASA)",
    labor: "quebrado",
    pago: "destajo",
    turno: "mañana",
    zona: "Barrio San José",
    contacto: "70000004"
  },
  {
    id: 5,
    title: "Busco Ayudante de Selección Nocturna",
    obreroPrincipal: "Sandro Benjumea (Planillado)",
    beneficiadora: "Beneficiadora El Progreso",
    labor: "seleccion",
    pago: "diario",
    turno: "completo",
    zona: "Carretera a Guayaramerín",
    contacto: "70000005"
  },
  {
    id: 6,
    title: "Necesito Ayudante para Quebrado Rápido",
    obreroPrincipal: "Marcos Ticona (Planillado)",
    beneficiadora: "Procesadora La Flor de la Almendra",
    labor: "quebrado",
    pago: "destajo",
    turno: "mañana",
    zona: "Zona Petrolera",
    contacto: "70000006"
  },
  {
    id: 7,
    title: "Busco Apoyo en Selección y Limpieza",
    obreroPrincipal: "Lucía Paredes (Planillada)",
    beneficiadora: "Bolinter S.R.L.",
    labor: "seleccion",
    pago: "semanal",
    turno: "tarde",
    zona: "Carretera a Cobija, Km 5",
    contacto: "70000007"
  },
  {
    id: 8,
    title: "Ayudante para Volteo y Secado",
    obreroPrincipal: "Esteban Yalily (Planillado)",
    beneficiadora: "Agro Amazónica Beni",
    labor: "secado",
    pago: "diario",
    turno: "completo",
    zona: "Barrio Villa Skira",
    contacto: "70000008"
  }
];

export const getStoredJobs = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialJobs));
    return initialJobs;
  }
  return JSON.parse(data);
};

export const saveJob = (newJob) => {
  const currentJobs = getStoredJobs();
  const jobWithId = { ...newJob, id: Date.now() };
  const updatedJobs = [jobWithId, ...currentJobs];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedJobs));
  return updatedJobs;
};

export const filterJobs = (jobs, filters) => {
  return jobs.filter(job => {
    const matchLabor = filters.labor ? job.labor === filters.labor : true;
    const matchPago = filters.pago ? job.pago === filters.pago : true;
    const matchTurno = filters.turno ? job.turno === filters.turno : true;
    const matchSearch = filters.search 
      ? job.title.toLowerCase().includes(filters.search.toLowerCase()) || 
        job.obreroPrincipal.toLowerCase().includes(filters.search.toLowerCase()) ||
        job.beneficiadora.toLowerCase().includes(filters.search.toLowerCase()) ||
        job.zona.toLowerCase().includes(filters.search.toLowerCase())
      : true;
    
    return matchLabor && matchPago && matchTurno && matchSearch;
  });
};