import ElementPlus, { ID_INJECTION_KEY, ZINDEX_INJECTION_KEY } from 'element-plus'
import { ArrowDown, ArrowRight, Location, Search } from '@element-plus/icons-vue'

export default defineNuxtPlugin(({ vueApp }) => {
  vueApp.provide(ID_INJECTION_KEY, { prefix: 0, current: 0 })
  vueApp.provide(ZINDEX_INJECTION_KEY, { current: 0 })
  vueApp.use(ElementPlus)
  vueApp.component('ArrowDown', ArrowDown)
  vueApp.component('ArrowRight', ArrowRight)
  vueApp.component('LocationIcon', Location)
  vueApp.component('SearchIcon', Search)
})
