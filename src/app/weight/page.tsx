"use client";

import { format } from "date-fns";
import { ko } from "date-fns/locale";
import { Trash2, TrendingDown, TrendingUp, Minus } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { WeightChart } from "@/components/weight/WeightChart";
import { WeightEntryInput } from "@/components/weight/WeightEntryInput";
import { useWeightStore } from "@/store/weightStore";

export default function WeightPage() {
  const { getLast30Days, entries, removeEntry } = useWeightStore();
  const chartData = getLast30Days();

  // 변화량 계산
  const sorted = [...entries].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  const latest = sorted[0];
  const prev = sorted[1];
  const diff =
    latest && prev ? Math.round((latest.weight - prev.weight) * 10) / 10 : null;

  return (
    <div className="min-h-screen">
      {/* 헤더 */}
      <div className="px-5 pt-5 pb-3">
        <h1 className="text-[22px] font-bold text-toss-text-primary mb-4">
          체중 관리
        </h1>

        {/* 오늘 체중 입력 카드 */}
        <Card className="mb-3">
          <WeightEntryInput />
        </Card>

        {/* 변화 트렌드 */}
        {diff !== null && (
          <div className="flex items-center gap-2 px-1 mb-3">
            {diff < 0 ? (
              <>
                <TrendingDown size={16} className="text-mint-500" />
                <span className="text-[13px] text-toss-text-secondary">
                  전날 대비{" "}
                  <span className="font-bold text-mint-500">{diff} kg</span>
                </span>
              </>
            ) : diff > 0 ? (
              <>
                <TrendingUp size={16} className="text-orange-400" />
                <span className="text-[13px] text-toss-text-secondary">
                  전날 대비{" "}
                  <span className="font-bold text-orange-400">+{diff} kg</span>
                </span>
              </>
            ) : (
              <>
                <Minus size={16} className="text-toss-text-tertiary" />
                <span className="text-[13px] text-toss-text-tertiary">
                  전날과 동일
                </span>
              </>
            )}
          </div>
        )}

        {/* 그래프 카드 */}
        <Card>
          <p className="text-[13px] font-semibold text-toss-text-secondary mb-3">
            최근 30일 체중 변화
          </p>
          <WeightChart entries={chartData} />
        </Card>
      </div>

      {/* 기록 목록 */}
      <div className="px-5 pb-6">
        <h2 className="text-[15px] font-bold text-toss-text-primary mb-3 mt-4">
          전체 기록
        </h2>

        {sorted.length === 0 ? (
          <div className="flex flex-col items-center py-12 text-center">
            <div className="text-5xl mb-3">⚖️</div>
            <p className="text-[14px] text-toss-text-secondary">
              체중 기록이 없어요
            </p>
            <p className="text-[13px] text-toss-text-tertiary mt-1">
              위에서 오늘 체중을 입력해보세요
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {sorted.map((entry) => (
              <div
                key={entry.id}
                className="flex items-center justify-between bg-white rounded-2xl px-4 py-3 shadow-card"
              >
                <div>
                  <p className="text-[13px] text-toss-text-tertiary">
                    {format(new Date(entry.date), "M월 d일 (eee)", {
                      locale: ko,
                    })}
                  </p>
                  <p className="text-[18px] font-bold text-toss-text-primary">
                    {entry.weight}{" "}
                    <span className="text-[13px] font-medium text-toss-text-secondary">
                      kg
                    </span>
                  </p>
                </div>
                <button
                  onClick={() => removeEntry(entry.id)}
                  className="p-1.5 rounded-lg text-toss-text-tertiary hover:text-red-400 hover:bg-red-50 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
