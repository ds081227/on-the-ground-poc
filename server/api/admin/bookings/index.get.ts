export default defineEventHandler((event) => {
  requireAdminAuth(event)

  return [...store.bookings].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  )
})
