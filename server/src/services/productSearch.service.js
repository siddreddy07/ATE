// Finds clothes to buy. We ask Google Shopping (through Bright Data) and get back
// name, price, store, link and image for each product.
//
// Usage:
//   import productSearch from "./productSearch.service.js"
//   const answers = await productSearch.search(["white trousers", "black jeans"])
//   // -> [{ query: "white trousers", results: [...], from: "api" }, ...]
//
// "from" says where the answer came from: "cache", "api", "limit" (daily limit reached) or "error".

// Settings come from the .env file
const API_KEY = process.env.BRIGHTDATA_API_KEY
const ZONE = process.env.BRIGHTDATA_SERP_ZONE
const COUNTRY = process.env.BRIGHTDATA_COUNTRY ?? "in"
const DAILY_LIMIT = Number(process.env.SEARCH_DAILY_LIMIT ?? 100) // max paid calls per day
const CACHE_DAYS = Number(process.env.SEARCH_CACHE_DAYS ?? 7) // how long we remember an answer
const RESULTS_PER_CALL = Number(process.env.SEARCH_RESULTS_PER_CALL ?? 20)

// Makes "White Trousers!" and "white trousers" count as the same search
function cleanQuery(query) {
  return String(query).toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(Boolean).join(" ")
}

const cache = new Map() // cleaned query -> { results, savedAt }
let callsToday = 0
let callsDay = "" // the date that callsToday belongs to

// True if we are still allowed to make a paid call today
function canCallApi() {
  const today = new Date().toISOString().slice(0, 10)
  if (callsDay !== today) {
    callsDay = today
    callsToday = 0
  }
  return callsToday < DAILY_LIMIT
}

// One paid call to Bright Data
async function callApi(query) {
  if (!API_KEY) throw new Error("BRIGHTDATA_API_KEY is not set in .env")
  if (!ZONE) throw new Error("BRIGHTDATA_SERP_ZONE is not set in .env")

  callsToday++
  const googleUrl =
    `https://www.google.com/search?q=${encodeURIComponent("men " + query)}` +
    `&tbm=shop&num=${RESULTS_PER_CALL}&gl=${COUNTRY}&hl=en&brd_json=1`

  const response = await fetch("https://ub.api.brightdata.com/request", {
    method: "POST",
    headers: { Authorization: `Bearer ${API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ zone: ZONE, url: googleUrl, country: COUNTRY, format: "raw" }),
  })
  if (!response.ok) throw new Error(`Bright Data answered ${response.status}`)

  // Sometimes Bright Data replies with plain text (like "try again after 60 seconds") instead of JSON
  const text = await response.text()
  let data
  try {
    data = JSON.parse(text)
  } catch {
    throw new Error("Bright Data did not return JSON: " + text.slice(0, 100))
  }

  const results = []
  for (const item of data.shopping ?? []) {
    const image = item.image_url ?? item.image // a web address or base64 text, both work in <img src>
    if (!item.title || !image || !item.link) continue // skip products we can't show or open

    results.push({
      id: item.cid ?? item.link,
      name: item.title,
      store: item.shop,
      price: item.price,
      old_price: item.old_price,
      link: item.link, // Google's page for the product, it lists the store's buy button
      image_url: image,
    })
  }
  return results
}

async function searchOne(query) {
  const key = cleanQuery(query)
  if (!key) return { query, results: [], from: "error" }

  // 1. Searched recently? Use the saved answer.
  const saved = cache.get(key)
  if (saved && Date.now() - saved.savedAt < CACHE_DAYS * 24 * 60 * 60 * 1000) {
    return { query, results: saved.results, from: "cache" }
  }

  // 2. Stop if today's calls are used up
  if (!canCallApi()) return { query, results: [], from: "limit" }

  // 3. Ask Bright Data and save the answer
  try {
    const results = await callApi(key)
    cache.set(key, { results, savedAt: Date.now() })
    return { query, results, from: "api" }
  } catch (error) {
    console.error("Product search failed:", error.message)
    return { query, results: [], from: "error" }
  }
}

// search(["white trousers", "black jeans"], 10) -> one answer per query, in the same order
async function search(queries, limit = 10) {
  const answers = []
  for (const query of queries) {
    const answer = await searchOne(query)
    answers.push({ ...answer, results: answer.results.slice(0, limit) })
  }
  return answers
}

export default { search }
