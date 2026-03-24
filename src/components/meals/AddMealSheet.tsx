"use client";

import { useState } from "react";
import { format } from "date-fns";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Button } from "@/components/ui/Button";
import { useMealStore } from "@/store/mealStore";

interface AddMealSheetProps {
  isOpen: boolean;
  onClose: () => void;
  defaultDate?: string; // "YYYY-MM-DD"
}

export function AddMealSheet({ isOpen, onClose, defaultDate }: AddMealSheetProps) {
  const addMeal = useMealStore((s) => s.addMeal);

  const now = new Date();
  const todayDate = defaultDate ?? format(now, "yyyy-MM-dd");
  const nowTime = format(now, "HH:mm");

  const [foods, setFoods] = useState("");
  const [calories, setCalories] = useState("");
  const [time, setTime] = useState(nowTime);
  const [note, setNote] = useState("");

  const handleSubmit = () => {
    if (!foods.trim()) return;

    const timestamp = `${todayDate}T${time}:00`;
    addMeal({
      timestamp,
      foods: foods.trim(),
      calories: calories ? Number(calories) : undefined,
      note: note.trim() || undefined,
    });

    // 폼 초기화
    setFoods("");
    setCalories("");
    setTime(format(new Date(), "HH:mm"));
    setNote("");
    onClose();
  };

  const handleClose = () => {
    setFoods("");
    setCalories("");
    setTime(format(new Date(), "HH:mm"));
    setNote("");
    onClose();
  };

  return (
    <BottomSheet isOpen={isOpen} onClose={handleClose} title="식사 기록하기">
      <div className="p-5 space-y-4">
        {/* 음식 입력 */}
        <div className="space-y-1.5">
          <label className="text-[13px] font-semibold text-toss-text-secondary">
            뭐 드셨나요? <span className="text-mint-500">*</span>
          </label>
          <textarea
            value={foods}
            onChange={(e) => setFoods(e.target.value)}
            placeholder="예: 삼겹살 200g, 소주 1잔, 공기밥"
            rows={2}
            className="w-full px-4 py-3 rounded-xl border border-toss-border bg-toss-bg text-[15px] text-toss-text-primary placeholder-toss-text-tertiary focus:outline-none focus:border-mint-400 focus:ring-1 focus:ring-mint-400 resize-none transition-colors"
            autoFocus
          />
        </div>

        {/* 시간 & 칼로리 */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-[13px] font-semibold text-toss-text-secondary">
              시간
            </label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-toss-border bg-toss-bg text-[15px] text-toss-text-primary focus:outline-none focus:border-mint-400 focus:ring-1 focus:ring-mint-400 transition-colors"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[13px] font-semibold text-toss-text-secondary">
              칼로리 (선택)
            </label>
            <div className="relative">
              <input
                type="number"
                value={calories}
                onChange={(e) => setCalories(e.target.value)}
                placeholder="0"
                className="w-full px-4 py-3 pr-14 rounded-xl border border-toss-border bg-toss-bg text-[15px] text-toss-text-primary placeholder-toss-text-tertiary focus:outline-none focus:border-mint-400 focus:ring-1 focus:ring-mint-400 transition-colors"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[12px] text-toss-text-tertiary">
                kcal
              </span>
            </div>
          </div>
        </div>

        {/* 메모 */}
        <div className="space-y-1.5">
          <label className="text-[13px] font-semibold text-toss-text-secondary">
            메모 (선택)
          </label>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="예: 치팅데이, 회식"
            className="w-full px-4 py-3 rounded-xl border border-toss-border bg-toss-bg text-[15px] text-toss-text-primary placeholder-toss-text-tertiary focus:outline-none focus:border-mint-400 focus:ring-1 focus:ring-mint-400 transition-colors"
          />
        </div>

        {/* 버튼 */}
        <Button
          onClick={handleSubmit}
          disabled={!foods.trim()}
          fullWidth
          size="lg"
          className="mt-2"
        >
          기록하기
        </Button>
      </div>
    </BottomSheet>
  );
}
