export default () => ({
    audioOn: true,
    audioTracks: [
        { "name": "music", "fileName": "theme_music.mp3", "id": 1, "loop": true },
        { "name": "crowd_cheer_short", "fileName": "crowd_cheer_short.mp3", "id": 2, "loop": true },
        // { "name": "endGame", "fileName": "end_game.mp3", "id": 3, "loop": false },
        { "name": "incorrect", "fileName": "incorrect.mp3", "id": 4, "loop": false },
        { "name": "correct", "fileName": "correct.mp3", "id": 6, "loop": false },
        { "name": "tower_grow", "fileName": "tower_grow.mp3", "id": 7, "loop": false },
        { "name": "tower_win", "fileName": "win_ending.mp3", "id": 8, "loop": false },
    ],
    audioId: '',
    audioMode: ''
})
