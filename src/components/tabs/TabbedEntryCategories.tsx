import type { JSX } from "@solidjs/web";

import { Tabs } from "@kobalte/core/tabs";
import { createSignal, For } from "solid-js";

import { slugify } from "~/utils";

import { TabsList } from "../tabs/TabsList";
import styles from "./TabbedEntryCategories.module.css";
import { TabsSquiggly } from "./TabsSquiggly";
import { TabsTrigger } from "./TabsTrigger";

export interface TabbedEntryCategoriesProps<Entry> {
	collection: string;
	initialCategories: Record<string, Entry[]>;
	renderCategory: (entries: Entry[]) => JSX.Element;
}

export function TabbedEntryCategories<Entry>(
	props: TabbedEntryCategoriesProps<Entry>,
) {
	const [hasChanged, setHasChanged] = createSignal(false);
	const [selected, setSelected] = createSignal(() =>
		slugify(Object.keys(props.initialCategories)[1]),
	);

	return (
		<Tabs
			onChange={(category) => {
				setHasChanged(true);
				setSelected(category);
			}}
			value={selected()}
		>
			<TabsList label={`Tabs of ${props.collection} categories`}>
				<For each={Object.keys(props.initialCategories)}>
					{(category) => (
						<TabsTrigger value={slugify(category)}>
							<TabsSquiggly active={slugify(category) === selected()}>
								{category}
							</TabsSquiggly>
						</TabsTrigger>
					)}
				</For>
			</TabsList>

			<For each={Object.entries(props.initialCategories)}>
				{([category, entries]) => (
					<Tabs.Content
						class={hasChanged() ? styles.changed : undefined}
						value={slugify(category)}
					>
						{props.renderCategory(entries)}
					</Tabs.Content>
				)}
			</For>
		</Tabs>
	);
}
