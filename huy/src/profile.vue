<script setup>
import { ref, onMounted } from 'vue'

const userName = ref('')

onMounted(() => {
  const user = JSON.parse(localStorage.getItem('currentUser'))
  userName.value = user?.userName || ''
})
</script>
<template>
    <h1>Xin Chào, {{ userName }}</h1>
    <div v-if="userName === 'admin'">
        
    </div>
    <div v-else>

    </div>
  <router-link :to="`/`"><h2 class="h5 mb-1">Trang chủ</h2></router-link>
</template>
<style scoped>

</style>