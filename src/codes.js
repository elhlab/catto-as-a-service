import { codes, message as messages } from "statuses"

const extraStatusCodesMap = {
    214: "Transformation Applied",
    419: "Page Expired",
    420: "Method Failure",
    444: "No Response",
    450: "Blocked by Windows Parental Controls",
    495: "SSL Certificate Error",
    496: "SSL Certificate Required",
    497: "HTTP Request Sent to HTTPS Port",
    498: "Invalid Token",
    499: "Client Closed Request",
    521: "Web Server Is Down",
    522: "Connection Timed Out",
    523: "Origin Is Unreachable",
    525: "SSL Handshake Failed",
    530: "Site Is Frozen",
    599: "Network Connect Timeout Error"
}

const extraStatusCodes = Object.keys(extraStatusCodesMap).map((code) => Number(code))

// Cattos are missing =(
const CATLESS = [104, 505]
const pool = extraStatusCodes.concat(codes).filter((code) => !CATLESS.includes(code))

export function getRandomStatusCode() {
	return pool[Math.floor(Math.random() * pool.length)]
}

export function getStatusMessage(code) {
	if (CATLESS.includes(code)) return undefined
	return extraStatusCodesMap[code] ?? messages[code]
}
