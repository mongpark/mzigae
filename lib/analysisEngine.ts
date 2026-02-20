import type { ParsedRow } from "./csvParser";

export type RiskLevel = "Low" | "Medium" | "High";
export type OpportunityLevel = "Strong" | "Consider" | "Caution";

export interface AxisScores {
  value: number;
  risk: number;
  stability: number;
  growth: number;
  liquidity: number;
}

export interface AnalysisResult {
  score: number;
  risk: RiskLevel;
  opportunity: OpportunityLevel;
  summary: string;
  strengths: string[];
  risks: string[];
  axis: AxisScores;
  metrics: {
    avgPrice: number;
    avgRent: number;
    avgArea?: number;
    avgPpm?: number;
    ppmStd?: number;
    yield: number;
    priceVolatility: number;
    growthTrend: number;
  };
}

function standardDeviation(values: number[]): number {
  if (values.length < 2) return 0;
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const squaredDiffs = values.map((v) => Math.pow(v - mean, 2));
  return Math.sqrt(
    squaredDiffs.reduce((a, b) => a + b, 0) / (values.length - 1)
  );
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function isSaleOnlyMode(data: ParsedRow[]): boolean {
  const withRent = data.filter((r) => r.rent != null && r.rent > 0).length;
  return withRent < data.length * 0.5;
}

export function analyzePropertyData(data: ParsedRow[]): AnalysisResult {
  if (data.length === 0) {
    return {
      score: 0,
      risk: "High",
      opportunity: "Caution",
      summary: "Insufficient data for analysis.",
      strengths: [],
      risks: [],
      axis: { value: 0, risk: 0, stability: 0, growth: 0, liquidity: 0 },
      metrics: {
        avgPrice: 0,
        avgRent: 0,
        avgArea: undefined,
        avgPpm: undefined,
        ppmStd: undefined,
        yield: 0,
        priceVolatility: 0,
        growthTrend: 0,
      },
    };
  }

  const saleOnly = isSaleOnlyMode(data);
  const prices = data.map((r) => r.price);
  const rents = data.map((r) => (r.rent != null ? r.rent : 0)).filter((r) => r > 0);

  const avgPrice = prices.reduce((a, b) => a + b, 0) / prices.length;
  const areasWithData = data.map((r) => r.area).filter((a): a is number => typeof a === "number" && a > 0);
  const avgArea = areasWithData.length > 0 ? areasWithData.reduce((a, b) => a + b, 0) / areasWithData.length : undefined;

  const ppmRows = data.filter((r) => typeof r.area === "number" && r.area > 0 && r.price > 0);
  const ppmValues = ppmRows.map((r) => r.price / (r.area as number));
  const avgPpm = ppmValues.length >= 2 ? ppmValues.reduce((a, b) => a + b, 0) / ppmValues.length : undefined;
  const ppmStd = ppmValues.length >= 2 ? standardDeviation(ppmValues) : undefined;
  const avgRent = rents.length > 0 ? rents.reduce((a, b) => a + b, 0) / rents.length : 0;
  const yield_ = !saleOnly && avgPrice > 0 ? (avgRent / avgPrice) * 100 : 0;
  const priceVolatility = standardDeviation(prices);
  const volRatio = avgPrice > 0 ? priceVolatility / avgPrice : 0;
  const firstPrice = prices[0];
  const lastPrice = prices[prices.length - 1];
  const growthTrend =
    firstPrice > 0 ? ((lastPrice - firstPrice) / firstPrice) * 100 : 0;

  const dataPoints = data.length;
  const liquidityProxy = clamp(dataPoints * 2, 0, 100);

  let volScore = clamp(100 - volRatio * 200, 0, 100);
  let growthScore = clamp(50 + growthTrend * 2, 0, 100);
  let yieldScore = saleOnly ? clamp(50 + growthTrend, 0, 100) : clamp(yield_ * 10, 0, 100);

  if (saleOnly) {
    volScore = clamp(100 - volRatio * 250, 0, 100);
    growthScore = clamp(50 + growthTrend * 2.5, 0, 100);
    yieldScore = clamp(50 + Math.min(growthTrend, 20), 0, 100);
  }

  const baseline = 50;
  const metricImpacts: { name: string; impact: number; score: number }[] = saleOnly
    ? [
        { name: "volatility", impact: volScore - baseline, score: volScore },
        { name: "growth", impact: growthScore - baseline, score: growthScore },
        { name: "stability", impact: volScore - baseline, score: volScore },
      ]
    : [
        { name: "yield", impact: yieldScore - baseline, score: yieldScore },
        { name: "volatility", impact: volScore - baseline, score: volScore },
        { name: "growth", impact: growthScore - baseline, score: growthScore },
      ];

  const positives = metricImpacts
    .filter((m) => m.impact > 0)
    .sort((a, b) => b.impact - a.impact)
    .slice(0, 3);
  const negatives = metricImpacts
    .filter((m) => m.impact < 0)
    .sort((a, b) => a.impact - b.impact)
    .slice(0, 3);

  const strengthSentences: Record<string, string> = {
    yield: "Rental yield is above your dataset average.",
    volatility: "Price volatility is lower than comparable entries.",
    growth: "Recent growth trend is positive.",
    stability: "Price stability is favorable compared to the dataset.",
  };
  const riskSentences: Record<string, string> = {
    yield: "Rental yield is below your dataset average.",
    volatility: "Price volatility is higher than comparable entries.",
    growth: "Recent growth trend is slowing.",
    stability: "Price volatility suggests higher risk.",
  };

  const strengths = positives.map((p) => strengthSentences[p.name] ?? "");
  const risks = negatives.map((n) => riskSentences[n.name] ?? "");

  const axis: AxisScores = {
    value: Math.round(saleOnly ? yieldScore : yieldScore),
    risk: Math.round(volScore),
    stability: Math.round(volScore),
    growth: Math.round(growthScore),
    liquidity: Math.round(liquidityProxy),
  };

  let risk: RiskLevel = "Medium";
  if (volRatio < 0.05) risk = "Low";
  else if (volRatio > 0.15) risk = "High";

  let opportunity: OpportunityLevel = "Consider";
  if (saleOnly) {
    if (growthTrend >= 0 && risk === "Low") opportunity = "Strong";
    else if (growthTrend < -5 || risk === "High") opportunity = "Caution";
  } else {
    if (yield_ >= 6 && growthTrend >= 0 && risk !== "High") {
      opportunity = "Strong";
    } else if (yield_ < 3 || growthTrend < -5 || risk === "High") {
      opportunity = "Caution";
    }
  }

  let score = 50;
  if (saleOnly) {
    score += growthTrend > 0 ? 15 : growthTrend > -5 ? 0 : -15;
    score += risk === "Low" ? 15 : risk === "Medium" ? 0 : -20;
    score += volScore > 60 ? 10 : volScore < 40 ? -10 : 0;
  } else {
    score += yield_ > 5 ? 15 : yield_ > 3 ? 5 : -10;
    score += growthTrend > 0 ? 10 : growthTrend > -5 ? 0 : -15;
    score += risk === "Low" ? 15 : risk === "Medium" ? 0 : -20;
  }
  score = Math.max(0, Math.min(100, score));

  let summary = "";
  if (saleOnly) {
    if (risk === "Low" && opportunity === "Strong") {
      summary =
        "Low price volatility with positive growth trend indicates a stable sale market. Consider reviewing the detailed drivers for full context.";
    } else if (risk === "Medium" && opportunity === "Consider") {
      summary =
        "Moderate volatility with mixed growth signals. Sale-only data limits yield analysis; add rental data or use Pro estimate for yield metrics.";
    } else if (risk === "High" || opportunity === "Caution") {
      summary =
        "Higher volatility or declining trend suggests careful evaluation. For rental yield metrics, upload rent data or use Pro estimate later.";
    } else {
      summary =
        "Sale transaction data analyzed. For rental yield metrics, upload rent data or use Pro estimate later.";
    }
  } else {
    if (risk === "Low" && opportunity === "Strong") {
      summary =
        "Low volatility with strong rental yield indicates a stable investment opportunity. The data suggests favorable conditions for steady returns.";
    } else if (risk === "Medium" && opportunity === "Consider") {
      summary =
        "Moderate volatility with stable rental yield indicates balanced risk. Consider reviewing the detailed drivers before making a decision.";
    } else if (risk === "High" || opportunity === "Caution") {
      summary =
        "Higher volatility or weaker yield suggests careful evaluation before investing. Review the risk drivers to understand key factors.";
    } else {
      summary =
        "Moderate volatility with stable rental yield indicates balanced risk. The analysis points to a mixed profile worth further review.";
    }
  }

  return {
    score,
    risk,
    opportunity,
    summary,
    strengths,
    risks,
    axis,
    metrics: {
      avgPrice,
      avgRent,
      avgArea,
      avgPpm,
      ppmStd,
      yield: yield_,
      priceVolatility,
      growthTrend,
    },
  };
}
