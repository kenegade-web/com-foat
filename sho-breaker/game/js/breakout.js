import { Scene } from 'phaser';
import Phaser from 'phaser';
import ball from "../assets/img/ball_5.png";
import background from "../assets/img/rectangle.png";

import yellow from "../assets/img/yellowbrick.svg";
// import gray from "../game/assets/img/graybrick.svg";
// import red from "../game/assets/img/redbrick.svg";
// import green from "../game/assets/img/greenbrick.svg";
// import white from "../game/assets/img/whitebrick.svg";
// import blue from "../game/assets/img/bluebrick.svg";


import hiddenImgOne from "../assets/img/hidden-img-one.jpg";
import hiddenImgTwo from "../assets/img/hidden-img-two.jpg";
import hiddenImgThree from "../assets/img/hidden-img-three.jpg";
import hiddenImgFour from "../assets/img/hidden-img-four.png";
import hiddenImgFive from "../assets/img/hidden-img-five.png";
import hiddenImgSix from "../assets/img/hidden-img-six.png";
import hiddenImgSeven from "../assets/img/hidden-img-seven.jpg";
import hiddenImgEight from "../assets/img/hidden-img-eight.jpg";
import hiddenImgNine from "../assets/img/hidden-img-nine.jpg";
import paddle from "../assets/img/paddle.svg"




export default class Breakout extends Scene {
    constructor() {
        super({ key: 'Breakout' })


        const urlString = window.location.search;
        const urlParams = new URLSearchParams(urlString)
        var roundParam = urlParams.get('round')
        var scoreParam = urlParams.get('score')
        console.log('round:' + roundParam)
        this.round = roundParam !== null ? parseInt(roundParam) : 1
            // this.round = 1;
        this.lives = 3;
        this.score = scoreParam !== null ? parseInt(scoreParam) : 0
            // this.score = 0;
        document.getElementById("score_digit").innerHTML = this.score + " MILES";

        this.bricks;
        this.paddle;
        this.ball;

        this.bricksCreate;
        this.newBrick;
        this.brickInfo;
        this.hiddenImage;
        this.gameOverText;
        this.playerWonText;
        this.emitter;
        this.messages = ['Great Job', 'Nice Work', 'Well Played'];
        this.gameEvent = new CustomEvent('gameEvent', { detail: {} });


    }

    preload() {
        this.load.image("ball", ball);

        // this.load.svg("paddle", '../assets/img/paddle.svg');
        // this.load.svg("yellow", "../assets/img/yellowbrick.svg");
        // this.load.svg("gray", "../assets/img/graybrick.svg");
        // this.load.svg("red", "../assets/img/redbrick.svg");
        // this.load.svg("green", "../assets/img/greenbrick.svg");
        // this.load.svg("white", "../assets/img/whitebrick.svg");
        // this.load.svg("blue", "../assets/img/bluebrick.svg");
        // this.load.svg("black", "../assets/img/blackbrick.svg");

        this.load.svg("paddle", '../game/assets/img/paddle.svg');
        this.load.svg("yellow", "../game/assets/img/yellowbrick.svg");
        this.load.svg("gray", "../game/assets/img/graybrick.svg");
        this.load.svg("red", "../game/assets/img/redbrick.svg");
        this.load.svg("green", "../game/assets/img/greenbrick.svg");
        this.load.svg("white", "../game/assets/img/whitebrick.svg");
        this.load.svg("blue", "../game/assets/img/bluebrick.svg");
        this.load.svg("black", "../game/assets/img/blackbrick.svg");

        this.load.image("background", background);


        this.load.image("hiddenImgOne", hiddenImgOne);
        this.load.image("hiddenImgTwo", hiddenImgTwo);
        this.load.image("hiddenImgThree", hiddenImgThree);
        this.load.image("hiddenImgFour", hiddenImgFour);
        this.load.image("hiddenImgFive", hiddenImgFive);
        this.load.image("hiddenImgSix", hiddenImgSix);
        this.load.image("hiddenImgSeven", hiddenImgSeven);
        this.load.image("hiddenImgEight", hiddenImgEight);
        this.load.image("hiddenImgNine", hiddenImgNine);
    }

