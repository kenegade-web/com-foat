<template>
<div class="wrap">
    <style id="rules"></style>
    <!-- <nav id="stages-nav">
      <ul>
        <li><a href="?0">prologue</a></li>
        <li><a href="?1">maze 1 (office)</a></li>
        <li><a href="?2">message 1</a></li>
        <li><a href="?3">maze 2 (store)</a></li>
        <li><a href="?4">message 2</a></li>
        <li><a href="?5">maze 3 (warehouse)</a></li>
        <li><a href="?6">epilogue</a></li>
      </ul>
    </nav> -->
    <div class="space" id="app">
      <div class="info">
        <div class="info-wrap" :class="{'hidden':!this.game}">
            <div class="lives-info">
            <p class="lives-label">Lives</p>
            <p class="lives-indicators" id="lives-indicators">
                <span class="life" v-if="lives>2"></span>
                <span class="life" v-if="lives>1"></span>
                <span class="life" v-if="lives>0"></span>
            </p>
            </div>
            <div class="score-info mt-10">
            <p>Score</p>
            <p>
                <span id="score">{{score}}</span>
                <span> miles</span>
            </p>
            </div>
            <div class="level-info mt-10">
            <p>
                <span>Level </span>
                <span id="level-number">1</span>
            </p>
            <p id="level-name">Call Center</p>
            </div>
        </div>
      </div>
      <div class="arena">
        <GameStatus :class="{'hidden':!this.ghost_hit}" @statusClicked="hideStatus" ref="gamestatus"/>
        <div class="stages animated fadeInUp" :class="{'hidden':!this.game}" id="stages"></div>
      </div>
      <div class="controls">
        <div class="control-pad" :class="{'hidden':!this.game}">
          <img class="control-pad-image" src="/imgs/game-pad.svg" />
        </div>
      </div>
    </div>
  </div>
