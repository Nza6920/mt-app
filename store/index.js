import { createStore } from 'vuex'
import geo from './modules/geo'
import home from './modules/home'

export default function createAppStore() {
  return createStore({
    modules: { geo, home },
    actions: {
      async initialize({ commit, state }, api) {
        const city = '成都市'
        const province = '四川省'
        commit('geo/setPosition', { city, province })

        const [menu, hotPlaces] = await Promise.all([
          api.get('/geo/menu').catch(() => null),
          api.get('/search/hotPlace', {
            params: { city: state.geo.position.city.replace('市', '') }
          }).catch(() => null)
        ])
        commit('home/setMenu', menu?.data?.menu ?? [])
        commit('home/setHotPlace', hotPlaces?.data?.result ?? [])
      }
    }
  })
}
