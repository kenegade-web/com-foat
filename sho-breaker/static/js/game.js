import Phaser from 'phaser'
import Breakout from './breakout2'


function launch(containerId) {

    return new Phaser.Game({
        type: Phaser.AUTO,
        width: 430,
        parent: containerId,
        scale: {
            mode: Phaser.Scale.FIT
        },
        physics: {
            default: 'arcade',
        },
        scene: [Breakout],

    })

}

export default launch
export { launch }