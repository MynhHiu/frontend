<script setup>
import { ref } from 'vue'
const {products} = defineProps({
    products: Array
})
const search = ref("")
const isSuccess = ref(true)
</script>

<template>
<div>
    <h1>Danh Sách Sản Phẩm</h1>
    <input class="search-css" type="text" v-model="search" placeholder="search product ."><br>
    <span>{{ search }}</span>
    <div :class="{success : isSuccess , erron : !isSuccess}">Thong bao loi</div>
    <div v-for="product in products" :key="product.id">
      <h3>{{ product.name }}</h3>
      <h3>{{ product.price }}</h3>
      <h3>{{ product.category }}</h3>
      <img :src="product.image" :alt="product.name" style="max-width:200px;"/>
      <hr>
    </div>
  </div>
</template>

<style scoped>
  .search-css{
    width: 1450px;
    height: 30px;
    padding-left: 20px;
    font-size: 20px;
  }
  .success{
    color: green;
  }
  .erron{
    color: rgb(255, 0, 0);
  }
</style>
