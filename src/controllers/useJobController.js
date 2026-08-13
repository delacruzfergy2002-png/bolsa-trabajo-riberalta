import { useState } from 'react';

export const useJobController = () => {
  const [jobs, setJobs] = useState([
    {
      id: 1,
      title: "Busco Ayudante para Quebrado",
      labor: "quebrado",
      obreroPrincipal: "Don Jacinto Vargas (Planillado)",
      beneficiadora: "Manutata SRL",
      zona: "Carretera a Cobija, Km 3",
      pago: "destajo",
      turno: "mañana",
      contacto: "72611322"
    },
    {
      id: 2,
      title: "Se necesita Ayudante de Selección",
      labor: "seleccion",
      obreroPrincipal: "Doña Carmen Rivero (Planillado)",
      beneficiadora: "Agroindustrias Riberalta SA",
      zona: "Zona Industrial Central",
      pago: "diario",
      turno: "tarde",
      contacto: "72233445"
    },
    {
      id: 3,
      title: "Ayudante para Secado en Patio",
      labor: "secado",
      obreroPrincipal: "Ramiro Choque (Planillado)",
      beneficiadora: "Beni Export SRL",
      zona: "Avenida Circunvalación",
      pago: "semanal",
      turno: "completo",
      contacto: "73344556"
    },
    {
      id: 4,
      title: "Se requiere Quebrador con Experiencia",
      labor: "quebrado",
      obreroPrincipal: "Efraín Melgar",
      beneficiadora: "Beneficiadora El Almendral",
      zona: "Barrio San Silvestre",
      pago: "destajo",
      turno: "mañana",
      contacto: "74455667"
    },
    {
      id: 5,
      title: "Ayudantes para Selección de Almendra",
      labor: "seleccion",
      obreroPrincipal: "Sra. Rosaura Alí",
      beneficiadora: "Unibol (Unión de Beneficiadoras)",
      zona: "Carretera Guayaramerín, Km 2",
      pago: "diario",
      turno: "completo",
      contacto: "75566778"
    },
    {
      id: 6,
      title: "Personal para Secado y Volteo",
      labor: "secado",
      obreroPrincipal: "Mario Téllez",
      beneficiadora: "Empresa Castañera Vaca Diez",
      zona: "Puerto San Jose",
      pago: "semanal",
      turno: "mañana",
      contacto: "76677889"
    },
    {
      id: 7,
      title: "Busco Quebradores para Turno Extra",
      labor: "quebrado",
      obreroPrincipal: "Luis Alberto Pimentel",
      beneficiadora: "Manutata SRL",
      zona: "Carretera a Cobija, Km 4",
      pago: "destajo",
      turno: "tarde",
      contacto: "77788990"
    },
    {
      id: 8,
      title: "Se necesita Seleccionadora Rápida",
      labor: "seleccion",
      obreroPrincipal: "Lidia Morales",
      beneficiadora: "Beni Export SRL",
      zona: "Avenida Circunvalación Norte",
      pago: "diario",
      turno: "mañana",
      contacto: "78899001"
    }
  ]);

  const [filters, setFilters] = useState({
    search: '',
    labor: '',
    pago: '',
    turno: ''
  });

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  const handleAddJob = (newJob) => {
    setJobs(prev => [
      { 
        id: Date.now(), 
        ...newJob, 
        contacto: newJob.contacto || "70000000" 
      }, 
      ...prev
    ]);
    setIsModalOpen(false);
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = 
      job.title.toLowerCase().includes(filters.search.toLowerCase()) ||
      job.obreroPrincipal.toLowerCase().includes(filters.search.toLowerCase()) ||
      job.beneficiadora.toLowerCase().includes(filters.search.toLowerCase()) ||
      job.zona.toLowerCase().includes(filters.search.toLowerCase());

    const matchesLabor = filters.labor === '' || job.labor.toLowerCase() === filters.labor.toLowerCase();
    const matchesPago = filters.pago === '' || job.pago.toLowerCase() === filters.pago.toLowerCase();
    const matchesTurno = filters.turno === '' || job.turno.toLowerCase() === filters.turno.toLowerCase();

    return matchesSearch && matchesLabor && matchesPago && matchesTurno;
  });

  return {
    jobs: filteredJobs,
    filters,
    handleFilterChange,
    isModalOpen,
    setIsModalOpen,
    handleAddJob
  };
};
