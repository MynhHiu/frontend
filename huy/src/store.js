import { createStore } from "vuex";
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
//Create a new store instance.
const store = createStore({
  state: {
    count: 0
  },
  getters: {
    count: state => state.count
  },
  mutations: {
    increment(state) {
      state.count++
    },
    decrease(state) {
      state.count--
    }
  },
  actions: {
    increment(context) {
        context.commit('increment')
    },
    async incrementAsyns(context){
        await sleep(3000)
        context.commit('increment')
    }
  }
})

export default store