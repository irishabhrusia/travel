export declare function formatINR(amount: number | string): string;

export declare const PACKAGE_PRICES: Record<string, number>;
export declare const DOMESTIC_TOUR_PRICES: Record<string, number>;
export declare const INTERNATIONAL_TOUR_PRICES: Record<string, number>;
export declare const DESTINATION_PRICES: Record<string, number>;

export interface BudgetRange {
  id: string;
  minINR: number;
  maxINR: number | null;
  label: string;
  value: string;
}

export declare const BUDGET_RANGES: BudgetRange[];
