import Vue from 'vue'

Vue.prototype.$gameLoader = {
    loadGame() {
        if (process.client) {
            return require(`@/static/gameboard.js`)
        }
    }
}
