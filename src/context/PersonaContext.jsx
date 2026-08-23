import { createContext, useContext, useMemo, useState } from 'react';
import { personas } from '../data/content';

const PersonaContext = createContext(null);

export function PersonaProvider({ children }) {
  const [personaId, setPersonaId] = useState(null);
  const persona = personas.find((p) => p.id === personaId) || null;

  const value = useMemo(
    () => ({ personaId, setPersonaId, persona, personas }),
    [personaId, persona],
  );

  return <PersonaContext.Provider value={value}>{children}</PersonaContext.Provider>;
}

export function usePersona() {
  const ctx = useContext(PersonaContext);
  if (!ctx) throw new Error('usePersona must be used within PersonaProvider');
  return ctx;
}

export function matchesPersona(item, personaId) {
  if (!personaId) return true;
  if (Array.isArray(item.personas)) return item.personas.includes(personaId);
  const map = {
    waterfall: ['waterfalls'],
    forest: ['wildlife', 'hills'],
    spiritual: ['temple', 'museum', 'festival'],
    art: ['art', 'dance', 'food'],
  };
  if (item.category && map[personaId]?.includes(item.category)) return true;
  return false;
}
