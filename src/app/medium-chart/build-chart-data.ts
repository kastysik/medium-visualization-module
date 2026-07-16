import {
  ChartMode,
  Medium,
  MediumChartData,
  MediumChartPoint,
  MediumComponent,
} from './medium-chart.models';
import { MEDIUM_CHART_PALETTE } from './medium-chart.constants';

export function buildChartData(medium: Medium, mode: ChartMode): MediumChartData {
  const categories: string[] = [];
  const reference: MediumChartPoint[] = [];
  const optimised: MediumChartPoint[] = [];

  medium.components.forEach((component, index) => {
    const color = MEDIUM_CHART_PALETTE[index % MEDIUM_CHART_PALETTE.length];

    categories.push(component.name);

    reference.push(buildChartPoint(component, getReferenceValue(component, mode), color));

    optimised.push(buildChartPoint(component, getOptimisedValue(component, mode), color));

    const isLastComponent = index === medium.components.length - 1;

    if (!isLastComponent) {
      categories.push('');
      reference.push(buildGapPoint());
      optimised.push(buildGapPoint());
    }
  });

  return {
    categories,
    reference,
    optimised,
    yAxisLabel: mode === 'absolute' ? 'Concentration' : 'Relative to reference',
  };
}

function getReferenceValue(component: MediumComponent, mode: ChartMode): number {
  return mode === 'absolute' ? component.ref_value : 1;
}

function getOptimisedValue(component: MediumComponent, mode: ChartMode): number | null {
  if (mode === 'absolute') {
    return component.opt_value;
  }

  if (component.ref_value === 0) {
    return null;
  }

  return component.opt_value / component.ref_value;
}

function buildChartPoint(
  component: MediumComponent,
  value: number | null,
  color: string,
): MediumChartPoint {
  return {
    value,
    componentName: component.name,
    unit: component.unit,
    color,
    isGap: false,
  };
}

function buildGapPoint(): MediumChartPoint {
  return {
    value: null,
    componentName: null,
    unit: null,
    color: null,
    isGap: true,
  };
}
