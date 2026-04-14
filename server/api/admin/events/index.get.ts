export default defineEventHandler((event) => {
  requireAdminAuth(event)

  return [...store.events].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  )
})
