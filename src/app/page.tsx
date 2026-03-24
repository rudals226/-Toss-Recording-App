"use client";

import { useState } from "react";
import { format } from "date-fns";
import { ko } from "date-fns/locale";
import Link from "next/link";
import { ChevronRight, Flame, Scale, UtensilsCrossed, Plus } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { AddMealSheet } from "@/components/meals/AddMealSheet";
import { useMealStore } from "@/store/mealStore";
import { useWeightStore } from "@/store/weightStore";

export default function HomePage() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const today = format(new Date(), "yyyy-MM-dd");

  const { getMealsByDate, getTodayCalories } = useMealStore();
  const { getLatest, getEntryByDate } = useWeightStore();

  const todayMeals = getMealsByDate(today);
  const todayCalories = getTodayCalories();
  const latestWeight = getLatest();
  const todayWeight = getEntryByDate(today);

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 6) return "야식은 참아요 🌙";
    if (hour < 12) return "좋은 아침이에요 ☀️";
    if (hour < 14) return "점심은 드셨나요? 🍱";
    if (hour < 18) return "오후도 건강하게! 💪";
    if (hour < 21) return "저녁 식사 시간이에요 🍽️";
    return "오늘 하루 수고했어요 ⭐";
  };

  return (
    <div className="min-h-screen">
      {/* 헤더 */}
      <div className="px-5 pt-6 pb-2">
        <p className="text-[13px] text-toss-text-tertiary">
          {format(new Date(), "M월 d일 eee요일", { locale: ko })}
        </p>
        <h1 className="text-[22px] font-bold text-toss-text-primary mt-0.5">
          {greeting()}
        </h1>
      </div>

      <div className="px-5 pb-6 space-y-3 mt-3">
        {/* 칼로리 & 체중 요약 */}
        <div className="grid grid-cols-2 gap-3">
          {/* 오늘 칼로리 */}
          <Card>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-xl bg-orange-50 flex items-center justify-center">
                <Flame size={16} className="text-orange-400" />
              </div>
              <span className="text-[12px] font-medium text-toss-text-tertiary">
                오늘 칼로리
              </span>
            </div>
            {todayCalories > 0 ? (
              <>
                <p className="text-[22px] font-bold text-toss-text-primary leading-none">
                  {todayCalories.toLocaleString()}
                </p>
                <p className="text-[11px] text-toss-text-tertiary mt-0.5">kcal</p>
              </>
            ) : (
              <p className="text-[14px] text-toss-text-tertiary">기록 없음</p>
            )}
          </Card>

          {/* 오늘 체중 */}
          <Card>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-xl bg-mint-50 flex items-center justify-center">
                <Scale size={16} className="text-mint-500" />
              </div>
              <span className="text-[12px] font-medium text-toss-text-tertiary">
                {todayWeight ? "오늘 체중" : "최근 체중"}
              </span>
            </div>
            {latestWeight ? (
              <>
                <p className="text-[22px] font-bold text-toss-text-primary leading-none">
                  {(todayWeight ?? latestWeight).weight}
                </p>
                <p className="text-[11px] text-toss-text-tertiary mt-0.5">kg</p>
              </>
            ) : (
              <p className="text-[14px] text-toss-text-tertiary">기록 없음</p>
            )}
          </Card>
        </div>

        {/* 오늘 식사 기록 */}
        <Card>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <UtensilsCrossed size={16} className="text-mint-500" />
              <span className="text-[15px] font-bold text-toss-text-primary">
                오늘 식사
              </span>
            </div>
            <Link
              href="/meals"
              className="flex items-center gap-0.5 text-[13px] text-toss-text-tertiary hover:text-mint-500 transition-colors"
            >
              전체보기
              <ChevronRight size={14} />
            </Link>
          </div>

          {todayMeals.length === 0 ? (
            <div className="py-6 text-center">
              <p className="text-[14px] text-toss-text-tertiary">
                아직 식사 기록이 없어요
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {todayMeals.slice(0, 3).map((meal) => (
                <div key={meal.id} className="flex items-start gap-3">
                  <span className="text-[12px] font-semibold text-mint-500 flex-shrink-0 mt-0.5">
                    {format(new Date(meal.timestamp), "HH:mm")}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-[14px] text-toss-text-primary truncate">
                      {meal.foods}
                    </p>
                    {meal.calories != null && meal.calories > 0 && (
                      <p className="text-[12px] text-orange-400 font-medium">
                        {meal.calories} kcal
                      </p>
                    )}
                  </div>
                </div>
              ))}
              {todayMeals.length > 3 && (
                <Link
                  href="/meals"
                  className="text-[13px] text-toss-text-tertiary hover:text-mint-500"
                >
                  +{todayMeals.length - 3}개 더보기
                </Link>
              )}
            </div>
          )}
        </Card>

        {/* 빠른 기록 버튼들 */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setIsSheetOpen(true)}
            className="flex items-center justify-center gap-2 bg-mint-500 text-white rounded-2xl py-4 font-semibold text-[15px] active:scale-[0.97] transition-all shadow-card"
          >
            <Plus size={18} strokeWidth={2.5} />
            식사 기록
          </button>
          <Link
            href="/weight"
            className="flex items-center justify-center gap-2 bg-white text-toss-text-primary rounded-2xl py-4 font-semibold text-[15px] active:scale-[0.97] transition-all shadow-card"
          >
            <Scale size={18} className="text-mint-500" />
            체중 기록
          </Link>
        </div>
      </div>

      <AddMealSheet
        isOpen={isSheetOpen}
        onClose={() => setIsSheetOpen(false)}
      />
    </div>
  );
}
