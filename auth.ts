import jwt from 'jsonwebtoken'
export type JwtAccess = { sub: string; role: string }
export function sign(payload: JwtAccess) {
  const access = jwt.sign(payload, process.env.JWT_ACCESS_SECRET!, { expiresIn: '2h' })
  return access
}
export function verify(token: string): JwtAccess {
  return jwt.verify(token, process.env.JWT_ACCESS_SECRET!) as JwtAccess
}
export function requireAdmin(headers: Headers) {
  const auth = headers.get('authorization') || ''
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null
  if (!token) throw new Response('Unauthorized', { status: 401 })
  let payload: JwtAccess
  try { payload = verify(token) } catch { throw new Response('Unauthorized', { status: 401 }) }
  if (payload.role !== 'admin') throw new Response('Forbidden', { status: 403 })
  return payload
}
