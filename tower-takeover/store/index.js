import data from '@/content/data.yaml'


export const state = () => ({
    data: data,
    delay: false,
    showIntro: false,
})

export const getters = {
    martin: (state) => state.data.martin.name,
}

export const mutations = {
    handleView(state, val) {
        switch (val) {
            case 'next-intro':
                state.showIntro = true
                break
        }
    },
    handleDelay(state) {
        state.delay = true
    },
}

export const actions = {
    handleView: ({ commit }, val) => commit('handleView', val),
    handleDelay: ({ commit }) => commit('handleDelay'),
}