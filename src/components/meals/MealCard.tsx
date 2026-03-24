"use client";

import { format } from "date-fns";
import { ko } from "date-fns/locale";
import { Trash2, Flame } from "lucide-react";
import type { MealEntry } from "@/types";

interface MealCardProps {
  meal: MealEntry;
  onDelete: (id: string) => void;
}

export function MealCard({ meal, onDelete }: MealCardProps) {
  const time = format(new Date(meal.timestamp), "HH:mm", { locale: ko });

  return (
    <div className="flex items-start gap-3 bg-white rounded-2xl p-4 shadow-card">
      {/* 시간 */}
      <div className="flex-shrink-0 w-12 text-center">
        <span className="text-[13px] font-semibold text-mint-500">{time}</span>
      </div>

      {/* 구분선 */}
      <div className="flex-shrink-0 w-px bg-toss-border self-stretch mt-1" />

      {/* 내용 */}
      <div className="flex-1 min-w-0">
        <p className="text-[15px] font-medium text-toss-text-primary leading-snug break-words">
          {meal.foods}
        </p>
        {meal.note && (
          <p className="text-[13px] text-toss-text-tertiary mt-0.5">
            {meal.note}
          </p>
        )}
        {meal.calories != null && meal.calories > 0 && (
          <div className="flex items-center gap-1 mt-1.5">
            <Flame size={13} className="text-orange-400" />
            <span className="text-[13px] font-semibold text-orange-400">
              {meal.calories.toLocaleString()} kcal
            </span>
          </div>
        )}
      </div>

      {/* 삭제 버튼 */}
      <button
        onClick={() => onDelete(meal.id)}
        className="flex-shrink-0 p-1.5 rounded-lg text-toss-text-tertiary hover:text-red-400 hover:bg-red-50 transition-colors"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}
