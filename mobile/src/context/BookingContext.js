import React, { createContext, useContext, useState } from 'react';

const BookingContext = createContext();

export function BookingProvider({ children }) {
  const [currentBooking, setCurrentBooking] = useState(null);
  return <BookingContext.Provider value={{ currentBooking, setCurrentBooking }}>{children}</BookingContext.Provider>;
}

export const useBooking = () => useContext(BookingContext);
