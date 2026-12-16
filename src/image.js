

export async function getImageBytes(code) {
	const res = await fetch(`https://http.cat/${code}`, {
		cf: {
			cacheEverything: true,
			cacheTtlByStatus: { "200-299": 86400, "400-599": 0 },
		}
	})

	if (!res.ok) {
		throw new Error(`http.cat answered ${res.status} for ${code}`)
	}

	return new Uint8Array(await res.arrayBuffer())


}

// Takes the raw bytes of a JPEG (Uint8Array) and returns its size in pixels.
// A JPEG is a list of segments: 0xFF, type, length (2 bytes), data. The size is in the "start of frame" one.
export function getJpegSize(bytes) {
    if (bytes[0] !== 0xff || bytes[1] !== 0xd8) throw new Error("Not a JPEG")

    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
    let offset = 2

    while (offset + 9 <= bytes.length && bytes[offset] === 0xff) {
        const type = bytes[offset + 1]

        // 0xC0 to 0xCF are start of frame, except for these three
        if (type >= 0xc0 && type <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(type)) {
            return { width: view.getUint16(offset + 7), height: view.getUint16(offset + 5) }
        }

        offset += 2 + view.getUint16(offset + 2)
    }

    throw new Error("No size found in JPEG")
}
