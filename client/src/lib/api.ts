import axios from "axios"

import { mockAllOutfits, mockRecommend, mockUpload } from "@/lib/mockApi"
import type { Item, Outfit, Recommendation } from "@/types"

// No VITE_API_URL means no backend yet: use the in-browser mock.
const USE_MOCK = !import.meta.env.VITE_API_URL

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "/api",
  timeout: 20000,
})

// Fire and forget: wakes a sleeping server.
export const pingServer = () => (USE_MOCK ? Promise.resolve() : http.get("/health").catch(() => undefined))

export const uploadItem = (sessionId: string, file: File): Promise<Item> => {
  if (USE_MOCK) return mockUpload(file)
  const body = new FormData()
  body.append("session_id", sessionId)
  body.append("photo", file)
  return http.post<Item>("/items", body).then((r) => r.data)
}

export const updateItem = (sessionId: string, item: Item): Promise<Item> =>
  USE_MOCK
    ? Promise.resolve(item)
    : http.patch<Item>(`/items/${item._id}`, { session_id: sessionId, ...item }).then((r) => r.data)

export const deleteItem = (sessionId: string, id: string): Promise<void> =>
  USE_MOCK ? Promise.resolve() : http.delete(`/items/${id}`, { params: { session_id: sessionId } }).then(() => undefined)

// The real server already has the items for this session, so only the mock needs them passed in.
export const recommend = (sessionId: string, items: Item[]): Promise<Recommendation> =>
  USE_MOCK ? mockRecommend(items) : http.post<Recommendation>("/recommend", { session_id: sessionId }).then((r) => r.data)

// Every outfit for the current photos (the "All staples" page). The real server already has the items for the session.
export const allOutfits = (sessionId: string, items: Item[]): Promise<Outfit[]> =>
  USE_MOCK ? mockAllOutfits(items) : http.get<Outfit[]>("/outfits", { params: { session_id: sessionId } }).then((r) => r.data)
