import { Component } from '@angular/core';
import { MOCK_MEDIUM } from './medium-chart/medium-mock';
import { ChartMode } from './medium-chart/medium-chart.models';
import { MediumChart } from './medium-chart/medium-chart';

@Component({
  selector: 'app-root',
  imports: [MediumChart],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  readonly medium = MOCK_MEDIUM;
  mode: ChartMode = 'absolute';

  setMode(mode: ChartMode): void {
    this.mode = mode;
  }
}
