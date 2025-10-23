<script setup>
//code chuc nang
import { ref, onMounted } from 'vue' // Thêm onMounted ở đây
import axios from 'axios'
import ThongBao from "./ThongBao.vue";
import TrangThai from "./TrangThai.vue";
import Product from "./product.vue";
import Login from "./login.vue";
import Post from "./post.vue";
import Products from './products.vue';
import demoStore from './demoStore.vue';
import DemoStore from './demoStore.vue';


const posts = ref([])

// onMounted(async () => {
//   const response = await axios.get('http://localhost:3000/posts')
//   if (response.status === 200) {
//     posts.value = response.data
//   }
// })

// const products = ref([
//   {
//     id: "12345",
//     name: "Example Product 1",
//     price: 19.99,
//     category: "Electronics",
//     image: "https://tse3.mm.bing.net/th/id/OIP.KYuOpkpecLMDa8XBEjRhLAHaFj?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
//   },
//   {
//     id: "67890",
//     name: "Example Product 2",
//     price: 24.99,
//     category: "Home & Kitchen",
//     image: "https://tse3.mm.bing.net/th/id/OIP.KYuOpkpecLMDa8XBEjRhLAHaFj?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
//   },
// ])

// const handleDeleteParent = (id) => {
//   console.log('Xóa bài viết có id:', id)  
// }

</script>

<template>
  <!-- <ThongBao/>
  <h1>Xin Chào Bạn</h1><hr>
  <ThongBao message="Thông Báo" /><hr>
  <TrangThai/><hr>
  <Product :products="products"/>
  <Login/><hr> -->
  <!-- <Post @remove="handleDeleteParent"/> <hr> -->
  <!-- <Products/> -->
  <router-view></router-view>
  <DemoStore/>

</template>

<style scoped>
h1{
  font-family: 'Courier New', Courier, monospace;
  color: blue;
  text-align: center;
  text-transform: uppercase;
  text-shadow: 2px 2px 5px red;
  padding: 10px;
  border-radius: 10px;
}

</style>
