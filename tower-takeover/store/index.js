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
      case 'category-1':
        state.view = 'question'
        console.log('one!')
        break
      case 'category-2':
        state.view = 'question'
        console.log('two!')
        break
      case 'category-3':
        state.view = 'question'
        console.log('three!')
        break
      case 'category-4':
        state.view = 'question'
        console.log('four!')
        break
      case 'category-5':
        state.view = 'question'
        console.log('five!')
        break
    }
  },
}

export const actions = {
  handleView: ({ commit }, val) => commit('handleView', val),
  handleDelay: ({ commit }) => commit('handleDelay'),
}
