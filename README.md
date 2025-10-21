# Markdown ESLint VS Code Bug Reproduction

This is a minimal reproduction case for the VS Code ESLint extension issue where .md files receive no diagnostics despite working CLI validation.

## Issue Reference

GitHub Issue: [vscode-eslint#2086](https://github.com/microsoft/vscode-eslint/issues/2086)

## Problem Description

When using the VS Code ESLint extension with ESLint v9 flat config and `@eslint/markdown`, Markdown files (`**/*.md`) receive no diagnostics in the editor, even though running ESLint via CLI correctly reports violations.

## Setup

### 1. Install Dependencies

```bash
pnpm install
# or
npm install
```

### 2. VS Code Configuration

Ensure you have the ESLint extension installed in VS Code.

Optional: Add to your VS Code settings (`.vscode/settings.json`):

```json
{
  "eslint.enable": true,
  "eslint.debug": true,
  "eslint.probe": [
    "javascript",
    "typescript",
    "markdown"
  ],
  "eslint.validate": [
    "javascript",
    "typescript",
    "markdown"
  ]
}
```

## Reproduction Steps

### CLI Validation (Works ✅)

Run ESLint via CLI:

```bash
pnpm lint:md
# or
npx eslint test.md
```

**Expected Result:** You should see multiple errors and warnings:
- `markdown/no-duplicate-headings` - Duplicate "Section One" heading
- `markdown/heading-increment` - Skipped heading level (h2 to h4)
- `markdown/no-html` - HTML tags in markdown
- `markdown/fenced-code-language` - Code block without language
- `markdown/no-missing-label-refs` - Invalid link reference

### VS Code Validation (Broken ❌)

1. Open `test.md` in VS Code
2. Check the Problems panel (`Ctrl+Shift+M` / `Cmd+Shift+M`)
3. Look for ESLint diagnostics in the file

**Expected Behavior:** Should show the same diagnostics as CLI

**Actual Behavior:** No diagnostics appear in VS Code for the .md file

## Environment

- **ESLint:** 9.36.0
- **@eslint/markdown:** 7.4.0
- **Node:** 22.14.0 (or compatible)
- **Config Type:** Flat Config (`eslint.config.ts`)

## Files

- `package.json` - Project dependencies
- `eslint.config.ts` - ESLint flat config with Markdown language support
- `test.md` - Markdown file with intentional violations
- `.vscode/settings.json` - Optional VS Code settings

## Expected vs Actual

| Method | Expected | Actual |
|--------|----------|--------|
| CLI (`pnpm lint:md`) | ✅ Shows errors | ✅ Shows errors |
| VS Code Editor | ✅ Shows errors | ❌ No diagnostics |

## Notes

- The CLI correctly identifies all markdown violations
- VS Code shows no diagnostics, no inline squiggles, no Problems panel entries
- The ESLint extension appears active (check Output > ESLint)
- This affects developer experience as linting feedback is only available via CLI/CI

## Additional Information

This reproduction case uses only the **language mode** (`language: 'markdown/gfm'`) for Markdown linting. The issue also affects the **processor mode** for code-block linting.

