import { useState } from 'react';
import { initialUserData } from '../models/userModel';

export const useUserController = () => {
  const [user] = useState(initialUserData);
  const [activeTab, setActiveTab] = useState('historial'); // 'historial' o 'certificados'

  return {
    user,
    activeTab,
    setActiveTab
  };
};