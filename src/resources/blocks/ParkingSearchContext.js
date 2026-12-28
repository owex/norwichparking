'use client'

import { createContext, useContext, useState } from 'react'
const ParkingSearchContext = createContext(null)

export function ParkingSearchProvider({ initialQuery, children }) {
  const [query, setQuery] = useState(initialQuery)
  return <ParkingSearchContext.Provider value={{ query, setQuery }}>{children}</ParkingSearchContext.Provider>
}

export function useParkingSearch() {
  return useContext(ParkingSearchContext)
}
