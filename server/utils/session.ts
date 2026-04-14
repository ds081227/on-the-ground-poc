import type { H3Event } from 'h3'

const SESSION_COOKIE = 'otg-admin-session'
const SESSION_TOKEN = 'authenticated'

export function setAdminSession(event: H3Event) {
  setCookie(event, SESSION_COOKIE, SESSION_TOKEN, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24,
    path: '/',
  })
}

export function clearAdminSession(event: H3Event) {
  deleteCookie(event, SESSION_COOKIE, { path: '/' })
}

export function requireAdminAuth(event: H3Event) {
  const token = getCookie(event, SESSION_COOKIE)
  if (token !== SESSION_TOKEN) {
    throw createError({ statusCode: 401, message: 'Unauthorized' })
  }
}

export function isAdminAuthenticated(event: H3Event): boolean {
  return getCookie(event, SESSION_COOKIE) === SESSION_TOKEN
}
