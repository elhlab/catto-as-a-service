import { env, createExecutionContext, waitOnExecutionContext } from "cloudflare:test";
import { describe, it, expect } from "vitest";
import worker from "../src";

const CODES = [
	{ code: "206", expected: "206, Partial Content" },
	{ code: "404", expected: "404, Not Found" },
	{ code: "450", expected: "450, Blocked by Windows Parental Controls" },
	{ code: "999", expected: "400, Bad Request" },
	{ code: "meow", expected: "400, Bad Request" },
];

describe("catto cards worker", () => {
	it.each(CODES)("answers $code with $expected", async ({ code, expected }) => {
		const request = new Request(`http://example.com/?code=${code}`);
		const ctx = createExecutionContext();
		const response = await worker.fetch(request, env, ctx);
		await waitOnExecutionContext(ctx);
		expect(await response.text()).toContain(expected.toLowerCase());
		expect(response.headers.get("content-type")?.toLowerCase()).toBe("image/svg+xml");
	});

	it("answers an invalid code with status 400", async () => {
		const request = new Request("http://example.com/?code=999");
		const response = await worker.fetch(request, env, createExecutionContext());
		expect(response.status).toBe(400);
	});
});
