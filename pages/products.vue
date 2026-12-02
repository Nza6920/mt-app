<template>
  <el-row class="page-product">
    <el-col :span="19">
      <crumbs :keyword="keyword" />
      <categroy
        :types="types"
        :areas="areas"
      />
      <list :list="list" />
    </el-col>
    <el-col :span="5">
      <amap
        v-if="point.length"
        :width="230"
        :height="290"
        :point="point"
      />
    </el-col>
  </el-row>
</template>

<script>
  import Crumbs from '../components/products/crumbs'
  import Categroy from '../components/products/categroy'
  import List from '../components/products/list'
  import Amap from '../components/public/map'

  export default defineNuxtComponent({
    components: {
      Crumbs,
      Categroy,
      List,
      Amap
    },
    data() {
      return {
        list: [],
        types: [],
        areas: [],
        keyword: '',
        point: ''
      }
    },
    async asyncData(nuxtApp) {
      const keyword = useRoute().query.keyword || ''
      let city = nuxtApp.$store.state.geo.position.city
      let {status: status, data: {count, pois}} = await nuxtApp.$axios.get('/search/resultsByKeywords', {
        params: {
          keyword,
          city
        }
      })
      let {status: status2, data: {areas, types}} = await nuxtApp.$axios.get('/category/crumbs', {
        params: {
          city
        }
      })

      if (status === 200 && count > 0 && status2 === 200) {
        return {
          list: pois.filter(item => item.photos.length).map(item => {
            return {
              type: item.type,
              img: item.photos[0].url,
              name: item.name,
              comment: Math.floor(Math.random() * 10000),
              rate: Number(item.biz_ext.rating),
              price: Number(item.biz_ext.cost),
              scene: item.tag,
              tel: item.tel,
              status: '可订明日',
              location: item.location,
              module: item.type.split(';')[0]
            }
          }),
          keyword,
          areas: areas.filter(item => item.type !== '').slice(0, 5),
          types: types.filter(item => item.type !== '').slice(0, 5),
          point: (pois.find(item => item.location)?.location || '').split(',')
        }
      }
      return { list: [], types: [], areas: [], keyword, point: [] }
    }
  })
</script>
<style lang="scss">
  @import "@/assets/css/products/index.scss";
</style>
