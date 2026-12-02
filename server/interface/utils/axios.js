import axios from 'axios'

const instance = axios.create({
  baseURL: `http://${process.env.HOST||'localhost'}:${process.env.PORT||3000}`,
  timeout: 2000,
  headers: {

  }
})

export const upstreamOrigin = new URL(process.env.MT_UPSTREAM_URL ?? 'http://cp-tools.cn').origin

export default instance
