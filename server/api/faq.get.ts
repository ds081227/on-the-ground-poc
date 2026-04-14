export default defineEventHandler(() => {
  return [...store.faq].sort((a, b) => a.sortOrder - b.sortOrder)
})
