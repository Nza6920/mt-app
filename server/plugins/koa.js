import { closeKoa } from '../index'

export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('close', closeKoa)
})
