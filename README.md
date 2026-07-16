# MediumVisualizationModule

A small Angular application that compares reference medium formulation against an optimised formulation using Apache ECharts

## Features

- Absolute mode with raw concentration values
- Relative mode with `optimised / reference`
- Dashed reference baseline at `y = 1`
- Gaps between compound groups
- Responsive layout
- Empty state if no components
- Tooltips with compound name, value and unit

## Tech stack

- Angular
- TypeScript
- SCSS
- Apache ECharts
- ngx-echarts
- Vitest

## Setup

```bash
npm install
```

## Development server

To start a local development server, run:

```bash
npm start
``` 

Once the server is running, open your browser and navigate to `http://localhost:4200/`.

## Building

To build the project run:

```bash
npm run build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
npm test
```

## Architecture

Solution separates: 

- domain and chart models
- a pure `buildChartData()` transformation function
- a reusable `MediumChart` component
- mode selection in the root component

The transformation function is covered by unit tests for absolute values, relative calculations and gap entries.

## Assumptions and trade-offs

- Provided dataset contains mixed units (`g/L` and `mmol/L`). Following the specification raw values are shown on one axis and each compound's unit is displayed in the tooltip.
- Relative values are unitless, so units are omitted in relative mode.
- If a reference value is `0` the relative value represented as `null` because ratio is undefined.
- Gap entries are implemented as empty categories with `null` values.
