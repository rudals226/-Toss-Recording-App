import { create } from "zustand";
import { persist } from "zustand/middleware";
import { nanoid } from "nanoid";
import { format } from "date-fns";
import type { MealEntry } from "@/types";

interface MealStore {
  meals: MealEntry[];
  addMeal: (data: Omit<MealEntry, "id">) => void;
  removeMeal: (id: string) => void;
  getMealsByDate: (date: string) => MealEntry[];
  getTodayCalories: () => number;
  importMeals: (meals: MealEntry[]) => void;
}

export const useMealStore = create<MealStore>()(
  persist(
    (set, get) => ({
      meals: [],

      addMeal: (data) => {
        const newMeal: MealEntry = { id: nanoid(), ...data };
        set((state) => ({ meals: [newMeal, ...state.meals] }));
      },

      removeMeal: (id) => {
        set((state) => ({ meals: state.meals.filter((m) => m.id !== id) }));
      },

      getMealsByDate: (date) => {
        return get()
          .meals.filter((m) => m.timestamp.startsWith(date))
          .sort(
            (a, b) =>
              new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
          );
      },

      getTodayCalories: () => {
        const today = format(new Date(), "yyyy-MM-dd");
        return get()
          .meals.filter((m) => m.timestamp.startsWith(today))
          .reduce((sum, m) => sum + (m.calories ?? 0), 0);
      },

      importMeals: (meals) => {
        set({ meals });
      },
    }),
    {
      name: "toss-diet-meals",
    }
  )
);
