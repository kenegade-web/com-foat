import { Scene } from 'phaser';
import Phaser from 'phaser';
import ball from "../assets/img/ball_5.png";
// import paddle from "../assets/img/paddle.png";
import background from "../assets/img/rectangle.png";
import blue from "../assets/img/blue-brick.png";
import silver from "../assets/img/silver-brick.png";
import brown from "../assets/img/brown-brick.png";
import orange from "../assets/img/orange-brick.png";
import white from "../assets/img/white-brick.png";
import hiddenImgOne from "../assets/img/hidden-img-one.png";
import hiddenImgTwo from "../assets/img/hidden-img-two.png";
import hiddenImgThree from "../assets/img/hidden-img-three.png";
import hiddenImgFour from "../assets/img/hidden-img-four.png";
import hiddenImgFive from "../assets/img/hidden-img-five.png";
import hiddenImgSix from "../assets/img/hidden-img-six.png";
import hiddenImgSeven from "../assets/img/hidden-img-seven.png";
import hiddenImgEight from "../assets/img/hidden-img-eight.png";
import hiddenImgNine from "../assets/img/hidden-img-nine.png";




export default class Breakout extends Scene {

    constructor() {
        super({ key: 'Breakout' })
        this.score = 0;
        document.getElementById("score_digit").innerHTML = this.score + " MILES";

        this.round = 1;
        this.lives = 3;


        this.bricks;
        this.paddle;
        this.ball;

        this.bricksCreate;
        this.newBrick;
        this.brickInfo;
        this.hiddenImage;
        this.gameOverText;
        this.playerWonText;
        this.emitter = new Phaser.Events.EventEmitter();

    }

    preload() {

        this.load.image("ball", ball);
        this.load.svg("paddle", "../game/assets/img/paddle.svg");
        this.load.svg("yellow", "../game/assets/img/yellowbrick.svg");
        this.load.image("background", background);
        this.load.image("blue", blue);
        this.load.image("silver", silver);
        this.load.image("brown", brown);
        this.load.image("orange", orange);
        this.load.image("white", white);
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
        //  Enable world bounds, but disable the floor
        this.physics.world.setBoundsCollision(true, true, true, false);
        // Adding background image
        this.add.tileSprite(300, 200, 600, 1100, "background");

        // random image behind the bricks
        if (this.round === 1) {
            this.hiddenImage = [
                "hiddenImgOne",
                "hiddenImgTwo",
                "hiddenImgThree",
            ];
            let img = Math.floor(Math.random() * this.hiddenImage.length);
            this.add.tileSprite(200, 120, 245, 145, this.hiddenImage[img]);
        } else if (this.round === 2) {
            this.hiddenImage = [
                "hiddenImgFour",
                "hiddenImgFive",
                "hiddenImgSix",
            ];
            let img = Math.floor(Math.random() * this.hiddenImage.length);
            this.add.tileSprite(205, 120, 245, 145, this.hiddenImage[img]);
        } else if (this.round === 3) {
            this.hiddenImage = [
                "hiddenImgSeven",
                "hiddenImgEight",
                "hiddenImgNine",
            ];
            let img = Math.floor(Math.random() * this.hiddenImage.length);
            this.add.tileSprite(230, 125, 245, 160, this.hiddenImage[img]);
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
        this.ball.setCircle(10);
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
            "You won!", {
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

                // Delay to reset game level
                this.time.delayedCall(3000, this.resetLevel, null, this);
            }
        }
    }

    initBricks() {
        this.brickInfo = {
            width: 40,
            height: 19,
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
                first: ["blue", "blue", "silver", "silver", "brown", "brown"],
                second: ["blue", "silver", "silver", "brown", "brown", "blue"],
                third: ["silver", "silver", "brown", "brown", "blue", "blue"],
                fourth: ["silver", "brown", "brown", "blue", "blue", "silver"],
                fifth: ["brown", "brown", "blue", "blue", "silver", "silver"],
                sixth: ["brown", "blue", "blue", "silver", "silver", "brown"],
                seventh: ["blue", "blue", "silver", "silver", "brown", "brown"],
                eighth: ["blue", "silver", "silver", "brown", "brown", "blue"],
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
            width: 44,
            height: 19.5,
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
                first: ["", "brown", "brown", "brown", "brown", ""],
                second: [
                    "brown",
                    "yellow",
                    "yellow",
                    "yellow",
                    "yellow",
                    "brown",
                ],
                third: [
                    "brown",
                    "yellow",
                    "orange",
                    "orange",
                    "yellow",
                    "brown",
                ],
                fourth: ["brown", "yellow", "blue", "blue", "yellow", "brown"],
                fifth: ["brown", "yellow", "blue", "blue", "yellow", "brown"],
                sixth: [
                    "brown",
                    "yellow",
                    "orange",
                    "orange",
                    "yellow",
                    "brown",
                ],
                seventh: [
                    "brown",
                    "yellow",
                    "yellow",
                    "yellow",
                    "yellow",
                    "brown",
                ],
                eighth: ["", "brown", "brown", "brown", "brown", ""],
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
            width: 40,
            height: 20,
            count: {
                row: 6,
                col: 9,
            },
            offset: {
                top: 50,
                left: 130,
            },
            padding: 0,
            color: {
                first: ["brown", "brown", "brown", "brown", "brown", "white"],
                second: ["brown", "brown", "brown", "brown", "brown", "white"],
                third: ["brown", "brown", "white", "white", "white", "white"],
                fourth: ["brown", "brown", "white", "white", "white", "white"],
                fifth: ["brown", "brown", "brown", "brown", "brown", "white"],
                sixth: ["brown", "brown", "brown", "brown", "brown", "white"],
                seventh: ["brown", "brown", "white", "white", "white", "white"],
                eighth: ["brown", "brown", "white", "white", "white", "white"],
                nineth: ["brown", "brown", "white", "white", "white", "white"],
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

    hitBrick(ball, brick) {
        // Different bricks count setting for every level
        this.emitter.emit("helloDeveloper")
        console.log(this.emitter.emit('helloDeveloper'));
        var brickCount;
        if (this.round === 3 || this.round === 1) {
            brickCount = 1;
        } else if (this.round === 2) {
            brickCount = 4;
        }

        if (this.bricks.countActive() === brickCount) {
            if (this.round != 3) {
                this.round++;
            } else if (this.round === 3) {
                this.round = 1;
            }

            // Make player won text visible
            this.playerWonText.setVisible(true);

            // Disable ball
            this.ball.disableBody(true, true);

            // Delay to reset game level
            this.time.delayedCall(3000, this.resetLevel, null, this);
        } else {
            brick.disableBody(true, true);
            this.score += 2;
            document.getElementById("score_digit").innerHTML = this.score + " MILES";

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
        this.resetBall();
        if (this.gameOverText.setVisible(true)) {
            this.gameOverText.setVisible(false);
        }



        document.getElementById("ball3").style.display = 'block';
        document.getElementById("ball2").style.display = 'block';
        document.getElementById("ball1").style.display = 'block';
        this.score = 0;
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