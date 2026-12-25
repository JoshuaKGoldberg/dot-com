import {
	ArcElement,
	Chart,
	type ChartData,
	Colors,
	PieController,
	Tooltip,
} from "chart.js";
import { For, onSettled } from "solid-js";

import { chartAnimation } from "./chartAnimation";
import { ChartFigure } from "./ChartFigure";
import { Text } from "./Text";

export interface PieChartProps {
	colors: string[];
	data: ChartData<"pie", number[], string> & {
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

export function PieChart(props: PieChartProps) {
	let canvas!: HTMLCanvasElement;

	onSettled(() => {
		Chart.register(ArcElement, Colors, PieController, Tooltip);

		const chart = new Chart(canvas, {
			data: props.data,
			options: {
				animation: chartAnimation,
				elements: {
					arc: {
						backgroundColor: ({ dataIndex }) => props.colors[dataIndex],
					},
				},
				layout: {
					padding: {
						bottom: 20,
					},
				},
				maintainAspectRatio: true,
				responsive: true,
			},
			type: "pie",
		});

		return () => {
			chart.destroy();
		};
	});

	return (
		<ChartFigure
			caption={
				<div
					style={{
						display: "flex",
						"flex-wrap": "wrap",
						gap: "0.5rem 1rem",
						"justify-content": "center",
						margin: "0.75rem 0",
					}}
				>
					<For each={props.data.datasets[0].data.map((data, i) => [data, i])}>
						{([value, i]) => (
							<Text
								as="div"
								fontSize="small"
								style={{
									"align-items": "baseline",
									display: "inline-flex",
									gap: "0.35rem",
								}}
							>
								<span
									style={{
										"background-color": props.colors[i],
										display: "inline-block",
										height: "0.7rem",
										width: "1.5rem",
									}}
								/>
								<span>
									{props.data.labels[i]}: ${value.toLocaleString()}
								</span>
							</Text>
						)}
					</For>
				</div>
			}
			title={props.title}
		>
			<canvas height={512} ref={canvas} width={512} />
		</ChartFigure>
	);
}
