"use client";

import { useState } from "react";
import { format, subDays, addDays } from "date-fns";
import { ko } from "date-fns/locale";
import { Plus, ChevronLeft, ChevronRight, Flame } from "lucide-react";
import { MealCard } from "@/components/meals/MealCard";
import { AddMealSheet } from "@/components/meals/AddMealSheet";
import { useMealStore } from "@/store/mealStore";

export default function MealsPage() {
  const [selectedDate, setSelectedDate] = useState(
    format(new Date(), "yyyy-MM-dd")
  );
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const { getMealsByDate, removeMeal } = useMealStore();
  const meals = getMealsByDate(selectedDate);
  const totalCalories = meals.reduce((s, m) => s + (m.calories ?? 0), 0);

  const today = format(new Date(), "yyyy-MM-dd");
  const yesterday = format(subDays(new Date(), 1), "yyyy-MM-dd");

  const goBack = () =>
    setSelectedDate(format(subDays(new Date(selectedDate), 1), "yyyy-MM-dd"));
  const goForward = () => {
    const next = format(addDays(new Date(selectedDate), 1), "yyyy-MM-dd");
    if (next <= today) setSelectedDate(next);
  };

  const displayDate =
    selectedDate === today
      ? "오늘"
      : selectedDate === yesterday
        ? "어제"
        : format(new Date(selectedDate), "M월 d일 (eee)", { locale: ko });

  return (
    <div className="min-h-screen">
      {/* 헤더 */}
      <div className="sticky top-0 bg-toss-bg z-10 px-5 pt-5 pb-3">
        <h1 className="text-[22px] font-bold text-toss-text-primary mb-3">
          식단 기록
        </h1>

        {/* 날짜 네비게이션 */}
        <div className="flex items-center justify-between bg-white rounded-2xl shadow-card px-4 py-3">
          <button
            onClick={goBack}
            className="p-1 rounded-lg text-toss-text-secondary hover:bg-toss-bg transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          <span className="text-[15px] font-bold text-toss-text-primary">
            {displayDate}
          </span>
          <button
            onClick={goForward}
            disabled={selectedDate >= today}
            className="p-1 rounded-lg text-toss-text-secondary hover:bg-toss-bg transition-colors disabled:opacity-30"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* 오늘 칼로리 요약 */}
        {totalCalories > 0 && (
          <div className="flex items-center gap-1.5 mt-2 px-1">
            <Flame size={14} className="text-orange-400" />
            <span className="text-[13px] text-toss-text-secondary">
              오늘 총{" "}
              <span className="font-bold text-orange-400">
                {totalCalories.toLocaleString()} kcal
              </span>
            </span>
          </div>
        )}
      </div>

      {/* 식사 목록 */}
      <div className="px-5 pb-6 space-y-3">
        {meals.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="text-5xl mb-3">🥗</div>
            <p className="text-[15px] font-medium text-toss-text-secondary">
              {displayDate} 식사 기록이 없어요
            </p>
            <p className="text-[13px] text-toss-text-tertiary mt-1">
              아래 버튼으로 식사를 기록해보세요
            </p>
          </div>
        ) : (
          meals.map((meal) => (
            <MealCard key={meal.id} meal={meal} onDelete={removeMeal} />
          ))
        )}
      </div>

      {/* 플로팅 추가 버튼 */}
      <button
        onClick={() => setIsSheetOpen(true)}
        className="fixed bottom-[76px] right-4 w-14 h-14 rounded-full bg-mint-500 text-white shadow-lg flex items-center justify-center hover:bg-mint-600 active:scale-95 transition-all z-30"
        style={{ right: "calc(50% - 195px + 16px)" }}
      >
        <Plus size={24} strokeWidth={2.5} />
      </button>

      <AddMealSheet
        isOpen={isSheetOpen}
        onClose={() => setIsSheetOpen(false)}
        defaultDate={selectedDate}
      />
    </div>
  );
}
