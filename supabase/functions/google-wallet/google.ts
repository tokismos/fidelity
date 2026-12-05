// Google Wallet: service account sign in, the loyalty class and object, and the "Add to Google Wallet" link.
// Uses only fetch and Web Crypto, so it runs in Deno and in Node.
import type { CardContent, CardField } from "./card.ts"

const API_URL = "https://walletobjects.googleapis.com/walletobjects/v1"
const TOKEN_URL = "https://oauth2.googleapis.com/token"
const SCOPE = "https://www.googleapis.com/auth/wallet_object.issuer"
const SAVE_URL = "https://pay.google.com/gp/v/save/"

export type ServiceAccount = {
  client_email: string
  private_key: string
  private_key_id?: string
}

export type WalletConfig = {
  issuerId: string
  account: ServiceAccount
  imageBaseUrl: string
}

// A Google answer that was not a success. The message is Google's, it never holds a secret.
export class GoogleError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

type Env = (name: string) => string | undefined

const isServiceAccount = (value: unknown): value is ServiceAccount =>
  typeof value === "object" &&
  value !== null &&
  "client_email" in value &&
  typeof value.client_email === "string" &&
  "private_key" in value &&
  typeof value.private_key === "string"

// The Google settings, or null when one is missing or the key file can't be read
export const readWalletConfig = (env: Env): WalletConfig | null => {
  const issuerId = env("GOOGLE_WALLET_ISSUER_ID")?.trim()
  const accountBase64 = env("GOOGLE_WALLET_SERVICE_ACCOUNT_BASE64")?.trim()
  const imageBaseUrl = env("WALLET_IMAGE_BASE_URL")?.trim().replace(/\/+$/, "")
  if (!issuerId || !accountBase64 || !imageBaseUrl) return null

  try {
    const account: unknown = JSON.parse(new TextDecoder().decode(fromBase64(accountBase64)))
    return isServiceAccount(account) ? { issuerId, account, imageBaseUrl } : null
  } catch {
    return null
  }
}

// One class per shop and color: Google puts the background color on the class, and the color of a shop
// depends on its place in each customer's list of shops.
export const classIdFor = (issuerId: string, storeId: string, tone: string) => `${issuerId}.store_${storeId}_${tone}`

// One object per customer card (user_stores row)
export const objectIdFor = (issuerId: string, userStoreId: string) => `${issuerId}.card_${userStoreId}`

// Signing

const fromBase64 = (text: string) => Uint8Array.from(atob(text), (char) => char.charCodeAt(0))

const base64Url = (bytes: Uint8Array) => {
  let binary = ""
  bytes.forEach((byte) => (binary += String.fromCharCode(byte)))
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")
}

const jsonPart = (value: object) => base64Url(new TextEncoder().encode(JSON.stringify(value)))

const keyCache = new Map<string, Promise<CryptoKey>>()

// The service account key is a PKCS #8 PEM file
const signingKey = (pem: string) => {
  const cached = keyCache.get(pem)
  if (cached) return cached

  const body = pem.replace(/-----(BEGIN|END) PRIVATE KEY-----/g, "").replace(/\s+/g, "")
  const key = crypto.subtle.importKey(
    "pkcs8",
    fromBase64(body),
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"],
  )
  keyCache.set(pem, key)
  return key
}

// A JWT signed with RS256 by the service account
export const signJwt = async (account: ServiceAccount, claims: object) => {
  const header = account.private_key_id
    ? { alg: "RS256", typ: "JWT", kid: account.private_key_id }
    : { alg: "RS256", typ: "JWT" }
  const unsigned = `${jsonPart(header)}.${jsonPart(claims)}`
  const key = await signingKey(account.private_key)
  const signature = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(unsigned))
  return `${unsigned}.${base64Url(new Uint8Array(signature))}`
}

const nowSeconds = () => Math.floor(Date.now() / 1000)

// Access token

let cachedToken: { email: string; token: string; expiresAt: number } | null = null

const readError = async (response: Response) => {
  const body: unknown = await response.json().catch(() => null)
  if (typeof body === "object" && body !== null && "error" in body) {
    const error = body.error
    if (typeof error === "string") return error
    if (typeof error === "object" && error !== null && "message" in error && typeof error.message === "string") {
      return error.message
    }
  }
  return `Google answered ${response.status}`
}

// An access token for the Wallet API, kept until a minute before it expires
const accessToken = async (account: ServiceAccount) => {
  if (cachedToken && cachedToken.email === account.client_email && cachedToken.expiresAt > Date.now()) {
    return cachedToken.token
  }

  const issuedAt = nowSeconds()
  const assertion = await signJwt(account, {
    iss: account.client_email,
    scope: SCOPE,
    aud: TOKEN_URL,
    iat: issuedAt,
    exp: issuedAt + 3600,
  })
  const response = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion }),
  })
  if (!response.ok) throw new GoogleError(response.status, await readError(response))

  const body: { access_token?: string; expires_in?: number } = await response.json()
  if (!body.access_token) throw new GoogleError(502, "Google gave no access token")

  cachedToken = {
    email: account.client_email,
    token: body.access_token,
    expiresAt: Date.now() + ((body.expires_in ?? 3600) - 60) * 1000,
  }
  return cachedToken.token
}

// REST

type Resource = Record<string, unknown>

