'use client'

import { useSyncExternalStore } from 'react'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { BookingEntityKind } from '../constants/bookingEntityTypes'

const emptySubscribe = () => () => {}

export function useCartHydrated(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )
}

export interface CartBookingItem {
  uid: string
  kind: BookingEntityKind
  entityId: number
  title: string
  categoryLabel?: string
  imageUrl?: string | null
  unitPrice: number
  currency: string
  totalPersons: number
  selectedDate?: string
  selectedTime?: string
}

interface AddCartItemInput {
  kind: BookingEntityKind
  entityId: number
  title: string
  categoryLabel?: string
  imageUrl?: string | null
  unitPrice: number
  currency: string
  totalPersons?: number
  selectedDate?: string
  selectedTime?: string
}

interface BookingCartState {
  items: CartBookingItem[]
  addItem: (item: AddCartItemInput) => void
  updateItemPersons: (uid: string, totalPersons: number) => void
  removeItem: (uid: string) => void
  clearCart: () => void
}

export const useBookingCartStore = create<BookingCartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (input) =>
        set((state) => {
          const uid = `${input.kind}-${input.entityId}`
          const addedPersons = Math.max(1, input.totalPersons ?? 1)
          const existingIndex = state.items.findIndex(
            (entry) => entry.uid === uid
          )

          if (existingIndex === -1) {
            return {
              items: [
                ...state.items,
                {
                  ...input,
                  uid,
                  totalPersons: addedPersons,
                },
              ],
            }
          }

          const updated = [...state.items]
          const existing = updated[existingIndex]
          updated[existingIndex] = {
            ...existing,
            title: input.title,
            categoryLabel: input.categoryLabel ?? existing.categoryLabel,
            imageUrl: input.imageUrl ?? existing.imageUrl,
            unitPrice: input.unitPrice,
            currency: input.currency,
            totalPersons: existing.totalPersons + addedPersons,
            selectedDate: input.selectedDate || existing.selectedDate,
            selectedTime: input.selectedTime || existing.selectedTime,
          }
          return { items: updated }
        }),
      updateItemPersons: (uid, totalPersons) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.uid === uid
              ? { ...item, totalPersons: Math.max(1, totalPersons) }
              : item
          ),
        })),
      removeItem: (uid) =>
        set((state) => ({
          items: state.items.filter((item) => item.uid !== uid),
        })),
      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'spa-booking-cart',
    }
  )
)
