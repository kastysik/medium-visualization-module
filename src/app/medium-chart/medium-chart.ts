import { Component, Input, OnChanges } from '@angular/core';
import { NgxEchartsDirective } from 'ngx-echarts';
import {
  ChartMode,
  Medium,
  MediumBarDataItem,
  MediumChartPoint,
  TooltipParams,
} from './medium-chart.models';
import type { EChartsCoreOption } from 'echarts/core';
import { buildChartData } from './build-chart-data';

@Component({
  selector: 'app-medium-chart',
  imports: [NgxEchartsDirective],
  templateUrl: './medium-chart.html',
  styleUrl: './medium-chart.scss',
})
export class MediumChart implements OnChanges {
  @Input({ required: true }) medium!: Medium;
  @Input() mode: ChartMode = 'absolute';

  chartOptions: EChartsCoreOption = {};

  get hasData(): boolean {
    return this.medium?.components.length > 0;
  }

  ngOnChanges() {
    this.chartOptions = this.hasData ? this.buildChartOptions() : {};
  }

  private buildChartOptions(): EChartsCoreOption {
    const chartData = buildChartData(this.medium, this.mode);
    const isRelativeMode = this.mode === 'relative';

    return {
      animationDuration: 500,
      animationDurationUpdate: 500,

      grid: {
        top: 56,
        right: 16,
        left: 56,
        bottom: 40,
        containLabel: true,
      },

      legend: {
        bottom: 8,
        data: ['Reference', 'Optimised'],
      },

      tooltip: {
        trigger: 'axis',
        formatter: (params: unknown) => this.tooltipFormatter(params),
      },

      xAxis: {
        type: 'category',
        data: chartData.categories,
        axisTick: {
          alignWithLabel: true,
        },
      },

      yAxis: {
        type: 'value',
        name: chartData.yAxisLabel,
        min: 0,
      },

      series: [
        {
          name: 'Reference',
          type: 'bar',
          barMaxWidth: 24,
          data: chartData.reference.map((point) => this.toSeriesData(point, 0.5)),
        },
        {
          name: 'Optimised',
          type: 'bar',
          barMaxWidth: 24,
          data: chartData.optimised.map((point) => this.toSeriesData(point)),
          markLine: isRelativeMode
            ? {
                silent: true,
                symbol: 'none',
                lineStyle: {
                  type: 'dashed',
                },
                label: {
                  show: false,
                },
                data: [
                  {
                    yAxis: 1,
                  },
                ],
              }
            : null,
        },
      ],
    };
  }

  private tooltipFormatter(params: unknown): string {
    const items = (Array.isArray(params) ? params : [params]) as TooltipParams[];

    const visibleItems = items.filter((item) => !item.data.isGap && item.value !== null);

    if (!visibleItems.length) {
      return '';
    }

    const compoundName = visibleItems[0].data.componentName;

    const rows = visibleItems
      .map((item) => {
        const unit = this.mode === 'absolute' && item.data.unit ? ` ${item.data.unit}` : '';
        const value = this.mode === 'relative' ? Number(item.value).toFixed(2) : item.value;

        return `${item.marker} ${item.seriesName}: ${value}${unit}`;
      })
      .join('<br />');

    return `<strong>${compoundName}</strong><br />${rows}`;
  }

  private toSeriesData(point: MediumChartPoint, opacity: number = 1): MediumBarDataItem {
    return {
      value: point.value,
      componentName: point.componentName,
      unit: point.unit,
      isGap: point.isGap,
      itemStyle: {
        color: point.color,
        opacity,
      },
    };
  }
}
