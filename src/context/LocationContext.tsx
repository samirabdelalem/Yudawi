import React, { createContext, useContext, useState, ReactNode } from 'react';

interface LocationContextType {
  country: string;
  city: string;
  setCountry: (country: string) => void;
  setCity: (city: string) => void;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export function LocationProvider({ children }: { children: ReactNode }) {
  const [country, setCountry] = useState("Egypt");
  const [city, setCity] = useState("Cairo");

  return (
    <LocationContext.Provider value={{ country, city, setCountry, setCity }}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocationContext() {
  const context = useContext(LocationContext);
  if (context === undefined) {
    throw new Error('useLocationContext must be used within a LocationProvider');
  }
  return context;
}
