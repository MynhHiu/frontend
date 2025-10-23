<script setup>
import { computed } from 'vue';
import { useStore } from 'vuex';
const store = useStore()
const demo = computed(() => store.getters.count)
console.log('demo', store)
const handleButtonIncrease = () => {
    // store.commit('increment')
    store.dispatch('incrementAsyns')
}
const handleButtonDecrease = () => {
    store.commit('decrease')
    store.dispatch("")
}
</script>
<template>
    <h1>Demo Vuex</h1>
    <h2>Data here: {{ demo }}</h2>
    <button @click="handleButtonDecrease" class="btn btn-primary">-</button>
    <button @click="handleButtonIncrease" class="btn btn-primary">+</button>
</template>
<style scoped>
</style>