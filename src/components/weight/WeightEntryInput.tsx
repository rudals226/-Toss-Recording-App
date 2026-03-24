"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Button } from "@/components/ui/Button";
import { useWeightStore } from "@/store/weightStore";

export function WeightEntryInput() {
  const today = format(new Date(), "yyyy-MM-dd");
  const { addEntry, getEntryByDate } = useWeightStore();
  const existing = getEntryByDate(today);

  const [value, setValue] = useState(existing ? String(existing.weight) : "");
  const [isEditing, setIsEditing] = useState(!existing);

  const handleSave = () => {
    const num = parseFloat(value);
    if (isNaN(num) || num <= 0) return;
    addEntry({ date: today, weight: Math.round(num * 10) / 10 });
    setIsEditing(false);
  };

  if (!isEditing && existing) {
    return (
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[13px] text-toss-text-tertiary mb-0.5">오늘 체중</p>
          <p className="text-[32px] font-bold text-toss-text-primary leading-none">
            {existing.weight}
            <span className="text-[18px] font-medium text-toss-text-secondary ml-1">
              kg
            </span>
          </p>
        </div>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            setValue(String(existing.weight));
            setIsEditing(true);
          }}
        >
          수정
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-[13px] text-toss-text-secondary font-semibold">
        오늘 체중을 입력해주세요
      </p>
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSave()}
            placeholder="00.0"
            step="0.1"
            min="1"
            max="300"
            className="w-full px-4 py-3 pr-12 rounded-xl border-2 border-mint-300 bg-mint-50 text-[22px] font-bold text-toss-text-primary focus:outline-none focus:border-mint-500 transition-colors text-center"
            autoFocus
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[14px] font-medium text-toss-text-secondary">
            kg
          </span>
        </div>
        <Button onClick={handleSave} disabled={!value} size="md">
          저장
        </Button>
      </div>
    </div>
  );
}
