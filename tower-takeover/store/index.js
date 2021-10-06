import data from '@/content/data.yaml'

export const state = () => ({
  data: data,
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
}
