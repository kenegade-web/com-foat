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
      <div class="info lg:ml-16">
        <div class="info-wrap" :class="{'hidden':!this.game}">
            <div class="lives-info">
            <p class="lives-labe text-5xl mb-3">Lives</p>
            <p class="lives-indicators" id="lives-indicators">
                <span class="life" v-if="lives>2"></span>
                <span class="life" v-if="lives>1"></span>
                <span class="life" v-if="lives>0"></span>
            </p>
            </div>
            <div class="score-info mt-10">
            <p class="text-5xl mb-3">Score</p>
            <p>
                <span id="score" v-html="this.finalScore"></span>
                
            </p>
            </div>
            <div class="level-info mt-10">
            <p>
                <span class="text-5xl mb-3">Level </span>
                <span id="level-number">{{this.gameStage}}</span>
            </p>
            <p id="level-name">{{this.location}}</p>
            </div>
        </div>
      </div>
      <div class="arena w-4/5">
        <GameStartCountdown v-if="this.countdown" @countdownEnd="goAnimate"/>
        <GameStatus :class="{'hidden':!this.ghost_hit && !this.round_end}" @statusClicked="hideStatus" ref="gamestatus"/>
        <div class="stages animated fadeIn" :class="{'hidden':!this.game}" id="stages"></div>
      </div>
      <div class="controls">
        <div class="control-pad-box lg:hidden " :class="{'hidden':!this.game}">
            <div class="control-pad">
                <div class="control" data-dir="up"></div>
                <div class="control" data-dir="down"></div>
                <div class="control" data-dir="left"></div>
                <div class="control" data-dir="right"></div>
            </div>
        </div>
      </div>
    </div>
    
  </div>
