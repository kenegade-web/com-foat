export default () => ({
    audioOn: true,
    audioTracks: [
        { "name": "music", "fileName": "music.mp3", "id": 1, "loop": true },
        { "name": "button_click", "fileName": "button_click.mp3", "id": 3, "loop": false },
        { "name": "incorrect", "fileName": "wrong_answer.mp3", "id": 4, "loop": false },
        { "name": "question_fail", "fileName": "question_fail.mp3", "id": 5, "loop": false },
        { "name": "correct", "fileName": "correct_answer.mp3", "id": 6, "loop": false },
        { "name": "fly_in", "fileName": "fly_in_phones.mp3", "id": 9, "loop": false },
    ],
    audioId: '',
    audioMode: '',
    volume: 1
})
