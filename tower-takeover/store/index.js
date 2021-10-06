import data from '@/content/data.yaml'

export const state = () => ({
  data: data,
  view: 'start',
})

export const getters = {
  martin: (state) => state.data.martin.name,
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
    }
  },
  // handleButton(state) {
  //   switch (state.view) {
  //     case 'start':
  //       break
  //   }
  // },
}

export const actions = {
  handleView: ({ commit }, val) => commit('handleView', val),
  handleDelay: ({ commit }) => commit('handleDelay'),
}
