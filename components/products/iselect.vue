<template>
  <div class="m-product-select">
    <dl class="tab">
      <dt>{{ name }}<el-icon class="el-icon--right" aria-hidden="true"><ArrowDown /></el-icon></dt>
      <dd>
        <h3>{{ name }}</h3>
        <span
          v-for="(item,idx) in list"
          :key="idx"
        >{{ item }}</span>
      </dd>
    </dl>
  </div>
</template>

<script>
export default {
  props: {
    name: {
      type:String,
      default:''
    },
    list: {
      type: Array,
      default(){
        return []
      }
    }
  }
}
</script>
