# pi-read-full

Pi extension adding one tool: `read_full`.

`read_full` returns a file's entire contents in a single call. There are no line limits, pagination, or truncation — that is the whole point. It is the escape hatch for files the built-in `read` tool would clamp or page.

## Install

```bash
pi install ./pi-read-full          # personal settings
pi install --local ./pi-read-full  # project settings
```

Or try it without installing:

```bash
pi -e ./pi-read-full
```

## Usage

The model calls `read_full` with a single `path` argument:

```json
{ "path": "src/index.ts" }
```

Relative paths resolve against the session working directory; `@path` is accepted and normalized.

## Notes

- Text files only (UTF-8). Binary files are not decoded into images.
- No size guardrails by design. Reading a huge file loads all of it into context.
- No dependencies beyond the packages Pi provides to extensions.