// One Wallet API call. Returns null on 404, throws on any other error.
const walletCall = async (config: WalletConfig, method: string, path: string, body?: Resource) => {
  const token = await accessToken(config.account)
  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  })
  if (response.status === 404) return null
  if (!response.ok) throw new GoogleError(response.status, await readError(response))

  const data: Resource = await response.json()
  return data
}

const classPath = (id?: string) => `/loyaltyClass${id ? `/${encodeURIComponent(id)}` : ""}`
const objectPath = (id?: string) => `/loyaltyObject${id ? `/${encodeURIComponent(id)}` : ""}`

const localized = (value: string) => ({ defaultValue: { language: "en", value } })

const fieldItem = (id: CardField["id"]) => ({
  firstValue: { fields: [{ fieldPath: `object.textModulesData['${id}']` }] },
})

// Front of the card: "Points" next to the reward line, then the purchase card next to what is left.
// An item whose text module is missing is hidden, and an empty row is hidden.
const CARD_ROWS = [
  { twoItems: { startItem: fieldItem("points"), endItem: fieldItem("reward") } },
  { twoItems: { startItem: fieldItem("card"), endItem: fieldItem("to_go") } },
]

export const loyaltyClass = (config: WalletConfig, card: CardContent, classId: string): Resource => ({
  id: classId,
  issuerName: card.issuerName,
  programName: card.programName,
  programLogo: {
    sourceUri: { uri: `${config.imageBaseUrl}/${card.logo}.png` },
    contentDescription: localized(card.issuerName),
  },
  hexBackgroundColor: card.backgroundColor,
  // Google asks to keep sending UNDER_REVIEW, also when the class is already approved
  reviewStatus: "UNDER_REVIEW",
  classTemplateInfo: { cardTemplateOverride: { cardRowTemplateInfos: CARD_ROWS } },
})

export const loyaltyObject = (card: CardContent, objectId: string, classId: string, notify: boolean): Resource => ({
  id: objectId,
  classId,
  state: "ACTIVE",
  accountName: card.holderName,
  loyaltyPoints: { label: "Points", balance: { int: card.points } },
  barcode: { type: "QR_CODE", value: card.barcodeValue, alternateText: card.holderName },
  textModulesData: card.fields.map(({ id, header, body }) => ({ id, header, body })),
  // Google may show a notification when the points change. Only sent when they did, Google allows a few a day.
  ...(notify ? { notifyPreference: "NOTIFY_ON_UPDATE" } : {}),
})

const logoUri = (resource: Resource) => {
  const logo = resource.programLogo
  if (typeof logo !== "object" || logo === null || !("sourceUri" in logo)) return null
  const source = logo.sourceUri
  return typeof source === "object" && source !== null && "uri" in source ? source.uri : null
}

const sameClass = (current: Resource, wanted: Resource) =>
  current.issuerName === wanted.issuerName &&
  current.programName === wanted.programName &&
  String(current.hexBackgroundColor ?? "").toUpperCase() === String(wanted.hexBackgroundColor).toUpperCase() &&
  logoUri(current) === logoUri(wanted) &&
  JSON.stringify(current.classTemplateInfo) === JSON.stringify(wanted.classTemplateInfo)

// Creates the class, or updates it when the shop name, picture or color changed
const saveClass = async (config: WalletConfig, card: CardContent, classId: string) => {
  const wanted = loyaltyClass(config, card, classId)
  const current = await walletCall(config, "GET", classPath(classId))
  if (!current) {
    await walletCall(config, "POST", classPath(), wanted)
  } else if (!sameClass(current, wanted)) {
    await walletCall(config, "PUT", classPath(classId), wanted)
  }
}

const pointsOf = (resource: Resource) => {
  const points = resource.loyaltyPoints
  if (typeof points !== "object" || points === null || !("balance" in points)) return null
  const balance = points.balance
  return typeof balance === "object" && balance !== null && "int" in balance ? Number(balance.int) : null
}

type SaveCard = {
  config: WalletConfig
  card: CardContent
  userStoreId: string
  storeId: string
  // false: only update a card the customer already added
  create: boolean
}

// Makes the class and object match the card and returns the class id. Returns null when the object does not
// exist and create is false.
export const saveCard = async ({ config, card, userStoreId, storeId, create }: SaveCard) => {
  const objectId = objectIdFor(config.issuerId, userStoreId)
  const current = await walletCall(config, "GET", objectPath(objectId))
  if (!current && !create) return null

  // A card keeps the class it was added with, so its color does not jump if the customer's list changes
  const classId =
    current && typeof current.classId === "string" ? current.classId : classIdFor(config.issuerId, storeId, card.tone)
  await saveClass(config, card, classId)

  if (!current) {
    await walletCall(config, "POST", objectPath(), loyaltyObject(card, objectId, classId, false))
    return classId
  }

  const notify = pointsOf(current) !== card.points
  // PUT replaces the whole object, so text modules that are gone are removed
  const updated = await walletCall(config, "PUT", objectPath(objectId), loyaltyObject(card, objectId, classId, notify))
  return updated ? classId : null
}

// The "Add to Google Wallet" link. The class and object already exist, so the signed JWT only names them,
// which keeps the link short.
export const saveLink = async (config: WalletConfig, userStoreId: string, classId: string) => {
  const token = await signJwt(config.account, {
    iss: config.account.client_email,
    aud: "google",
    typ: "savetowallet",
    iat: nowSeconds(),
    origins: [],
    payload: { loyaltyObjects: [{ id: objectIdFor(config.issuerId, userStoreId), classId }] },
  })
  return `${SAVE_URL}${token}`
}
