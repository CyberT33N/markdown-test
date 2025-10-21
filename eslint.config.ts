import eslintPluginMarkdown from '@eslint/markdown';

export default [
  {
    files: ['**/*.md', '**/*.mdx'],
    language: 'markdown/gfm',
    languageOptions: {
      frontmatter: 'yaml'
    },
    plugins: { markdown: eslintPluginMarkdown },
    rules: {
      // Markdown-specific rules that should trigger in our test.md
      'markdown/no-duplicate-headings': 'error',
      'markdown/heading-increment': 'error',
      'markdown/fenced-code-language': 'warn',
      'markdown/no-html': 'error',
      'markdown/no-missing-label-refs': 'error'
    }
  }
];

