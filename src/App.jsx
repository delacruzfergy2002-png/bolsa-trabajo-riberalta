import React, { useState, useEffect } from 'react';
import { JobPortalView } from './views/JobPortalView';

export function App() {
  const [currentUserRole, setCurrentUserRole] = useState(() => {
    // 1. Intentar obtener el rol desde la URL al cargar
    const queryParams = new URLSearchParams(window.location.search);
    const roleFromUrl = queryParams.get('role');
    
    // 2. Si existe un parámetro 'role' en la URL, lo priorizamos
    if (roleFromUrl) {
      localStorage.setItem('castana_current_user_role', roleFromUrl);
      return roleFromUrl;
    }
    
    // 3. CAMBIO PRINCIPAL: Si no hay parámetro, asignamos 'postulante' por defecto
    // en lugar de dejarlo como null. Esto evita que aparezca el login.
    return localStorage.getItem('castana_current_user_role') || 'postulante';
  });

  const [passInput, setPassInput] = useState('');
  const [selectedRoleType, setSelectedRoleType] = useState('postulante');

  useEffect(() => {
    if (currentUserRole) {
      localStorage.setItem('castana_current_user_role', currentUserRole);
    } else {
      localStorage.removeItem('castana_current_user_role');
    }
  }, [currentUserRole]);

  // Función para cambiar de rol manualmente (útil si aún quieres permitir entrar como admin)
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    
    if (selectedRoleType === 'admin') {
      if (passInput === 'admin123') {
        setCurrentUserRole('admin');
      } else {
        alert('Contraseña de Administrador incorrecta.');
        return;
      }
    } else if (selectedRoleType === 'obrero') {
      if (passInput === 'obrero123') {
        setCurrentUserRole('obrero');
      } else {
        alert('Contraseña de Obrero incorrecta.');
        return;
      }
    } else {
      setCurrentUserRole('postulante');
    }
    
    setPassInput('');
  };

  const handleLogout = () => {
    setCurrentUserRole(null); // Esto recargará la app y, gracias a la lógica inicial, volverá a entrar como 'postulante'
    setPassInput('');
    localStorage.removeItem('castana_current_user_role');
    localStorage.removeItem('castana_current_tab');
    window.history.replaceState({}, document.title, window.location.pathname);
  };

  // NOTA: Como ahora currentUserRole siempre tiene un valor por defecto ('postulante'),
  // el formulario de login solo se mostrará si decides crear un botón para 'Cambiar a Admin'.
  // Si deseas mantener el login de admin disponible, podrías añadir un estado "showLogin".
  
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      
      {/* Barra superior de control */}
      <div className="bg-emerald-950 text-white px-4 py-2 flex justify-between items-center text-xs border-b border-emerald-900">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-emerald-200">CastañaWork</span>
          <span className="bg-emerald-900 text-emerald-300 px-2 py-0.5 rounded-full uppercase font-bold text-[10px]">
            {currentUserRole === 'postulante' ? 'Modo Público' : `Rol: ${currentUserRole}`}
          </span>
        </div>

        {currentUserRole !== 'postulante' && (
          <button 
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-lg font-bold transition"
          >
            Cerrar Sesión ⎋
          </button>
        )}
      </div>

      <div className="flex-1">
        {/* El componente JobPortalView recibe el rol y ajusta su UI */}
        <JobPortalView fixedRole={currentUserRole} />
      </div>
    </div>
  );
}

export default App;