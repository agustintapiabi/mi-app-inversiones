import { create } from 'zustand'

interface CurrencyState {
    currency: 'USD' | 'ARS'
    setCurrency: (c: 'USD' | 'ARS') => void
}

export const useCurrencyStore = create<CurrencyState>((set) => ({
    currency: 'USD',
    setCurrency: (currency) => set({ currency }),
}))
