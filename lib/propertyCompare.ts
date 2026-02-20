export interface PropertyScoreResult {
  score: number;
  verdict: string;
  notes: string;
}

export function scoreProperty(
  price: number,
  marketAvg: number,
  marketStd: number,
  perSqm = false
): PropertyScoreResult {
  const epsilon = Math.max(marketStd, marketAvg * 0.01, 1);
  const z = (price - marketAvg) / epsilon;

  let score: number;
  if (z <= -2) {
    score = 90;
  } else if (z >= 2) {
    score = 20;
  } else if (z === 0) {
    score = 60;
  } else {
    score = 60 - z * 20;
  }
  score = Math.max(0, Math.min(100, Math.round(score)));

  let verdict: string;
  if (score >= 70) verdict = "Undervalued";
  else if (score >= 50) verdict = "Fair";
  else verdict = "Overpriced";

  const suffix = perSqm ? " per sqm" : "";
  let notes: string;
  if (z < -0.5) notes = `below market average${suffix}`;
  else if (z > 0.5) notes = `above market average${suffix}`;
  else notes = `near market average${suffix}`;

  return { score, verdict, notes };
}
