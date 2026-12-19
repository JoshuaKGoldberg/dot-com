import type { KnipConfig } from "knip";

export default {
	ignoreExportsUsedInFile: { interface: true, type: true },
	// Only auto-enabled with remark-cli; eslint-plugin-mdx reads the remark config
	remark: true,
	treatConfigHintsAsErrors: true,
	typescript: {
		config: ["tsconfig.json", "worker/tsconfig.json"],
	},
} satisfies KnipConfig;
