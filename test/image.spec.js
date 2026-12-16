import { describe, expect, it } from "vitest"
import { getJpegSize } from "../src/image.js"

// Headers of couple cat pictures from http.cat
const CATS = [
    {
        code: 406,
        width: 750,
        height: 600,
        header: "/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAA0JCgsKCA0LCgsODg0PEyAVExISEyccHhcgLikxMC4pLSwzOko+MzZGNywtQFdBRkxOUlNSMj5aYVpQYEpRUk//2wBDAQ4ODhMREyYVFSZPNS01T09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0//wgARCAJYAu4DAREAAhEBAxEB"
    },
    {
        code: 523,
        width: 600,
        height: 750,
        header: "/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAA0JCgsKCA0LCgsODg0PEyAVExISEyccHhcgLikxMC4pLSwzOko+MzZGNywtQFdBRkxOUlNSMj5aYVpQYEpRUk//2wBDAQ4ODhMREyYVFSZPNS01T09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0//wgARCALuAlgDAREAAhEBAxEB"
    }
]

describe("getJpegSize", () => {
    it.each(CATS)("reads $code as $width x $height", ({ width, height, header }) => {
        const bytes = Uint8Array.from(atob(header), (char) => char.charCodeAt(0))
        expect(getJpegSize(bytes)).toEqual({ width, height })
    })
})
