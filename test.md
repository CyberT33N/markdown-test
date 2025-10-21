# Test Document

This is a test document to reproduce the ESLint Markdown issue.

## Section One

Some content here.

##Missing Space After Hash

This heading is missing a space after `##` - should trigger `markdown/heading-increment` or similar.

## Section One

This is a **duplicate heading** - should trigger `markdown/no-duplicate-headings` error.

#### Skipped Heading Level

This jumps from h2 to h4 - should trigger `markdown/heading-increment` error.

## HTML Content

<div>This contains HTML which should trigger markdown/no-html error</div>

<script>alert('test');</script>

## Code Without Language

```
function test() {
  console.log('No language specified');
}
```

This fenced code block has no language specified - should trigger `markdown/fenced-code-language` warning.

## Invalid Link Reference

This is a link to [nowhere][invalid-ref] that doesn't exist.

This should trigger `markdown/no-missing-label-refs` error.

