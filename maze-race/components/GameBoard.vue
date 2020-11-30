<template>
  <div class="space" id="app">
    <div class="arena">
      <div id="stages" class="stages" />
      <div id="rules">Monkeys</div>
    </div>
  </div>
</template>
<script>
// import '../modules/gameboard.js'
export default {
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
      this.current_stage = subscribable()
      const advance_to_next_stage = () =>
        current_stage.next(current_stage.deref() + 1)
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
      current_stage:Object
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
    }

  }
}
</script>
