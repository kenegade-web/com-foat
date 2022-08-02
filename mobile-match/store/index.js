import data from '@/content/index.yml'

export const state = () => ({
    data,
    view: 'intro',
    round: 1,
})

export const getters = {
    introData: state => state.data.intro,
    howtoData: state => state.data.howto,
    questionData: state => state.data.questions[`round-${state.round}`][0],
}

export const mutations = {

    handleView(state) {
        switch(state.view) {
            case 'intro':
                state.view = 'howto'
                break
            case 'howto':
                state.view = 'game'
                break
        }
}

}

export const actions = {
    // async fetchData({ commit }) {}
}
