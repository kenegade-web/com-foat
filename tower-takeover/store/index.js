import data from '@/content/data.yaml'

export const state = () => ({
  data: data,
  view: 'start',
})

export const getters = {
  categories: (state) => state.data.categories,
}

export const mutations = {
  handleView(state, val) {
    switch (val) {
      case 'next-intro':
        state.view = 'intro'
        break
      case 'next-howto':
        state.view = 'howto'
        break
      case 'next-select':
        state.view = 'select'
        break
    }
  },
}

export const actions = {
  handleView: ({ commit }, val) => commit('handleView', val),
  handleDelay: ({ commit }) => commit('handleDelay'),
}
