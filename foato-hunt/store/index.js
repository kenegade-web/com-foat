import Vue from "vue";
import Vuex from "vuex";

Vue.use(Vuex);

export default new Vuex.Store({
    state: {
        photoBank: {},
        results: {
            1: {
                photoId: '',
                correct: 0
            },
            2: {
                photoId: '',
                correct: 0
            },
            3: {
                photoId: '',
                correct: 0
            },
            4: {
                photoId: '',
                correct: 0
            },
            5: {
                photoId: '',
                correct: 0
            }
        },
        round: 1,
        score: {

        }
    },
    getters: {},
    mutations: {
        UPDATE_RESULTS(state) {
            return state.results[state.round].correct++;
        },
    },
    actions: {
        registerPhotoClick({ commit }, { photoId, hitspotId }) {
            console.log('errors ' + photoId);
            commit('UPDATE_RESULTS', photoId);
        },
    }
});