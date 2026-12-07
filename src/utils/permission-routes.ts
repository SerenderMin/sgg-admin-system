import type { RouteRecordRaw } from "vue-router";

const parseRaw = (raw: unknown): unknown[] => {
  if (Array.isArray(raw)) return raw
  if (typeof raw !== 'string') return []
  try {
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  }
  catch {
    return raw.split(',')
  }
}

export const normalizeAllowRoutes = (raw: unknown): Set<string> => {
  const allowed = new Set<string>()
  parseRaw(raw).forEach(e => {
    if (typeof e !== 'string') return
    const name = e.trim().replace(/^["']|["']$/g, '')
    if (!name || /^\d+$/.test(name)) return
    allowed.add(name)
  });
  return allowed
}

export const filterRoute = (route: RouteRecordRaw, allowed: Set<string>): RouteRecordRaw | null => {
  const children = (route.children ?? []).map(child => filterRoute(child, allowed)).filter((child): child is RouteRecordRaw => child !== null)
  if (children.length > 0) return { ...route, children } as RouteRecordRaw
  if (route.children?.length) return null
  const nameMatched = typeof route.name === 'string' && allowed.has(route.name)
  return nameMatched ? ({ ...route } as RouteRecordRaw) : null
}

export const buildAccessibleRoutes = (
  routes: RouteRecordRaw[],
  allowed: Set<string>
): RouteRecordRaw[] => {
  return routes.reduce<RouteRecordRaw[]>((result: RouteRecordRaw[], r) => {
    if (!r.meta?.dynamic) {
      result.push(r)
      return result
    }
    const accessible = filterRoute(r, allowed)
    if (accessible) result.push(accessible)
    return result
  }, [])
}

