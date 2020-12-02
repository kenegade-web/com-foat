<template>
  <div class="space" id="app">
    <div class="arena">
      <div id="stages" class="stages" />
      <div ref="rules" id="rules">Monkeys</div>
    </div>
  </div>
</template>
<script>
// import '../modules/gameboard.js'
export default {
  async asyncData({ $content }) {
   try{
      const  model = await $content('').only(['stages']).fetch()
      return { model }
    } catch(err){
        console.log(err)
    }
  },
  mounted(){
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


      this.RENDERERS = { maze: this.render_maze, message: this.render_message };
      this.$refs.rules.innerText = [...Array(99).keys()].map(
          (n) =>
            `[data-row="${n}"] { --row: ${n}; } [data-col="${n}"] { --col: ${n}; }`
        )
        .join("\n");

    this.current_stage = subscribable();

      const advance_to_next_stage = () =>
        this.current_stage.next(this.current_stage.deref() + 1);

      this.current_stage.subscribe((stage_num) => {
        const stage = this.stages[stage_num];
        const stage_ele = stage_eles[stage_num];
        stages_ele.style.setProperty("--current-stage", stage_num + 1);
        if (stage.type === "maze") do_stage(stage, stage_ele, stage_num);
    });
      
      this.stages = this.model;
       
      const stages_ele = document.querySelector("#stages");
      const stage_eles = this.stages.map(this.render_stage());
      for (const stage_ele of stage_eles) {
          stages_ele.appendChild(stage_ele);
      }
      const query = document.location.search.replace(/^\?/, "");
      const stage_num = query in this.stages ? parseInt(query) : 0;
      current_stage.next(stage_num);

  },
  data(){
    return{
      wall: "1",
      pellet:"0",
      power_pellet : "2",
      empty: "9",
      BLOCK_TYPES : {
          wall: "wall",
          pellet: "pellet",
          power_pellet: "power-pellet",
      },
      DIRS:{
          ArrowUp: { axis: "row", d: -1 },
          ArrowDown: { axis: "row", d: 1 },
          ArrowLeft: { axis: "col", d: -1 },
          ArrowRight: { axis: "col", d: 1 },
      },
      current_stage:Object,
      RENDERERS:{},
      stages:{},
      model:Object

    }
  },
  methods:{
    combinations(xs, ys) {
        for (const x of xs){
          for (const y of ys) {
            return [x, y]
              }
        }
    },
    are_there_still_pellets(grid){
       !!grid.some((row) => row.some((cell) => cell === this.pellet));
    },
    render_message(stage, id) {
        const container = document.createElement("div");
        container.innerText = stage.message;
        container.addEventListener("click", advance_to_next_stage);
        // Move along, move along...
        const response = fetch(stage.source).then((response) =>
            response.text().then((html) => (container.innerHTML = html))
        );
        return container;
    },
     render_maze(stage, id) {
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
                .map(
                    (cell, col) =>
                    `<div class="cell" data-block-type="${BLOCK_TYPES[cell]}" data-row="${row}" data-col="${col}"></div>`
                )
                .join("")
            )
            .join("");

        const scope = `[data-maze="${id}"]`;
        const rules_ele = maze.appendChild(document.createElement("style"));
        rules_ele.innerText = (stage.graphics || [])
            .map(
                (_) =>
                Array.from(
                    combinations(Array(_.rows).keys(), [...Array(_.cols).keys()]),
                    ([r, c]) =>
                    `${scope} [data-row="${_.row + r}"][data-col="${_.col + c}"]`
                ).join(", ") +
                ` {background-color: transparent; border: none;}
                  ${scope} [data-row="${_.row}"][data-col="${_.col}"] {
                    background-color: transparent;
                    background-image: url("imgs/${_.location}/${_.name}");
                    background-size: cover;
                    transform: rotate(${_.rotate || 0}deg);
                    --block-rows: ${_.rows};
                    --block-cols: ${_.cols};
                  }`
            )
            .join("\n");
        return maze;
    },
    render_message(stage, id) {
        const container = document.createElement("div");
        container.innerText = stage.message;
        container.addEventListener("click", advance_to_next_stage);
        // Move along, move along...
        const response = fetch(stage.source).then((response) =>
            response.text().then((html) => (container.innerHTML = html))
        );
        return container;
    },
    render_stage(stage, stage_number) {
      console.log('stage:'+stage)
        const ele = document.createElement("div");
        ele.setAttribute("class", "stage");
        ele.setAttribute("data-stage", stage_number);
        const container = this.RENDERERS[stage.type](stage, stage_number);
        container.setAttribute("class", stage.type);
        ele.appendChild(container);
        return ele;
    },
    do_stage(stage, stage_ele, stage_number) {
        const maze = stage_ele.querySelector(".maze");
        const grid = stage.maze.map((cols) => [...cols]);
        // Make all teleports automatically bidirectional
        const teleports = stage.teleports ? [
            ...stage.teleports,
            ...stage.teleports.map((_) => ({ from: _.to, to: _.from })),
        ] : [];

        const game = subscribable({ power_ttl: 0 });
        const pacman = subscribable(stage.pacman_start);
        const ghosts = stage.ghosts.map((start) =>
            subscribable({...start, start_row: start.row, start_col: start.col })
        );
        const pacman_ticker = subscribable(0);
        const ghost_ticker = subscribable(0);

        const ROWS = grid.length;
        const COLS = grid[0].length;

        const rows = [...new Array(ROWS).keys()];
        const cols = [...new Array(COLS).keys()];
        const scope = `[data-stage="${stage_number}"]`;

        document.body.addEventListener("keydown", ({ key }) => {
            const p = pacman.deref();
            const dir = DIRS[key];
            if (dir) {
                pacman.next({...p, ...dir });
            }
        });

        let last_pacman_frame = performance.now();
        let last_ghost_frame = performance.now();
        let last_power_tick = performance.now();
        const frame = (now) => {
            if (now - last_power_tick >= 100) {
                last_power_tick = now;
                const g = game.deref();
                if (g.power_ttl > 0)
                    game.next({...g, power_ttl: Math.max(g.power_ttl - 100) });
            }
            if (now - last_pacman_frame >= 100) {
                last_pacman_frame = now;
                pacman_ticker.next();
            }
            if (now - last_ghost_frame >= 100) {
                last_ghost_frame = now;
                ghost_ticker.next();
            }
            requestAnimationFrame(frame);
        };
        requestAnimationFrame(frame);

        const same_cell = (a, b) => a.row === b.row && a.col === b.col;
        const between = (val, min, max) => val >= min && val < max;
        const maybe_move = (thing) => {
            const p = thing.deref();
            const to_row = p.axis === "row" ? p.row + p.d : p.row;
            const to_col = p.axis === "col" ? p.col + p.d : p.col;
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
            const success = in_grid && to_cell !== WALL;
            if (success) thing.next({...p, [p.axis]: p[p.axis] + p.d });
            return { success, to_row, to_col };
        };

        ghost_ticker.subscribe(() => {
            for (const ghost_stream of ghosts) {
                const ghost = ghost_stream.deref();
                let normal_move = true;
                if (ghost.vulnerable && game.deref().power_ttl <= 0) {
                    ghost_stream.next({...ghost, vulnerable: false });
                }
                if (ghost.resetting) {
                    if (
                        game.deref().power_ttl <= 0 ||
                        (ghost.row === ghost.start_row && ghost.col === ghost.start_col)
                    ) {
                        ghost_stream.next({
                            ...ghost,
                            vulnerable: false,
                            resetting: false,
                        });
                    } else {
                        normal_move = false;
                        ghost_stream.next({
                            ...ghost,
                            row: ghost.row + Math.sign(ghost.start_row - ghost.row),
                            col: ghost.col + Math.sign(ghost.start_col - ghost.col),
                        });
                    }
                }
                if (normal_move) {
                    const ghost_moved = maybe_move(ghost_stream);
                    if (!ghost_moved.success || Math.random() < 0.25) {
                        // try a different direction
                        if (Math.random() < 0.5) {
                            ghost_stream.next({
                                ...ghost,
                                axis: ghost.axis === "row" ? "col" : "row",
                            });
                        } else {
                            ghost_stream.next({...ghost, d: -ghost.d });
                        }
                    }
                }
            }
        });

        pacman_ticker.subscribe(() => {
            const pacman_moved = maybe_move(pacman);
            if (pacman_moved.success) {
                const { to_row, to_col } = pacman_moved;
                const cell_type = (grid[to_row] || [])[to_col];
                if (cell_type === POWER_PELLET) {
                    // Turn on invincible state for a period
                    const g = game.deref();
                    game.next({...g, power_ttl: g.power_ttl + 5000 });
                    // Mark each ghost vulnerable, which can reset
                    for (const ghost of ghosts)
                        ghost.next({...ghost.deref(), vulnerable: true });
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
            pacman_ticker.done();
            ghost_ticker.done();
            advance_to_next_stage();
        };
        const check_done = () => {
            if (!are_there_still_pellets(grid)) {
                set_done("win");
                return;
            }
            for (const ghost of ghosts) {
                if (same_cell(pacman.deref(), ghost.deref())) {
                    if (game.deref().power_ttl > 0) {
                        ghost.next({...ghost.deref(), resetting: true });
                        // pacman gets points
                    } else {
                        set_done("lose");
                    }
                    return;
                }
            }
        };
        game.subscribe((g) => {
            maze.setAttribute(
                "data-pacman-power",
                g.power_ttl > 0 ? "true" : "false"
            );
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
            });
        }
    }

  }
}
</script>
