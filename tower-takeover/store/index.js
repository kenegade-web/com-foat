import data from '@/content/data.yaml'

export const state = () => ({
  data: data,
  delay: false,
  view: 'start',
})

export const getters = {
  test: (state) => state.data.test.msg,
}

export const mutations = {
  handleView(state, val) {
    switch (val) {
      case 'next-intro':
        state.view = 'intro'
        break
    }
  },
}

export const actions = {
  handleView: ({ commit }, val) => commit('handleView', val),
}
