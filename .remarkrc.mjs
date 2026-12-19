export default {
	plugins: [
		// Match how Astro parses content: frontmatter and GitHub-flavored Markdown
		"remark-frontmatter",
		"remark-gfm",
		"remark-preset-lint-consistent",
		"remark-preset-lint-recommended",
	],
};