    create() {


        this.emitter = new Phaser.Events.EventEmitter();

        //  Enable world bounds, but disable the floor
        this.physics.world.setBoundsCollision(true, true, true, false);
        // Adding background image
        this.add.tileSprite(300, 200, 600, 1100, "background");
        let canvas = document.querySelector('canvas');
        canvas.style.borderLeft = '4px double rgb(84 16 14)'
        canvas.style.borderRight = '4px double rgb(84 16 14)'

        // random image behind the bricks
        if (this.round === 1) {
            this.hiddenImage = [
                "hiddenImgOne",
                "hiddenImgTwo",
                "hiddenImgThree",
            ];
            let img = Math.floor(Math.random() * this.hiddenImage.length);
            this.add.tileSprite(207, 115, 0, 0, this.hiddenImage[img]).setScale(.77);;
        } else if (this.round === 2) {
            this.hiddenImage = [
                "hiddenImgFour",
                "hiddenImgFive",
                "hiddenImgSix",
            ];
            let img = Math.floor(Math.random() * this.hiddenImage.length);
            this.add.tileSprite(207, 118, 0, 0, this.hiddenImage[img]).setScale(.79);
            //this.add.tileSprite(205, 120, 245, 145, this.hiddenImage[img]);
        } else if (this.round === 3) {
            this.hiddenImage = [
                "hiddenImgSeven",
                "hiddenImgEight",
                "hiddenImgNine",
            ];
            let img = Math.floor(Math.random() * this.hiddenImage.length);
            this.add.tileSprite(221, 120, 0, 0, this.hiddenImage[img]).setScale(.75);
        }

        // Round wise brick pattern display
        if (this.round === 1) {
            this.initBricks();
        } else if (this.round === 2) {
            this.initBricksTwo();
        } else if (this.round === 3) {
            this.initBricksThree();
        }

        this.ball = this.physics.add
            .image(360, 650, "ball")
            .setCollideWorldBounds(true)
            .setBounce(1, 1);
        this.ball.setCircle(9);
        this.ball.setData("onPaddle", true);

        this.paddle = this.physics.add
            .image(360, 670, "paddle").setScale(.4)
            .setCollideWorldBounds(true)
            .setImmovable();

        //  Our colliders
        this.physics.add.collider(
            this.ball,
            this.bricks,
            this.hitBrick,
            null,
            this
        );
        this.physics.add.collider(
            this.ball,
            this.paddle,
            this.hitPaddle,
            null,
            this
        );

        //  Input events
        this.input.on(
            "pointermove",
            function(pointer) {
                //  Keep the paddle within the game
                this.paddle.x = Phaser.Math.Clamp(pointer.x, 40, 360);

                if (this.ball.getData("onPaddle")) {
                    this.ball.x = this.paddle.x;
                }
            },
            this
        );

        this.input.on(
            "pointerup",
            function() {
                if (this.ball.getData("onPaddle")) {
                    this.ball.setVelocity(-100, -400);
                    this.ball.setData("onPaddle", false);
                }
            },
            this
        );

        // Create game over text
        this.gameOverText = this.add.text(
            this.physics.world.bounds.width / 2,
            this.physics.world.bounds.height / 2,
            "Game Over", {
                fontFamily: "Xfinity Brown",
                fontSize: "50px",
                fill: "#fff",
            }
        );

        this.gameOverText.setOrigin(0.5);

        // Make it invisible until the player loses
        this.gameOverText.setVisible(false);

        // Create the game won text
        this.playerWonText = this.add.text(
            this.physics.world.bounds.width / 2,
            this.physics.world.bounds.height / 2,
            this.messages[this.round - 1], {
                fontFamily: "Xfinity Brown",
                fontSize: "50px",
                fill: "#fff",
            }
        );

        this.playerWonText.setOrigin(0.5);

        // Make it invisible until the player wins
        this.playerWonText.setVisible(false);
    }

