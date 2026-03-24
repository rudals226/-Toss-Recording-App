import { create } from "zustand";
import { persist } from "zustand/middleware";
import { nanoid } from "nanoid";
import { format, subDays } from "date-fns";
import type { WeightEntry } from "@/types";

interface WeightStore {
  entries: WeightEntry[];
  addEntry: (data: Omit<WeightEntry, "id">) => void;
  updateEntry: (id: string, weight: number) => void;
  removeEntry: (id: string) => void;
  getEntryByDate: (date: string) => WeightEntry | undefined;
  getLatest: () => WeightEntry | undefined;
  getLast30Days: () => WeightEntry[];
  importEntries: (entries: WeightEntry[]) => void;
}

export const useWeightStore = create<WeightStore>()(
  persist(
    (set, get) => ({
      entries: [],

      addEntry: (data) => {
        const existing = get().entries.find((e) => e.date === data.date);
        if (existing) {
          set((state) => ({
            entries: state.entries.map((e) =>
              e.id === existing.id ? { ...e, weight: data.weight } : e
            ),
          }));
        } else {
          const newEntry: WeightEntry = { id: nanoid(), ...data };
          set((state) => ({ entries: [newEntry, ...state.entries] }));
        }
      },

      updateEntry: (id, weight) => {
        set((state) => ({
          entries: state.entries.map((e) =>
            e.id === id ? { ...e, weight } : e
          ),
        }));
      },

      removeEntry: (id) => {
        set((state) => ({ entries: state.entries.filter((e) => e.id !== id) }));
      },

      getEntryByDate: (date) => {
        return get().entries.find((e) => e.date === date);
      },

      getLatest: () => {
        const sorted = [...get().entries].sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
        );
        return sorted[0];
      },

      getLast30Days: () => {
        const today = new Date();
        const days: WeightEntry[] = [];
        const entryMap = new Map(get().entries.map((e) => [e.date, e]));

        for (let i = 29; i >= 0; i--) {
          const date = format(subDays(today, i), "yyyy-MM-dd");
          const entry = entryMap.get(date);
          if (entry) days.push(entry);
        }
        return days;
      },

      importEntries: (entries) => {
        set({ entries });
      },
    }),
    {
      name: "toss-diet-weights",
    }
  )
);
