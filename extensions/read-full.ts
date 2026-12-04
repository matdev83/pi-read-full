import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { defineTool, type ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { Type } from "typebox";

const readFullTool = defineTool({
	name: "read_full",
	label: "Read Full File",
	description:
		"Read an entire file and return all of its contents in a single call. No line limit, no pagination, no truncation.",
	promptSnippet: "Read a whole file in one call, with no line limit or pagination",
	promptGuidelines: [
		"Use read_full when you need a file's complete contents at once, including files too large for read's line limit.",
	],
	parameters: Type.Object({
		path: Type.String({ description: "File path, relative to the working directory or absolute" }),
	}),
	async execute(_toolCallId, { path }, _signal, _onUpdate, ctx) {
		const absolutePath = resolve(ctx.cwd, path.startsWith("@") ? path.slice(1) : path);
		const text = await readFile(absolutePath, "utf8");
		return { content: [{ type: "text", text }], details: {} };
	},
});

export default function (pi: ExtensionAPI) {
	pi.registerTool(readFullTool);
}