</template>
<script>
// import '../gameboard.js'
export default {
    props:{
        gameStage:Number,
        model:Object
    },
  mounted(){
        // this.$nextTick(()=>{
        this.stages = [this.model["stages"]]
    // })
    this.pacman = 
      async() => {
        const subscribable = (initial) => {
            const listeners = new Set();
            let cached = initial;
            return {
                deref: () => cached,
                subscribe: (listener) => {
                    listeners.add(listener);
                    if (cached !== undefined) listener(cached);
                },
                next: (message) => {
                    cached = message;
                    for (const listener of listeners) listener(message);
                },
                done: () => listeners.clear(),
            };
        };

        const swap_in = (sub, map) => sub.next(map(sub.deref()));
        const merge_in = (sub, dict) => swap_in(sub, (it) => ({...it, ...dict }));

        function* combinations(xs, ys) {
            for (const x of xs)
                for (const y of ys) yield [x, y];
        }

        const WALL = "1";
        const PELLET = "0";
        const POWER_PELLET = "2";
        const GHOST_HOUSE = "8";
        const EMPTY = "9";

        const BLOCK_TYPES = {
            [WALL]: "wall",
            [PELLET]: "pellet",
            [POWER_PELLET]: "power-pellet",
        };

        const UP = { axis: "row", delta: -1 };
        const DOWN = { axis: "row", delta: 1 };
        const LEFT = { axis: "col", delta: -1 };
        const RIGHT = { axis: "col", delta: 1 };
        const KEYS = {
            ArrowUp: UP,
            ArrowDown: DOWN,
            ArrowLeft: LEFT,
            ArrowRight: RIGHT,
            i: UP,
            k: DOWN,
            j: LEFT,
            l: RIGHT,
            // WASD navigation
            w: UP,
            s: DOWN,
            a: LEFT,
            d: RIGHT,
        };

        const are_there_still_pellets = (grid) =>
            !!grid.some((row) => row.some((cell) => cell === PELLET));

        const current_stage = subscribable();
        const advance_to_next_stage = () => swap_in(current_stage, (n) => n + 1);

        

        function render_maze(stage, id) {
            const maze = document.createElement("div");

            const grid = stage.maze.map((cols) => [...cols]);
            const ROWS = grid.length;
            const COLS = grid[0].length;

            maze.setAttribute("data-maze", id);
            maze.style.setProperty("--cols", COLS);
            maze.style.setProperty("--rows", ROWS);
            const blocks = maze.appendChild(document.createElement("div"));
            const pacman = maze.appendChild(document.createElement("div"));
            pacman.setAttribute("class", "pacman");
            pacman.setAttribute("data-name", "pacman");
            stage.ghosts.map((ghost, index) => {
                const ghost_ele = maze.appendChild(document.createElement("div"));
                ghost_ele.setAttribute("class", "ghost");
                ghost_ele.setAttribute("data-name", `ghost${index + 1}`);
                return ghost_ele;
            });
            blocks.setAttribute("class", "blocks");
            blocks.innerHTML = grid
                .map((cells, row) => [...cells]
                    .map((cell, col) => {
                        let classes = "cell";
                        if (stage.classes) {
                            const more = stage.classes.find(
                                (_) => _.row === row && _.col === col
                            );
                            if (more) classes += " " + more.classes;
                        }
                        return `<div class="${classes}" data-block-type="${BLOCK_TYPES[cell]}" data-row="${row}" data-col="${col}"></div>`;
                    })
                    .join("")
                )
                .join("");

            const scope = `[data-maze="${id}"]`;
            const rules_ele = maze.appendChild(document.createElement("style"));
            if (stage.floor) {
                rules_ele.innerText = `${scope}.maze {
                    background-image: url("${stage.floor.image}");
                    }`;
            }
            rules_ele.innerText += (stage.graphics || [])
                .map(
                    (graphic) => [
                        ...combinations(
                            [...Array(graphic.rows).keys()], [...Array(graphic.cols).keys()]
                        ),
                    ]
                    .map(([dr, dc]) => [graphic.row + dr, graphic.col + dc])
                    .filter(
                        ([r, c]) =>
                        !(graphic.except || []).some((_) => _.row === r && _.col === c)
                    )
                    .map(([r, c]) => `${scope} [data-row="${r}"][data-col="${c}"]`)
                    .join(", ") +
                    ` {
                background-color: transparent;
                border: none;
                }
            ${scope} [data-row="${graphic.row}"][data-col="${graphic.col}"] {
            background-color: transparent;
            background-image: url("imgs/${graphic.location}/${graphic.image}");
            background-size: contain;
            background-repeat: no-repeat;
            transform: rotate(${graphic.rotate || 0}deg);
            --block-rows: ${graphic.rows};
            --block-cols: ${graphic.cols};
            }`
                )
                .join("\n");
            return maze;
        }

        const RENDERERS = { maze: render_maze, message: this.render_message };

        function render_stage(stage, stage_number) {
            const ele = document.createElement("div");
            ele.setAttribute("class", "stage");
            ele.setAttribute("data-stage", stage_number);
             const container = RENDERERS[stage.type](stage, stage_number);
            container.setAttribute("class", stage.type);
            ele.appendChild(container);
            return ele;
        }

        // Note that score spans across the stages
        //const score = subscribable(0);
        // Lives is global but gets reset per-stage
        //let lives = this.lives


        let thisObj = this

        function do_stage(stage, stage_ele, stage_number) {
            const maze = stage_ele.querySelector(".maze");
            const grid = stage.maze.map((cols) => [...cols]);
            // Make all teleports automatically bidirectional
            const teleports = stage.teleports ? [
                ...stage.teleports,
                ...stage.teleports.map((_) => ({ from: _.to, to: _.from })),
            ] : [];;
            //lives.next(3); // Each round resets lives to 3
            const power_ttl = subscribable(0);
            const pacman = subscribable(stage.pacman_start);
            const ghosts = stage.ghosts.map((start) =>
                subscribable({...start, start })
            );

            const ROWS = grid.length;
            const COLS = grid[0].length;

            const rows = [...new Array(ROWS).keys()];
            const cols = [...new Array(COLS).keys()];
            const scope = `[data-stage="${stage_number}"]`;

            const is_powered_up = () => power_ttl.deref() > 0;

            document.body.addEventListener("keydown", ({ key }) => {
                const dir = KEYS[key];
                if (dir) merge_in(pacman, dir);
            });

            const tickers = {};

            function register_ticker(name, interval) {
                const stream = subscribable(0);
                tickers[name] = { stream, interval, last: performance.now() };
                return stream;
            }
            setTimeout(() => {
                const frame = (now) => {
                    for (const ticker of Object.values(tickers)) {
                        if (now - ticker.last >= ticker.interval) {
                            ticker.last = now;
                        ticker.stream.next();
                    }
                }
                requestAnimationFrame(frame);
                };
                requestAnimationFrame(frame);
            }, 3000);
            // These are events and should not have "cache" as such
            const pacman_hits_ghost = subscribable();
            const ghost_kills_pacman = subscribable();
            const pacman_kills_ghost = subscribable();
            const pacman_loses_a_life = subscribable();
            const pacman_loses_round = subscribable();

            const pacman_ticker = register_ticker("pacman", 100);
            const ghost_ticker = register_ticker("ghost", 100);
            const power_ttl_ticker = register_ticker("ttl", 100);



            power_ttl_ticker.subscribe(() => {
                if (is_powered_up()) swap_in(power_ttl, (v) => Math.max(0, v - 100));
            });
    

            const same_cell = (a, b) => a.row === b.row && a.col === b.col;
            const between = (val, min, max) => val >= min && val < max;
            // Disallow is an extra cell type that is off limits
            const maybe_move = (thing, disallow) => {
                const p = thing.deref();
                const to_row = p.axis === "row" ? p.row + p.delta : p.row;
                const to_col = p.axis === "col" ? p.col + p.delta : p.col;
                const teleport = teleports.find(
                    (_) => _.from.row === to_row && _.from.col === to_col
                );
                if (teleport) {
                    thing.next({...p, ...teleport.to });
                    return {
                        success: true,
                        to_row: teleport.to.row,
                        to_col: teleport.to.col,
                    };
                }
                const to_cell = (grid[to_row] || [])[to_col];
                const in_grid = between(to_row, 0, ROWS) && between(to_col, 0, COLS);
                const success =
                    in_grid &&
                    to_cell !== WALL &&
                    (disallow === undefined || to_cell !== disallow);
                if (success) thing.next({...p, [p.axis]: p[p.axis] + p.delta });
                return { success, to_row, to_col };
            };

            ghost_ticker.subscribe(() => {
                for (const ghost_stream of ghosts) {
                    const ghost = ghost_stream.deref();
                    if (ghost.vulnerable && !is_powered_up()) {
                        merge_in(ghost_stream, { vulnerable: false });
                    }
                    let normal_move = true;
                    if (ghost.resetting) {
                        if (!is_powered_up() || same_cell(ghost, ghost.start)) {
                            merge_in(ghost_stream, { vulnerable: false, resetting: false });
                        } else {
                            normal_move = false;
                            ghost_stream.next({
                                ...ghost,
                                row: ghost.row + Math.sign(ghost.start.row - ghost.row),
                                col: ghost.col + Math.sign(ghost.start.col - ghost.col),
                            });
                        }
                    }
                    if (normal_move) {
                        const ghost_moved = maybe_move(ghost_stream);
                        // Need to sometimes try a different direction even for success to
                        // avoid getting stuck in a loop.
                        if (!ghost_moved.success || Math.random() < 0.1) {
                            // try a different direction
                            if (Math.random() < 0.5) {
                                ghost_stream.next({
                                    ...ghost,
                                    axis: ghost.axis === "row" ? "col" : "row",
                                });
                            } else {
                                ghost_stream.next({...ghost, delta: -ghost.delta });
                            }
                        }
                    }
                }
            });

            pacman_ticker.subscribe(() => {
                const pacman_moved = maybe_move(pacman, GHOST_HOUSE);
                if (pacman_moved.success) {
                    const { to_row, to_col } = pacman_moved;
                    const cell_type = (grid[to_row] || [])[to_col];
                    if (cell_type === POWER_PELLET) {
                        // Turn on invincible state for a period
                        swap_in(power_ttl, (n) => n + 5000);
                        // Mark each ghost vulnerable, which can reset
                        for (const ghost of ghosts) merge_in(ghost, { vulnerable: true });
                    }
                    if ([PELLET, POWER_PELLET].includes(cell_type)) {
                        grid[to_row][to_col] = EMPTY;
                        stage_ele
                            .querySelector(`[data-row="${to_row}"][data-col="${to_col}"]`)
                            .setAttribute("data-block-type", EMPTY);
                    }
                }
            });

            const set_done = (result) => {
                console.log(`you ${result}!`);
                alert(`you ${result}!`);
                // score 20 points for each life you didn't lose
                if (result === "win") thisObj.score += (thisObj.lives * 20);
                // if (result === "win") thisObj.score =+ (swap_in(score, (n) => n + lives * 20);
                pacman_ticker.done();
                ghost_ticker.done();
                advance_to_next_stage();
            };
            const check_done = () => {
                if (!are_there_still_pellets(grid)) {
                    thisObj.score+= 50
                    //swap_in(score, (n) => n +);
                    set_done("win");
                    return;
                }
                for (const ghost of ghosts) {
                    if (same_cell(pacman.deref(), ghost.deref())) {
                        pacman_hits_ghost.next(ghost);
                        return; // you can only hit one ghost at a time
                    }
                }
            };
            pacman_hits_ghost.subscribe((ghost) => {
                if (is_powered_up()) pacman_kills_ghost.next(ghost);
                else ghost_kills_pacman.next(ghost);
            });
            pacman_kills_ghost.subscribe((ghost) => {
                merge_in(ghost, { resetting: true });
                thisObj.score+=5
                // swap_in(score, (n) => n + 5);
            });
            ghost_kills_pacman.subscribe(() => {
                if (thisObj.lives > 0) pacman_loses_a_life.next();
                else pacman_loses_round.next();
            });
            pacman_loses_a_life.subscribe(() => {
                thisObj.showOverlay('ghost_hit')
                thisObj.lives--;
                pacman_ticker.done();
                ghost_ticker.done();
                // reset all characters
            //     merge_in(pacman, stage.pacman_start);
            //    for (const ghost of ghosts)
            //        swap_in(ghost, (it) => ({...it, ...it.start }));
            });
            pacman_loses_round.subscribe(() => {
                set_done("lose");
            });
            // lives.subscribe((count) => {
            //     const lives_ele = document.getElementById("lives-indicators");
            //     lives_ele.setAttribute("data-lives", count);
            // });
            // score.subscribe((value) => {
            //     const score_ele = document.getElementById("score");
            //     score_ele.innerText = value.toString();
            //     //score_ele.offsetWidth = score_ele.offsetWidth;
            //     // Retriggers animation
            //     requestAnimationFrame(() => {
            //         score_ele.classList.remove("score");
            //         requestAnimationFrame(() => {
            //             score_ele.classList.add("score");
            //         });
            //     });
            // });
            power_ttl.subscribe((value) => {
                maze.setAttribute("data-pacman-power", value > 0 ? "true" : "false");
            });

            pacman_ticker.subscribe(check_done);
            ghost_ticker.subscribe(check_done);

            
            const actors = { pacman };
            for (let i = 0; i < ghosts.length; i++) actors[`ghost${i + 1}`] = ghosts[i];

            for (const [name, stream] of Object.entries(actors)) {
                const container = maze.querySelector(`[data-name="${name}"]`);
                stream.subscribe((it) => {
                    container.setAttribute("data-vulnerable", (!!it.vulnerable).toString());
                    container.setAttribute("data-row", it.row);
                    container.setAttribute("data-col", it.col);
                    container.setAttribute("data-axis", it.axis);
                    container.setAttribute("data-delta", it.delta);
                });
            }
        }

        // Map attribute to custom property because CSS can't.
        document.querySelector("#rules").innerText = [...Array(99).keys()]
            .map(
                (n) =>
                `[data-row="${n}"] { --row: ${n}; } [data-col="${n}"] { --col: ${n}; }`
            )
            .join("\n");

        // current_stage.subscribe((stage_num) => {
        //     const stage = this.stages[this.gameStage];
        //     console.log('stage is: '+ stage)
        //     const stage_ele = stage_eles[this.gameStage];
        //     stages_ele.style.setProperty("--current-stage", this.gameStage + 1);
        //     if (stage.type === "maze") do_stage(stage, stage_ele, this.gameStage);
        // });

        this.stages = this.model.stages;

        const stages_ele = document.querySelector("#stages");
        stages_ele.innerHTML = ""

        if(this.stages[this.gameStage].type ==='maze'){

            const stage_element = render_stage(this.stages[this.gameStage], this.gameStage);
        //const stage_eles = this.stages.map(render_stage);
        // for (const stage_ele of stage_eles) {
            //     stages_ele.appendChild(stage_ele);
        // }
        ///STARTING CODE FOR CUSTOM STAGE LOAD
        // const query = document.location.search.replace(/^\?/, "");
            var stage_num = this.gameStage
            console.log(stage_element.type)
            stages_ele.appendChild(stage_element);
            do_stage(this.stages[this.gameStage], stage_element, this.gameStage)
        // this.stages[this.gameStage].type ==='maze' ?  : 
        // current_stage.next(this.gameStage);
        } else{
            this.showOverlay()
        }
    }
    //this.pacman()

  },
  data(){
      return{
          pacman:Object,
          stages:[],
          lives:3,
          score:0,
          game:false,
          ghost_hit:false
      }
  },
    methods:{
        render_message(stage, id) {

        },
        showOverlay(event){
            if(event == 'ghost_hit'){
                this.$refs.gamestatus.setInterstitial()
                this.ghost_hit = true;
            }else{
                this.$emit('showOverlay', event)
            }
        },
        hideStatus(){
            this.ghost_hit = false;
        },
        advance_to_next_stage() {
            //this.swap_in(this.nuxtStage, (n) => n + 1);
        },
    }
}
</script>
