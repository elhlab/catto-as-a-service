import { getRandomStatusCode, getStatusMessage } from "./codes.js"

export default {
	async fetch(request, env, ctx) {
		const params = new URL(request.url).searchParams

		let statusCode = Number(params.get("code") ?? getRandomStatusCode())
		let message = getStatusMessage(statusCode)
		if (message == null) {
			statusCode = 400
			message = getStatusMessage(statusCode)
		}

		return new Response(`hey ${statusCode}, ${message}`);
	},
};
