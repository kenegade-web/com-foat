import data from '@/content/index.yml'

export const state = () => ({
  data,
})

export const getters = {
  intro: (state) => state.data.intro,
}

export const mutations = {}

export const actions = {}
