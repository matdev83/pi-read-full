# pi-read-full

Pi extension adding one tool: `read_full`.

`read_full` returns a file's entire contents in a single call. There are no line limits, pagination, or truncation — that is the whole point. It is the escape hatch for files the built-in `read` tool would clamp or page.

## Install

Install straight from this GitHub repository:

```bash
pi install git:github.com/matdev83/pi-read-full
```

The repository URL works too:

```bash
pi install https://github.com/matdev83/pi-read-full
```

Pin a commit for a reproducible install:

```bash
pi install git:github.com/matdev83/pi-read-full@<commit-sha>
```

Restart `pi` (or run `/reload`) and `read_full` is available. Update later with `pi update --extensions`; remove with `pi remove git:github.com/matdev83/pi-read-full`.

Use the `git:` prefix or a full URL. A bare `matdev83/pi-read-full` is not recognized as a git source — `pi install` treats it as a local path.

### From a local checkout

```bash
pi install /absolute/path/to/pi-read-full          # personal settings
pi install --local /absolute/path/to/pi-read-full  # project settings (run in that project)
```

Or try it without installing:

```bash
pi -e /absolute/path/to/pi-read-full
```

`pi install` resolves a local source against the current shell directory, so run it from the parent directory (for example `cd ~/source/repos && pi install ./pi-read-full`) or pass an absolute path. Pi then stores the path relative to the settings file: `~/.pi/agent` for personal scope, `<project>/.pi` for `--local`. Moving either this repository or the agent directory breaks that stored path — re-run the install after a move.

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

## License

MIT
