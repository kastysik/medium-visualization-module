export interface MediumComponent {
  name: string;
  unit: string;
  ref_value: number;
  opt_value: number;
}

export interface Medium {
  name: string;
  components: MediumComponent[];
}

export type ChartMode = 'absolute' | 'relative';

export interface MediumChartPoint {
  value: number | null;
  componentName: string | null;
  unit: string | null;
  color: string | null;
  isGap: boolean;
}

export interface MediumChartData {
  categories: string[];
  reference: MediumChartPoint[];
  optimised: MediumChartPoint[];
  yAxisLabel: string;
}

export interface MediumBarDataItem {
  value: number | null;
  componentName: string | null;
  unit: string | null;
  isGap: boolean;
  itemStyle: {
    color: string | null;
    opacity?: number;
  };
}

export interface TooltipParams {
  seriesName: string;
  marker: string;
  value: number | null;
  data: MediumBarDataItem;
}
