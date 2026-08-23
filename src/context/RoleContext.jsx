import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const STORAGE_KEY = 'johar-jharkhand-role';
const RoleContext = createContext(null);

function readStoredRole() {
  if (typeof window === 'undefined') return null;
  const value = window.localStorage.getItem(STORAGE_KEY);
  return value === 'visitor' || value === 'artisan' ? value : null;
}

export function RoleProvider({ children }) {
  const [role, setRoleState] = useState(readStoredRole);

  const setRole = useCallback((next) => {
    if (next !== 'visitor' && next !== 'artisan') return;
    window.localStorage.setItem(STORAGE_KEY, next);
    setRoleState(next);
  }, []);

  const needsOnboarding = !role;

  const value = useMemo(
    () => ({ role, setRole, needsOnboarding }),
    [role, setRole, needsOnboarding],
  );

  return <RoleContext.Provider value={value}>{children}</RoleContext.Provider>;
}

export function useRole() {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error('useRole must be used within RoleProvider');
  return ctx;
}
