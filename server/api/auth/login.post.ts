export default defineEventHandler(async (event) => {
  const body = await readBody<{ email: string; password: string }>(event)

  if (!body.email || !body.password) {
    throw createError({ statusCode: 400, message: 'Email and password are required' })
  }

  const config = useRuntimeConfig()

  if (body.email === config.adminEmail && body.password === config.adminPassword) {
    setAdminSession(event)
    return { success: true }
  }

  throw createError({ statusCode: 401, message: 'Invalid credentials' })
})
