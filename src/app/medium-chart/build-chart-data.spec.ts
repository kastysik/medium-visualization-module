import { Medium } from './medium-chart.models';
import { buildChartData } from './build-chart-data';

describe('buildChartData', () => {
  const medium: Medium = {
    name: 'Test Data',
    components: [
      { name: 'Glucose', unit: 'g/L', ref_value: 4.0, opt_value: 4.8 },
      { name: 'NaCl', unit: 'g/L', ref_value: 8.0, opt_value: 7.2 },
    ],
  };

  it('should return correct values in absolute mode', () => {
    const result = buildChartData(medium, 'absolute');

    expect(result.reference.map((point) => point.value)).toEqual([4, null, 8]);
    expect(result.optimised.map((point) => point.value)).toEqual([4.8, null, 7.2]);
    expect(result.yAxisLabel).toBe('Concentration');
  });
  it('should calculate values in relative mode', () => {
    const result = buildChartData(medium, 'relative');

    expect(result.reference.map((point) => point.value)).toEqual([1, null, 1]);
    expect(result.optimised.map((point) => point.value)).toEqual([1.2, null, 0.9]);
    expect(result.yAxisLabel).toBe('Relative to reference');
  });
  it('should add a gap between groups', () => {
    const result = buildChartData(medium, 'absolute');

    expect(result.categories).toEqual(['Glucose', '', 'NaCl']);
    expect(result.reference[1].isGap).toBeTruthy();
    expect(result.optimised[1].isGap).toBeTruthy();
  });
  it('should not add a gap after last component', () => {
    const result = buildChartData(medium, 'absolute');

    expect(result.categories.at(-1)).toBe('NaCl');
    expect(result.reference.at(-1)?.isGap).toBeFalsy();
    expect(result.optimised.at(-1)?.isGap).toBeFalsy();
  });
});
