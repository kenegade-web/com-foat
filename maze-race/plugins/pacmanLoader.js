import Vue from 'vue'

Vue.prototype.$pacmanLoader = {
    loadGame() {
        if (process.client) {
            return require(`@/static/gameboard.js`)
        }
    }
}