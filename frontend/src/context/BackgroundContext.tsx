import React, { createContext, useContext, useState } from 'react';

export interface BackgroundPreset {
  id: string;
  name: string;
  category: string;
  url: string;
}

export const BACKGROUND_PRESETS: BackgroundPreset[] = [
  {
    id: 'university-library',
    name: 'Oxford Scientific Archive',
    category: 'Literature',
    url: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=2800&q=95',
  },
  {
    id: 'quantum-neural',
    name: 'Neural AI Manifold',
    category: 'Deep Learning',
    url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=2800&q=95',
  },
  {
    id: 'deep-space-observatory',
    name: 'Cosmology & Deep Space',
    category: 'Astrophysics',
    url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2800&q=95',
  },
  {
    id: 'physics-lab',
    name: 'Quantum Optics & Laser Lab',
    category: 'Physics',
    url: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=2800&q=95',
  },
  {
    id: 'scientific-biotech',
    name: 'Bioinformatics & Discovery',
    category: 'BioTech',
    url: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=2800&q=95',
  },
];

interface BackgroundContextType {
  currentPreset: BackgroundPreset;
  setPresetById: (id: string) => void;
  presets: BackgroundPreset[];
}

const BackgroundContext = createContext<BackgroundContextType | undefined>(undefined);

export const BackgroundProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPreset, setCurrentPreset] = useState<BackgroundPreset>(() => {
    const savedId = localStorage.getItem('rg_bg_preset');
    const found = BACKGROUND_PRESETS.find((p) => p.id === savedId);
    return found || BACKGROUND_PRESETS[0];
  });

  const setPresetById = (id: string) => {
    const found = BACKGROUND_PRESETS.find((p) => p.id === id);
    if (found) {
      setCurrentPreset(found);
      localStorage.setItem('rg_bg_preset', found.id);
    }
  };

  return (
    <BackgroundContext.Provider value={{ currentPreset, setPresetById, presets: BACKGROUND_PRESETS }}>
      {children}
    </BackgroundContext.Provider>
  );
};

export const useBackground = () => {
  const context = useContext(BackgroundContext);
  if (!context) throw new Error('useBackground must be used within BackgroundProvider');
  return context;
};