</template>
<script>
// import '../gameboard.js'
export default {
    props:{
        model:Object
    },
    mounted(){
        // this.$nextTick(()=>{
        this.stages = [this.model["stages"]]
    // })
    this.registerTickers = ()=>{
        this.pacman_ticker = this.register_ticker("pacman", 100);
        this.ghost_ticker = this.register_ticker("ghost", 100);
        this.power_ttl_ticker = this.register_ticker("ttl", 100);
    }
    this.subscribable = (initial) => {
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
    this.frame = (now) => {
            for (const ticker of Object.values(this.tickers)) {
                if (now - ticker.last >= ticker.interval) {
                    ticker.last = now;
                ticker.stream.next();
            }
        }
  
    };

        //requestAnimationFrame(this.frame);
    this.pacman = 
      async() => {
        this.done = false;
        this.isPaused = true;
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
        const DIRS = { UP, DOWN, LEFT, RIGHT }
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

        const current_stage = this.subscribable();

        this.registerTickers()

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
            const power_ttl = thisObj.subscribable(0);
            const pacman = thisObj.subscribable(stage.pacman_start);
            const ghosts = stage.ghosts.map((start) =>
                thisObj.subscribable({...start, start })
            );

            const ROWS = grid.length;
            const COLS = grid[0].length;

            const rows = [...new Array(ROWS).keys()];
            const cols = [...new Array(COLS).keys()];
            const scope = `[data-stage="${stage_number}"]`;

            const is_powered_up = () => power_ttl.deref() > 0;

            document.body.addEventListener("mousedown", (event) => {
              if (event.target.matches(".control[data-dir]")) {
                const dir = DIRS[event.target.getAttribute("data-dir").toUpperCase()];
                if (dir) merge_in(pacman, dir);
              }
            });
            document.body.addEventListener("keydown", ({ key }) => {
                const dir = KEYS[key];
                if (dir) merge_in(pacman, dir);
            });

            const tickers = {};

            // function register_ticker(name, interval) {
            //     const stream = thisObj.subscribable(0);
            //     tickers[name] = { stream, interval, last: performance.now() };
            //     return stream;
            // }

            // These are events and should not have "cache" as such
            const pacman_hits_ghost = thisObj.subscribable();
            const ghost_kills_pacman = thisObj.subscribable();
            const pacman_kills_ghost = thisObj.subscribable();
            const pacman_loses_a_life = thisObj.subscribable();
            const pacman_loses_round = thisObj.subscribable();

            // const pacman_ticker = register_ticker("pacman", 100);
            // const ghost_ticker = register_ticker("ghost", 100);
            // const power_ttl_ticker = register_ticker("ttl", 100);

           // thisObj.registerTickers()

            thisObj.power_ttl_ticker.subscribe(() => {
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
                // if (success) thing.next({...p, [p.axis]: p[p.axis] + p.delta });
                // help make turns easier.  if you're unable to make the attempted move
                    // because it's blocked, but you would have been able to make it from your
                    // previous location, allow the move as if from the previous location
                    if (thing === pacman && to_cell === WALL && p.prev) {
                        const to_row = p.axis === "row" ? p.prev.row + p.delta : p.prev.row;
                        const to_col = p.axis === "col" ? p.prev.col + p.delta : p.prev.col;
                        const to_cell = (grid[to_row] || [])[to_col];
                        const in_grid = between(to_row, 0, ROWS) && between(to_col, 0, COLS);
                        const success =
                        in_grid &&
                        to_cell !== WALL &&
                        (disallow === undefined || to_cell !== disallow);
                        if (success) {
                        merge_in(thing, {
                            ...p.prev,
                            [p.axis]: p.prev[p.axis] + p.delta,
                            prev: null,
                        });
                        return { success, to_row, to_col };
                        }
                    }
                    const prev = { row: p.row, col: p.col };
                    if (success) thing.next({ ...p, [p.axis]: p[p.axis] + p.delta, prev });

                return { success, to_row, to_col };
            };

            thisObj.ghost_ticker.subscribe(() => {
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

            thisObj.pacman_ticker.subscribe(() => {
                const pacman_moved = maybe_move(pacman, GHOST_HOUSE);
                if (pacman_moved.success) {
                    const { to_row, to_col } = pacman_moved;
                    const cell_type = (grid[to_row] || [])[to_col];
                    if (cell_type === POWER_PELLET) {
                        // Turn on invincible state for a period
                        thisObj.playAudio('trill_up')

                        swap_in(power_ttl, (n) => n + 5000);
                        // Mark each ghost vulnerable, which can reset
                        for (const ghost of ghosts) merge_in(ghost, { vulnerable: true });
                    }
                    if ([PELLET, POWER_PELLET].includes(cell_type)) {
                        grid[to_row][to_col] = EMPTY;
                        stage_ele
                            .querySelector(`[data-row="${to_row}"][data-col="${to_col}"]`)
                            .setAttribute("data-block-type", EMPTY);
                        thisObj.score++
                        thisObj.playAudio('dot')
                    }
                }
            });

            const set_done = (result) => {
                stages_ele.innerHTML = ""
                console.log(`you ${result}!`);
                //alert(`you ${result}!`);
                // score 20 points for each life you didn't lose
                // if (result === "win") thisObj.score+= 60 
                // thisObj.score += Math.floor(160 + (thisObj.lives * 20));

                result === "win" ? thisObj.score+= 10 
                : result == "gamewin" ? thisObj.score += Math.floor(10 + (thisObj.lives * 20)) 
                : null
                // if (result === "win") thisObj.score =+ (swap_in(score, (n) => n + lives * 20);
                thisObj.pacman_ticker.done();
                thisObj.ghost_ticker.done();
                thisObj.advance_to_next_stage(result);
            };
            const check_done = () => {
                if (thisObj.done){
                    thisObj.showOverlay('roundWin')
                    thisObj.pacman_ticker.done();
                    thisObj.ghost_ticker.done();

                    setTimeout(() => {
                        set_done("win");
                        thisObj.round_end = false
                    }, 4000);
                    return;
                }
                if (!are_there_still_pellets(grid) && thisObj.gameStage == 3) {
                    thisObj.pacman_ticker.done();
                    thisObj.ghost_ticker.done();
                    thisObj.showOverlay('roundWin')
                    setTimeout(() => {
                        set_done("gamewin");
                    }, 5000);
                    return;
                } else if(!are_there_still_pellets(grid)){
                    thisObj.showOverlay('roundWin')
                    thisObj.pacman_ticker.done();
                    thisObj.ghost_ticker.done();
                    setTimeout(() => {
                        set_done("win");
                        thisObj.round_end = false
                    }, 6000);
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
                thisObj.playAudio('trill_up')
                // swap_in(score, (n) => n + 5);
            });
            ghost_kills_pacman.subscribe(() => {
                if (thisObj.lives > 0) pacman_loses_a_life.next();
                else pacman_loses_round.next();
            });
            pacman_loses_a_life.subscribe(() => {
                thisObj.showOverlay('ghost_hit')
                thisObj.lives--;

                // reset all characters
               thisObj.isPaused = true;
                merge_in(pacman, stage.pacman_start);
                for (const ghost of ghosts)
                    swap_in(ghost, (it) => ({...it, ...it.start }));
            });
            pacman_loses_round.subscribe(() => {
                set_done("lose");
            });

            power_ttl.subscribe((value) => {
                maze.setAttribute("data-pacman-power", value > 0 ? "true" : "false");
            });

            thisObj.pacman_ticker.subscribe(check_done);
            thisObj.ghost_ticker.subscribe(check_done);
            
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

        this.stages = this.model.stages;

        const stages_ele = document.querySelector("#stages");
        stages_ele.innerHTML = ""

        if(this.stages[this.gameStage].type ==='maze'){

            const stage_element = render_stage(this.stages[this.gameStage], this.gameStage);

            var stage_num = this.gameStage
            stages_ele.appendChild(stage_element);
            do_stage(this.stages[this.gameStage], stage_element, this.gameStage)

        } else{
            this.showOverlay()
        }
    }
  },
  data(){
      return{
          audioTracks:JSON,
          pacman:Object,
          registerTickers:Object,
          subscribable:Object,
          frame:Object,
          tickers:{},
          pacman_ticker:Object,
          gameTimer:Object,
          isPaused:false,
          ghost_ticker:Object,
          power_ttl_ticker:Object,
          stages:[],
          gameStage:1,
          lives:3,
          score:0,
          game:false,
          countdown:false,
          ghost_hit:false,
          round_end:false,
          done:false
      }
  },
  computed:{
      finalScore(){
        if(this.score > 300){
            return 300+' miles<br><small>Max Score!</small>'
        } 
        return this.score + '<span> miles</span>'
      },
      location(){
          return this.gameStage == 1 ? 'Call Center' 
          : this.gameStage == 2 ? 'Xfinity Store' 
          : 'Tech Garage' 
    }
  },
    methods:{
        render_message(stage, id) {

        },
        register_ticker(name, interval) {
            const stream = this.subscribable(0);
            this.tickers[name] = { stream, interval, last: performance.now() };
            return stream;
        },
        showOverlay(event){
            this.killAudio('music')
            if(event == 'ghost_hit'){
                this.ghost_hit = true;
                this.$refs.gamestatus.setTimer()
                this.playAudio('fail_1')
            } else if(event=='roundWin'){
                this.playAudio('round_end')
                this.round_end = true
                this.$refs.gamestatus.roundEnd = true
                this.$refs.gamestatus.dot = 2
                this.$refs.gamestatus.setTimer()
            } else{
                this.score > 250 ? this.playAudio('end_success') : this.playAudio('game_over')
                this.$emit('showOverlay', event)
            }
        },
        playAudio(audioClip){
        this.$parent.playAudio(audioClip)
        },
        killAudio(audioClip){
        this.$parent.killAudio(audioClip)
        },
        hideStatus(){
            this.$refs.gamestatus.setInterstitial()
            this.ghost_hit = false
            this.round_end = false
            this.isPaused = false
        },
        advance_to_next_stage(result) {
            this.game = false
            this.showOverlay(result)
            this.gameStage++
            //this.swap_in(this.nuxtStage, (n) => n + 1);
        },
        goAnimate(){
            this.playAudio('music')
            this.countdown = false
            this.isPaused = false
            this.gameTimer = setInterval(this.goGame, 75)
        },
        goGame(){
            if(!this.isPaused)
                requestAnimationFrame(this.frame);
        }
    }
}
</script>
