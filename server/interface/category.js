import Router from '@koa/router';
import axios, { upstreamOrigin } from './utils/axios'

let router = new Router({prefix: '/category'})

router.get('/crumbs', async (ctx) => {

  // let result = await Categroy.findOne({city: ctx.query.city.replace('市', '') || '北京'})
  // if (result) {
  //   ctx.body = {
  //     areas: result.areas,
  //     types: result.types
  //   }
  // } else {
  //   ctx.body = {
  //     areas: [],
  //     types: []
  //   }
  // }

  let {status, data: {areas, types}} = await axios.get(`${upstreamOrigin}/categroy/crumbs`, {
    params: {
      city: ctx.query.city.replace('市', '') || "北京"
    }
  })
  ctx.body = {
    areas: status === 200 ? areas : [],
    types: status === 200 ? types : []
  }
})

export default router;
