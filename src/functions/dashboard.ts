/** Percentage change between two monthly snapshots supplied by the data source. */
export const getMonthlyChange = (
  currentValue: number,
  previousValue?: number | null,
): number | null => {
  if (
    previousValue == null ||
    !Number.isFinite(currentValue) ||
    !Number.isFinite(previousValue) ||
    previousValue === 0
  )
    return null;

  return ((currentValue - previousValue) / previousValue) * 100;
};

export const formatMonthlyChange = (
  currentValue: number,
  previousValue?: number | null,
): string => {
  if (previousValue === 0 && currentValue > 0)
    return "جديد مقارنة بالشهر الماضي";
  const change = getMonthlyChange(currentValue, previousValue);
  if (change === null) return "لا تتوفر مقارنة شهرية";
  if (change === 0) return "دون تغيير عن الشهر الماضي";

  const percentage = new Intl.NumberFormat("ar-SY", {
    maximumFractionDigits: 1,
  }).format(Math.abs(change));
  return `${change > 0 ? "زيادة" : "انخفاض"} ${percentage}٪ عن الشهر الماضي`;
};
