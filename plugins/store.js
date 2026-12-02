import createAppStore from '../store'

export default defineNuxtPlugin({
  name: 'store',
  dependsOn: ['api'],
  async setup(nuxtApp) {
    const store = createAppStore()
    const snapshot = useState('mt-store', () => null)
    if (import.meta.server) {
      await store.dispatch('initialize', nuxtApp.$axios)
      snapshot.value = store.state
    } else if (snapshot.value) {
      store.replaceState(snapshot.value)
    }

    nuxtApp.vueApp.use(store)
    return { provide: { store } }
  }
})
