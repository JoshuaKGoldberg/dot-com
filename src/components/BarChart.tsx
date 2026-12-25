import {
	BarController,
	BarElement,
	CategoryScale,
	Chart,
	type ChartData,
	LinearScale,
	Tooltip,
} from "chart.js";
import { onSettled } from "solid-js";

import { chartAnimation } from "./chartAnimation";
import { ChartFigure } from "./ChartFigure";

export interface BarChartProps {
	colors: string[];
	data: ChartData<"bar", number[], string> & {
		datasets: [
			{
				data: number[];
				label: string;
			},
		];
		labels: string[];
	};
	id: string;
	title: string;
}

const ticks = {
	color: ({ chart }: { chart: Chart }) => getComputedStyle(chart.canvas).color,
};

export function BarChart(props: BarChartProps) {
	let canvas!: HTMLCanvasElement;

	onSettled(() => {
		const controller = new AbortController();

		Chart.register(
			BarController,
			BarElement,
			CategoryScale,
			LinearScale,
			Tooltip,
		);

		const chart = new Chart(canvas, {
			data: props.data,
			options: {
				animation: chartAnimation,
				elements: {
					bar: {
						backgroundColor: ({ datasetIndex }) => props.colors[datasetIndex],
					},
				},
				layout: {
					padding: {
						bottom: 20,
					},
				},
				maintainAspectRatio: true,
				responsive: true,
				scales: {
					x: {
						stacked: true,
						ticks,
					},
					y: {
						stacked: true,
						ticks,
					},
				},
			},
			type: "bar",
		});

		void followTheme(chart, controller.signal);

		return () => {
			controller.abort();
			chart.destroy();
		};
	});

	return (
		<ChartFigure title={props.title}>
			<canvas height={512} ref={canvas} width={512} />
		</ChartFigure>
	);
}

async function followTheme(chart: Chart, signal: AbortSignal) {
	// Reads from the document, so it can't be imported on the server
	const { onTheme } = await import("~/scenery/theme");

	if (!signal.aborted) {
		onTheme(() => {
			chart.update("none");
		}, signal);
	}
}
