import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const UiContext = createContext(null);

export function UiProvider({ children }) {
  const [pledgeOpen, setPledgeOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [storiesOpen, setStoriesOpen] = useState(false);
  const [bookingPreset, setBookingPreset] = useState({});

  const openPledge = useCallback(() => setPledgeOpen(true), []);
  const closePledge = useCallback(() => setPledgeOpen(false), []);
  const openStories = useCallback(() => setStoriesOpen(true), []);
  const closeStories = useCallback(() => setStoriesOpen(false), []);

  const openBooking = useCallback((preset = {}) => {
    setBookingPreset(preset);
    setBookingOpen(true);
  }, []);
  const closeBooking = useCallback(() => {
    setBookingOpen(false);
    setBookingPreset({});
  }, []);

  const value = useMemo(
    () => ({
      pledgeOpen,
      bookingOpen,
      storiesOpen,
      bookingPreset,
      openPledge,
      closePledge,
      openBooking,
      closeBooking,
      openStories,
      closeStories,
    }),
    [
      pledgeOpen,
      bookingOpen,
      storiesOpen,
      bookingPreset,
      openPledge,
      closePledge,
      openBooking,
      closeBooking,
      openStories,
      closeStories,
    ],
  );

  return <UiContext.Provider value={value}>{children}</UiContext.Provider>;
}

export function useUi() {
  const ctx = useContext(UiContext);
  if (!ctx) throw new Error('useUi must be used within UiProvider');
  return ctx;
}
