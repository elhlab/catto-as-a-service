const CARD = { width: 1242, height: 621, padding: 20, fontSize: 40, border: 2 }
const PHOTO = { top: 85, height: 516 }

// All sizes in pixels of the original image.
// w/h: full image, top/left: where the crop starts, cw/ch: crop size.
// Each crop sits a pixel or so inside the photo so none of the image's
// black frame shows. Tall images have several frame layouts, so the tall
// crop cuts a little more to fit all of them.
const CROPS = {
	normal: { w: 750, h: 600, top: 52, left: 76, cw: 597, ch: 394 },
    tall: { w: 600, h: 750, top: 70, left: 61, cw: 479, ch: 488 }
}

// Cats whose frame sits somewhere else.
const CROP_OVERRIDES = {
	414: { w: 600, h: 750, top: 33, left: 135, cw: 354, ch: 549 },
    495: { w: 600, h: 750, top: 72, left: 121, cw: 360, ch: 480 },
    496: { w: 750, h: 600, top: 81, left: 78, cw: 596, ch: 337 }
}

const escapeXml = (text) => text.replace(/[<>&"']/g, (char) => `&#${char.charCodeAt(0)};`)

function getCrop(code, size) {
    if (CROP_OVERRIDES[code] !== undefined) {
        return CROP_OVERRIDES[code]
    }

    return size.height > size.width ? CROPS.tall : CROPS.normal
}

export function createCattoSvg({ code, message, image, size }) {
    const title = `${code}, ${message}.`.toLowerCase()
	const crop = getCrop(code, size)

    // Long titles shrink to stay on one line. A monospace character is about 0.6em wide.
    const maxWidth = CARD.width - CARD.padding * 2
    const fontSize = Math.min(CARD.fontSize, maxWidth / (title.length * 0.61))

    const width = Math.min(maxWidth, PHOTO.height * (crop.cw / crop.ch))
    const height = width * (crop.ch / crop.cw)
    const x = (CARD.width - width) / 2
    const y = PHOTO.top + (PHOTO.height - height) / 2
    const half = CARD.border / 2

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${CARD.width}" height="${CARD.height}" viewBox="0 0 ${CARD.width} ${CARD.height}">
    <rect width="100%" height="100%" fill="#000"/>
    <text x="50%" y="62" fill="#fff" font-family="'Roboto Mono', Menlo, Consolas, monospace" font-size="${fontSize}" text-anchor="middle">${escapeXml(title)}</text>
    <svg x="${x}" y="${y}" width="${width}" height="${height}" viewBox="${crop.left} ${crop.top} ${crop.cw} ${crop.ch}">
        <image href="data:image/jpeg;base64,${image}" width="${crop.w}" height="${crop.h}"/>
    </svg>
    <rect x="${x + half}" y="${y + half}" width="${width - CARD.border}" height="${height - CARD.border}" fill="none" stroke="#fff" stroke-width="${CARD.border}"/>
</svg>`
}
