import { CostPlanIntervalType } from "../api";
import { intervalCycleDays } from "./lease";

export type BilledKind = "hourly" | "daily" | "monthly" | "yearly" | "custom";

export interface SubscriptionCycle {
  intervalType: CostPlanIntervalType;
  intervalAmount: number;
  cycleDays: number;
  billed: BilledKind;
}

const BILLED: Record<CostPlanIntervalType, BilledKind> = {
  [CostPlanIntervalType.HOUR]: "hourly",
  [CostPlanIntervalType.DAY]: "daily",
  [CostPlanIntervalType.MONTH]: "monthly",
  [CostPlanIntervalType.YEAR]: "yearly",
};

export function subscriptionCycle(sub: {
  interval_type?: CostPlanIntervalType;
  interval_amount?: number;
}): SubscriptionCycle {
  const intervalType = sub.interval_type ?? CostPlanIntervalType.MONTH;
  const intervalAmount = sub.interval_amount || 1;
  return {
    intervalType,
    intervalAmount,
    cycleDays: intervalCycleDays(intervalType, intervalAmount),
    billed: intervalAmount === 1 ? (BILLED[intervalType] ?? "custom") : "custom",
  };
}

export function monthlyEquivalent(
  amount: number,
  intervalType: string | undefined,
  intervalAmount?: number,
): number {
  return (
    (amount * intervalCycleDays(CostPlanIntervalType.MONTH, 1)) /
    intervalCycleDays(intervalType, intervalAmount)
  );
}
