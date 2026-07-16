import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MediumChart } from './medium-chart';
import { MOCK_MEDIUM } from './medium-mock';

describe('MediumChart', () => {
  let fixture: ComponentFixture<MediumChart>;
  let component: MediumChart;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MediumChart],
    }).compileComponents();

    fixture = TestBed.createComponent(MediumChart);
    component = fixture.componentInstance;
  });

  it('should display an empty state if components empty', () => {
    fixture.componentRef.setInput('medium', {
      name: 'Empty Medium',
      components: [],
    });

    fixture.detectChanges();

    const emptyStateEl = fixture.nativeElement.querySelector('.empty-state');
    const chartEl = fixture.nativeElement.querySelector('.medium-chart');

    expect(emptyStateEl?.textContent).toContain('No medium components available.');

    expect(chartEl).toBeNullable();
  });

  it('should add a reference baseline in relative mode', () => {
    component.medium = MOCK_MEDIUM;
    component.mode = 'relative';

    component.ngOnChanges();

    const series = component.chartOptions['series'] as {
      markLine?: {
        data?: { yAxis?: number }[];
      };
    }[];

    expect(series[1].markLine?.data).toEqual([{ yAxis: 1 }]);
  });

  it('should not add a reference baseline in absolute mode', () => {
    component.medium = MOCK_MEDIUM;
    component.mode = 'absolute';

    component.ngOnChanges();

    const series = component.chartOptions['series'] as {
      markLine?: unknown;
    }[];

    expect(series[1].markLine).toBeNullable();
  });
});