    update() {
        if (this.ball.y > 800) {
            this.resetBall();

            // to decrease lives on paddle miss
            if (this.lives != 0) {
                this.lives--;
            }

            if (this.lives === 2) {
                document.getElementById("ball3").style.display = 'none';
            } else if (this.lives === 1) {
                document.getElementById("ball3").style.display = 'none';
                document.getElementById("ball2").style.display = 'none';
            } else {
                document.getElementById("ball3").style.display = 'none';
                document.getElementById("ball2").style.display = 'none';
                document.getElementById("ball1").style.display = 'none';
                this.gameOverText.setVisible(true);

                // Disable ball
                this.ball.disableBody(true, true);
                this.broadcastEvent('gameOver')

                // Delay to reset game level
                // this.time.delayedCall(3000, this.resetLevel, null, this);
            }
        }
    }

    initBricks() {
        this.brickInfo = {
            width: 43,
            height: 20,
            count: {
                row: 6,
                col: 8,
            },
            offset: {
                top: 50,
                left: 100,
            },
            padding: 0,
            color: {
                first: ["blue", "blue", "gray", "gray", "red", "red"],
                second: ["blue", "gray", "gray", "red", "red", "blue"],
                third: ["gray", "gray", "red", "red", "blue", "blue"],
                fourth: ["gray", "red", "red", "blue", "blue", "gray"],
                fifth: ["red", "red", "blue", "blue", "gray", "gray"],
                sixth: ["red", "blue", "blue", "gray", "gray", "red"],
                seventh: ["blue", "blue", "gray", "gray", "red", "red"],
                eighth: ["blue", "gray", "gray", "red", "red", "blue"],
            },
            name: [
                "first",
                "second",
                "third",
                "fourth",
                "fifth",
                "sixth",
                "seventh",
                "eighth",
            ],
        };
        this.bricksCreate = this.physics.add.group();
        for (let c = 0; c < this.brickInfo.count.col; c++) {
            for (let r = 0; r < this.brickInfo.count.row; r++) {
                var brickX =
                    r * (this.brickInfo.width + this.brickInfo.padding) +
                    this.brickInfo.offset.left;
                var brickY =
                    c * (this.brickInfo.height + this.brickInfo.padding) +
                    this.brickInfo.offset.top;
                this.newBrick = this.physics.add.sprite(
                    brickX,
                    brickY,
                    this.brickInfo.color[this.brickInfo.name[c]][r]
                );
                this.physics.world.enable(this.newBrick, Phaser.Physics.ARCADE);
                this.newBrick.body.immovable = true;
                this.newBrick.body.enable = true;
                this.newBrick.setBounceY(1);
                this.bricks = this.bricksCreate.add(this.newBrick);
            }
        }
    }

    initBricksTwo() {
        this.brickInfo = {
            width: 43,
            height: 20,
            count: {
                row: 6,
                col: 9,
            },
            offset: {
                top: 50,
                left: 100,
            },
            padding: 0,
            color: {
                first: ["", "red", "red", "red", "red", ""],
                second: [
                    "red",
                    "yellow",
                    "yellow",
                    "yellow",
                    "yellow",
                    "red",
                ],
                third: [
                    "red",
                    "yellow",
                    "green",
                    "green",
                    "yellow",
                    "red",
                ],
                fourth: ["red", "yellow", "blue", "blue", "yellow", "red"],
                fifth: ["red", "yellow", "blue", "blue", "yellow", "red"],
                sixth: [
                    "red",
                    "yellow",
                    "green",
                    "green",
                    "yellow",
                    "red",
                ],
                seventh: [
                    "red",
                    "yellow",
                    "yellow",
                    "yellow",
                    "yellow",
                    "red",
                ],
                eighth: ["", "red", "red", "red", "red", ""],
                ninth: ["", "", "red", "red", "", ""],
            },
            name: [
                "first",
                "second",
                "third",
                "fourth",
                "fifth",
                "sixth",
                "seventh",
                "eighth",
                "ninth",
            ],
        };
        this.bricksCreate = this.physics.add.group();
        for (let c = 0; c < this.brickInfo.count.col; c++) {
            for (let r = 0; r < this.brickInfo.count.row; r++) {
                var brickX =
                    r * (this.brickInfo.width + this.brickInfo.padding) +
                    this.brickInfo.offset.left;
                var brickY =
                    c * (this.brickInfo.height + this.brickInfo.padding) +
                    this.brickInfo.offset.top;
                if (this.brickInfo.color[this.brickInfo.name[c]][r] == "") {
                    this.newBrick = this.physics.add
                        .sprite(
                            brickX,
                            brickY,
                            this.brickInfo.color[this.brickInfo.name[c]][r]
                        )
                        .setAlpha(0);

                    // Disable collision for brick
                    this.newBrick.body.immovable = false;
                    this.newBrick.body.moves = false;
                    this.newBrick.body.enable = false;
                    this.newBrick.body.destroy();
                } else {
                    this.newBrick = this.physics.add.sprite(
                        brickX,
                        brickY,
                        this.brickInfo.color[this.brickInfo.name[c]][r]
                    );
                    this.physics.world.enable(
                        this.newBrick,
                        Phaser.Physics.ARCADE
                    );
                    this.newBrick.body.immovable = true;
                    this.newBrick.body.enable = true;
                    this.newBrick.setBounceY(1);
                }
                this.bricks = this.bricksCreate.add(this.newBrick);
            }
        }
    }

