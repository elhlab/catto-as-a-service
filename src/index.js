import { getRandomStatusCode, getStatusMessage } from './codes.js';
import { getImageBytes, getJpegSize } from './image.js';
import { createCattoSvg } from './svg.js';

export default {
	async fetch(request, env, ctx) {
		const params = new URL(request.url).searchParams;

		let serviceStatus = 200;
		let statusCode = Number(params.get('code') ?? getRandomStatusCode());
		let message = getStatusMessage(statusCode);
		if (message == null) {
			serviceStatus = 400;

			statusCode = 400;
			message = getStatusMessage(statusCode);
		}

		const image = await getImageBytes(statusCode);
		const size = getJpegSize(image);

		const card = createCattoSvg({
			code: statusCode,
			message: message,
			image: image.toBase64(),
			size: size
		});

		return new Response(
			card,
			{
				status: serviceStatus,
				headers: {
					'Content-Type': 'image/svg+xml',
					'X-Robots-Tag': 'noindex',
					'Cache-Control': params.has('code') ? 'public, max-age=86400' : 'no-cache, no-store, must-revalidate, max-age=0, s-maxage=0'
				}
			}
		);
	},
};
