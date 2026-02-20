export function formatKRW(value: number): string {
  if (!Number.isFinite(value)) return "—";
  if (value >= 100000000) {
    return `${(value / 100000000).toFixed(1)}억원`;
  }
  if (value >= 10000) {
    return `${(value / 10000).toFixed(0)}만원`;
  }
  return value.toLocaleString("ko-KR") + "원";
}

export function formatPpm(value: number): string {
  if (!Number.isFinite(value)) return "—";
  if (value >= 10000) {
    return `₩${(value / 10000).toFixed(1)}만/㎡`;
  }
  return `₩${value.toLocaleString("ko-KR")}/㎡`;
}