    initBricksThree() {
        this.brickInfo = {
            width: 43,
            height: 20,
            count: {
                row: 6,
                col: 9,
            },
            offset: {
                top: 50,
                left: 109,
            },
            padding: 0,
            color: {
                first: ["black", "red", "red", "red", "red", "black"],
                second: ["black", "black", "white", "white", "black", "black"],
                third: ["red", "black", "white", "white", "black", "red"],
                fourth: ["red", "white", "black", "black", "white", "red"],
                fifth: ["red", "white", "black", "black", "white", "red"],
                sixth: ["red", "white", "black", "black", "white", "red"],
                seventh: ["red", "black", "white", "white", "black", "red"],
                eighth: ["black", "black", "white", "white", "black", "black"],
                nineth: ["black", "red", "red", "red", "red", "black"],
                // first: ["red", "red", "red", "red", "red", "white"],
                // second: ["red", "red", "red", "red", "red", "white"],
                // third: ["red", "red", "white", "white", "white", "white"],
                // fourth: ["red", "red", "white", "white", "white", "white"],
                // fifth: ["red", "red", "red", "red", "red", "white"],
                // sixth: ["red", "red", "red", "red", "red", "white"],
                // seventh: ["red", "red", "white", "white", "white", "white"],
                // eighth: ["red", "red", "white", "white", "white", "white"],
                // nineth: ["red", "red", "white", "white", "white", "white"],
            },
            name: [
                "first",
                "second",
                "third",
                "fourth",
                "fifth",
                "sixth",
                "seventh",
                "eighth",
                "nineth",
            ],
        };
        this.bricksCreate = this.physics.add.group();
        for (let c = 0; c < this.brickInfo.count.col; c++) {
            for (let r = 0; r < this.brickInfo.count.row; r++) {
                var brickX =
                    r * (this.brickInfo.width + this.brickInfo.padding) +
                    this.brickInfo.offset.left;
                var brickY =
                    c * (this.brickInfo.height + this.brickInfo.padding) +
                    this.brickInfo.offset.top;
                this.newBrick = this.physics.add.sprite(
                    brickX,
                    brickY,
                    this.brickInfo.color[this.brickInfo.name[c]][r]
                );
                this.physics.world.enable(this.newBrick, Phaser.Physics.ARCADE);
                this.newBrick.body.immovable = true;
                this.newBrick.enableBody = true;
                this.newBrick.setBounceY(1);
                this.bricks = this.bricksCreate.add(this.newBrick);
            }
        }
    }
    broadcastEvent(event) {
        if (event == 'roundWin') {
            this.gameEvent = new CustomEvent('gameEvent', {
                detail: {
                    round: this.round,
                    name: 'roundEnd',
                    score: this.score
                }
            });
        } else {
            this.gameEvent = new CustomEvent('gameEvent', {
                detail: {
                    name: 'gameOver',
                    score: this.score
                }
            });
        }

        setTimeout(() => {
            document.dispatchEvent(this.gameEvent)
        }, 1000)
    }
    hitBrick(ball, brick) {
        // Different bricks count setting for every level
        if (this.round === 1) {
            this.score += 1;
        } else if (this.round === 2) {
            this.score += 2;
        } else if (this.round === 3) {
            this.score += 3;
        }
        this.score = this.score > 300 ? this.score = 300 : this.score
        document.getElementById("score_digit").innerHTML = this.score + " MILES";

        var brickCount;
        if (this.round === 3 || this.round === 1) {
            brickCount = 1;
        } else if (this.round === 2) {
            brickCount = 9;
        }
        console.log(this.bricks.countActive())
        if (this.bricks.countActive() === brickCount) {
            // Make player won text visible
            this.playerWonText.setVisible(true);

            // Disable ball
            this.ball.disableBody(true, true);

            // Delay to reset game level
            //this.time.delayedCall(3000, this.resetLevel, null, this);
            this.broadcastEvent('roundWin')
        } else {
            brick.disableBody(true, true);

            // Velocity after hitting the brick
            if (brick.x == 50 || ball.body.touching.down) {
                this.ball.setVelocity(-400, -400);
                this.ball.setBounceY(1);
            } else if (brick.x > 200) {
                this.ball.setVelocity(400, 400);
                this.ball.setBounceY(1);
            } else {
                this.ball.setVelocity(-400, 400);
                this.ball.setBounceX(1);
            }

            // if (brick.x > 200) {
            //     this.ball.setVelocity(300, 300);
            //     this.ball.setBounceY(1);
            // } else {
            //     this.ball.setVelocity(-300, 300);
            //     this.ball.setBounceX(1);
            // }
            this.ball.setAngularVelocity(40);
        }
    }

