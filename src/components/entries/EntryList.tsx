import type { JSX } from "@solidjs/web";

import styles from "./EntryList.module.css";

export interface EntryListProps {
	children: JSX.Element;
}

export function EntryList(props: EntryListProps) {
	return <ul class={styles.entryList}>{props.children}</ul>;
}
