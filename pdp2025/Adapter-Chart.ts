// ChartRenderer.ts (Target Interface)
export interface ChartRenderer {
  renderBarChart(data: number[]): void;
  renderPieChart(data: number[]): void;
}

// ThirdPartyChart.ts (Adaptee)
export class ThirdPartyChart {
  drawBar(data: { values: number[] }) {
    console.log('Drawing bar chart:', data.values);
  }
  drawPie(data: { segments: number[] }) {
    console.log('Drawing pie chart:', data.segments);
  }
}

export class ChartRendererAdapter implements ChartRenderer {
  private thirdPartyChart: ThirdPartyChart;

  constructor() {
    this.thirdPartyChart = new ThirdPartyChart();
  }

  renderBarChart(data: number[]) {
    this.thirdPartyChart.drawBar({ values: data });
  }

  renderPieChart(data: number[]) {
    this.thirdPartyChart.drawPie({ segments: data });
  }
}

const chart: ChartRenderer = new ChartRendererAdapter();

chart.renderBarChart([10, 20, 30]);
chart.renderPieChart([40, 30, 30]);
