"use client";

import { useRef } from "react";
import { format } from "date-fns";
import {
  Download,
  Upload,
  Trash2,
  ShieldCheck,
  AlertTriangle,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useMealStore } from "@/store/mealStore";
import { useWeightStore } from "@/store/weightStore";
import type { BackupData } from "@/types";

export default function SettingsPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { meals, importMeals } = useMealStore();
  const { entries, importEntries } = useWeightStore();

  // 데이터 내보내기 (JSON 파일 다운로드)
  const handleExport = () => {
    const backup: BackupData = {
      version: "1.0",
      exportedAt: new Date().toISOString(),
      meals,
      weights: entries,
    };
    const json = JSON.stringify(backup, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `diet-backup-${format(new Date(), "yyyy-MM-dd")}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // 데이터 가져오기 (JSON 파일 업로드)
  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target?.result as string) as BackupData;
        if (data.version !== "1.0") {
          alert("지원하지 않는 백업 파일 형식이에요.");
          return;
        }
        const confirmMsg = `백업 파일을 가져오면 현재 데이터가 교체됩니다.\n\n식사 기록: ${data.meals.length}개\n체중 기록: ${data.weights.length}개\n\n계속하시겠어요?`;
        if (!confirm(confirmMsg)) return;

        importMeals(data.meals);
        importEntries(data.weights);
        alert("데이터를 성공적으로 가져왔어요!");
      } catch {
        alert("파일을 읽는 중 오류가 발생했어요. 올바른 백업 파일인지 확인해주세요.");
      }
    };
    reader.readAsText(file);
    // 같은 파일 재업로드 허용
    e.target.value = "";
  };

  // 전체 데이터 삭제
  const handleClearAll = () => {
    if (
      !confirm(
        "모든 데이터를 삭제하시겠어요?\n이 작업은 되돌릴 수 없습니다."
      )
    )
      return;
    importMeals([]);
    importEntries([]);
  };

  const totalMeals = meals.length;
  const totalWeights = entries.length;

  return (
    <div className="min-h-screen">
      <div className="px-5 pt-5 pb-6 space-y-4">
        <h1 className="text-[22px] font-bold text-toss-text-primary">설정</h1>

        {/* 데이터 현황 */}
        <Card>
          <div className="flex items-center gap-2 mb-3">
            <ShieldCheck size={18} className="text-mint-500" />
            <h2 className="text-[15px] font-bold text-toss-text-primary">
              내 데이터
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-toss-bg rounded-xl px-3 py-2.5 text-center">
              <p className="text-[22px] font-bold text-toss-text-primary">
                {totalMeals}
              </p>
              <p className="text-[12px] text-toss-text-tertiary">식사 기록</p>
            </div>
            <div className="bg-toss-bg rounded-xl px-3 py-2.5 text-center">
              <p className="text-[22px] font-bold text-toss-text-primary">
                {totalWeights}
              </p>
              <p className="text-[12px] text-toss-text-tertiary">체중 기록</p>
            </div>
          </div>
          <p className="text-[12px] text-toss-text-tertiary mt-3 leading-relaxed">
            모든 데이터는 이 기기에만 저장됩니다. 서버로 전송되지 않아
            개인정보가 안전해요.
          </p>
        </Card>

        {/* 백업 & 복원 */}
        <Card>
          <h2 className="text-[15px] font-bold text-toss-text-primary mb-1">
            백업 & 복원
          </h2>
          <p className="text-[13px] text-toss-text-secondary mb-4 leading-relaxed">
            기기를 변경하기 전에 백업 파일을 내보내 Google Drive 등에
            저장해두세요. 새 기기에서 파일을 가져오면 데이터가 복원됩니다.
          </p>

          <div className="space-y-2">
            <Button
              variant="primary"
              fullWidth
              onClick={handleExport}
              className="flex items-center justify-center gap-2"
            >
              <Download size={16} />
              백업 파일 내보내기 (.json)
            </Button>

            <Button
              variant="secondary"
              fullWidth
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center justify-center gap-2"
            >
              <Upload size={16} />
              백업 파일 가져오기
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleImport}
              className="hidden"
            />
          </div>
        </Card>

        {/* 위험 영역 */}
        <Card className="border border-red-100">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle size={16} className="text-red-400" />
            <h2 className="text-[15px] font-bold text-toss-text-primary">
              데이터 초기화
            </h2>
          </div>
          <p className="text-[13px] text-toss-text-secondary mb-3">
            모든 식단 및 체중 기록을 삭제합니다. 삭제 후 복구가 불가능하니
            먼저 백업을 받아두세요.
          </p>
          <Button
            variant="danger"
            fullWidth
            onClick={handleClearAll}
            className="flex items-center justify-center gap-2"
          >
            <Trash2 size={16} />
            전체 데이터 삭제
          </Button>
        </Card>

        {/* 앱 정보 */}
        <div className="text-center pt-2">
          <p className="text-[12px] text-toss-text-tertiary">
            다이어트 기록 v1.0.0
          </p>
          <p className="text-[11px] text-toss-text-tertiary mt-0.5">
            Made with 💚 in Toss style
          </p>
        </div>
      </div>
    </div>
  );
}
