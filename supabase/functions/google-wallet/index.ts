// Puts a customer's loyalty card of one shop into Google Wallet and keeps it up to date.
//
// POST { action: "link", storeId }         -> { url }      the caller is the customer
// POST { action: "sync", userId, storeId } -> { updated }  the caller is the shop owner or the customer
import { createClient } from "npm:@supabase/supabase-js@2.117.2"
import { buildCard } from "./card.ts"
import { loadCard } from "./data.ts"
import { GoogleError, readWalletConfig, saveCard, saveLink } from "./google.ts"

type Body = { action: "link"; storeId: string } | { action: "sync"; userId: string; storeId: string }

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

const isId = (value: unknown): value is string => typeof value === "string" && UUID.test(value)

const parseBody = (value: unknown): Body | null => {
  if (typeof value !== "object" || value === null || !("action" in value) || !("storeId" in value)) return null
  if (!isId(value.storeId)) return null
  if (value.action === "link") return { action: "link", storeId: value.storeId }
  if (value.action === "sync" && "userId" in value && isId(value.userId)) {
    return { action: "sync", userId: value.userId, storeId: value.storeId }
  }
  return null
}

const json = (status: number, body: object) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } })

const fail = (status: number, error: string) => json(status, { error })

const admin = createClient(Deno.env.get("SUPABASE_URL") ?? "", Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "", {
  auth: { persistSession: false, autoRefreshToken: false },
})

const isStoreOwner = async (storeId: string, userId: string) => {
  const { data, error } = await admin.from("stores").select("id").eq("id", storeId).eq("owner_id", userId)
  if (error) throw error
  return data.length > 0
}

const handle = async (req: Request) => {
  if (req.method !== "POST") return fail(405, "Only POST is allowed.")

  const jwt = req.headers.get("Authorization")?.replace(/^Bearer\s+/i, "")
  if (!jwt) return fail(401, "Please sign in again.")
  const { data: auth } = await admin.auth.getUser(jwt)
  const callerId = auth.user?.id
  if (!callerId) return fail(401, "Please sign in again.")

  const body = parseBody(await req.json().catch(() => null))
  if (!body) return fail(400, "The request is not valid.")

  const userId = body.action === "link" ? callerId : body.userId
  if (body.action === "sync" && userId !== callerId && !(await isStoreOwner(body.storeId, callerId))) {
    return fail(403, "You can't update this card.")
  }

  const loaded = await loadCard({ admin, userId, storeId: body.storeId })
  if (!loaded) {
    if (body.action === "link") return fail(403, "You have no card in this shop.")
    return json(200, { updated: false })
  }

  const config = readWalletConfig((name) => Deno.env.get(name))
  if (!config) return fail(503, "Google Wallet is not set up")

  const card = buildCard(loaded.input)
  const classId = await saveCard({
    config,
    card,
    userStoreId: loaded.userStoreId,
    storeId: body.storeId,
    create: body.action === "link",
  })

  if (body.action === "sync") return json(200, { updated: classId !== null })
  if (!classId) return fail(502, "Google Wallet could not save the card.")
  return json(200, { url: await saveLink(config, loaded.userStoreId, classId) })
}

Deno.serve(async (req) => {
  try {
    return await handle(req)
  } catch (error) {
    if (error instanceof GoogleError) {
      console.error(`Google Wallet error ${error.status}: ${error.message}`)
      return fail(502, "Google Wallet could not save the card.")
    }
    console.error(error instanceof Error ? error.message : "Unknown error")
    return fail(500, "Something went wrong.")
  }
})
