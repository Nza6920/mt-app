export default defineNuxtRouteMiddleware(async () => {
  const { status, data } = await useNuxtApp().$axios.get('/users/exit')
  if (status === 200 && data?.code === 0) {
    return navigateTo('/')
  }
})
