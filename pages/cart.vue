<template>
  <div class="page-cart">
    <el-row>
      <el-col
        v-if="cart.length"
        :span="24"
        class="m-cart"
      >
        <list :cart-data="cart" />
        <p>
          应付金额：<em class="money">￥{{ total }}</em>
        </p>
        <div class="post">
          <el-button
            type="primary"
            @click="submit"
          >
            提交订单
          </el-button>
        </div>
      </el-col>
      <el-col
        v-else
        class="empty"
      >
        购物车为空
      </el-col>
    </el-row>
  </div>
</template>

<script>
  import List from '@/components/cart/list.vue'

  export default defineNuxtComponent({
    components: {
      List
    },
    async asyncData(nuxtApp) {
      const id = useRoute().query.id
      const { status, data } = await nuxtApp.$axios.post('/cart/getCart', {
        id
      })
      if (status === 200 && data?.code === 0 && data.data?.name) {
        const { name, price } = data.data
        return {
          cart: [{
            name,
            price,
            count: 1
          }],
          cartNo: id
        }
      }
      return { cart: [], cartNo: null }
    },
    data() {
      return {
        cart: [],
        cartNo: null
      }
    },
    computed: {
      total() {
        let total = 0;
        this.cart.forEach(item => {
          total += item.price * item.count
        })
        return total
      }
    },
    methods: {
      submit: async function () {
        let {status, data: {code, id}} = await this.$axios.post('/order/createOrder', {
          count: this.cart[0].count,
          price: this.cart[0].price,
          id: this.cartNo
        })
        if (status == 200 && code === 0) {
          this.$alert(`恭喜您，已成功下单，订单号:${id}`, '下单成功', {
            confirmButtonText: '确定',
            callback: action => {
              location.href = '/order'
            }
          })
        }
      }
    }

  })
</script>

<style lang="scss">
  @import "@/assets/css/cart/index.scss";
</style>
