import data from '@/content/index.yml'

export const state = () => ({
    data,
    gsap: false
})

export const getters = {
    // getData: state => state.data,
}

export const mutations = {
    // setData(state, data) {}
    showGsap(state) {
        state.gsap = true
    }
}

export const actions = {
    // async fetchData({ commit }) {}
}