    resetBall() {
        this.ball.setVelocity(0);
        this.ball.setPosition(this.paddle.x, 640);
        this.ball.setData("onPaddle", true);
    }

    resetLevel() {
        if (this.round !== 3) {
            this.round++;
            this.resetBall();
            if (this.gameOverText.setVisible(true)) {
                this.gameOverText.setVisible(false);
            }

            document.getElementById("ball3").style.display = 'block';
            document.getElementById("ball2").style.display = 'block';
            document.getElementById("ball1").style.display = 'block';

            // this.round = 1;
            // this.score = 0;
            document.getElementById("score_digit").innerHTML = this.score + " MILES";
            this.lives = 3;
            this.scene.restart();
        } else {
            this.gameEvent.detail = {
                round: this.round,
                name: 'gameEnd',
                score: this.score
            }
            setTimeout(() => {
                document.dispatchEvent(this.gameEvent)
            }, 1000)
            this.round = 1;
        }
    }

    resetGame() {
        this.resetBall();
        if (this.gameOverText.setVisible(true)) {
            this.gameOverText.setVisible(false);
        }

        document.getElementById("ball3").style.display = 'block';
        document.getElementById("ball2").style.display = 'block';
        document.getElementById("ball1").style.display = 'block';

        this.round = 1;
        this.score = 0;
        document.getElementById("score_digit").innerHTML = this.score + " MILES";
        this.lives = 3;
        this.scene.restart();
    }

    hitPaddle(ball, paddle) {
        var diff = 0;
        if (ball.x < paddle.x) {
            //  Ball is on the left-hand side of the paddle
            diff = paddle.x - ball.x;
            ball.setVelocityX(-10 * diff);
        } else if (ball.x > paddle.x) {
            //  Ball is on the right-hand side of the paddle
            diff = ball.x - paddle.x;
            ball.setVelocityX(10 * diff);
        } else {
            //  Ball is perfectly in the middle
            //  Add a little random X to stop it bouncing straight up!
            ball.setVelocityX(2 + Math.random() * 10);
        }
    }
}
