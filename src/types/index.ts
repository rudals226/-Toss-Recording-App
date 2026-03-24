export interface MealEntry {
  id: string;
  timestamp: string; // ISO 8601: "2026-03-24T14:30:00"
  foods: string; // 자유 텍스트: "삼겹살 200g, 소주 1잔"
  calories?: number; // 선택적 칼로리 (kcal)
  note?: string;
}

export interface WeightEntry {
  id: string;
  date: string; // "YYYY-MM-DD"
  weight: number; // kg, 소수점 1자리
}

export interface BackupData {
  version: "1.0";
  exportedAt: string;
  meals: MealEntry[];
  weights: WeightEntry[];
}
