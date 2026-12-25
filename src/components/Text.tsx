import { dynamic, type JSX } from "@solidjs/web";
import { clsx } from "clsx";
import { omit } from "solid-js";

import styles from "./Text.module.css";

const fonts = {
	display: styles.fontDisplay,
	label: styles.fontLabel,
};

export type Font = keyof typeof fonts;

const fontSizes = {
	medium: styles.fontSizeMedium,
	small: styles.fontSizeSmall,
	smaller: styles.fontSizeSmaller,
};

export type FontSize = keyof typeof fontSizes;

const fontWeights = {
	bold: styles.fontWeightBold,
	light: styles.fontWeightLight,
};

export type FontWeight = keyof typeof fontWeights;

const tones = {
	muted: styles.toneMuted,
	strong: styles.toneStrong,
};

export type TextProps<As extends keyof JSX.HTMLElementTags> =
	JSX.HTMLElementTags[As] & {
		as: As;
		children: JSX.Element;
		class?: string | undefined;
		font?: Font;
		fontSize?: FontSize;
		fontWeight?: FontWeight;
		tone?: Tone;
	};

export type Tone = keyof typeof tones;

export function Text<As extends keyof JSX.HTMLElementTags>(
	props: TextProps<As>,
) {
	const Tag = dynamic(() => props.as);
	const rest = omit(
		props,
		"as",
		"children",
		"class",
		"font",
		"fontSize",
		"fontWeight",
		"tone",
	);

	return (
		// @ts-expect-error - Dynamic components in TypeScript are tough.
		<Tag
			{...rest}
			class={clsx([
				styles.text,
				props.font && fonts[props.font],
				props.fontSize && fontSizes[props.fontSize],
				props.fontWeight && fontWeights[props.fontWeight],
				props.tone && tones[props.tone],
				props.class,
			])}
		>
			{props.children}
		</Tag>
	);
}
