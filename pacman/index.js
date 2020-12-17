(function (global, factory) {
  typeof define === "function" && define.amd
    ? define(["exports"], factory)
    : ((global = global || self), factory());
})(this, async () => {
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

  function* combinations(xs, ys) {
    for (const x of xs) for (const y of ys) yield [x, y];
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

  const DIRS = {
    ArrowUp: { axis: "row", d: -1 },
    ArrowDown: { axis: "row", d: 1 },
    ArrowLeft: { axis: "col", d: -1 },
    ArrowRight: { axis: "col", d: 1 },
    i: { axis: "row", d: -1 },
    k: { axis: "row", d: 1 },
    j: { axis: "col", d: -1 },
    l: { axis: "col", d: 1 },
    // WASD navigation
    w: { axis: "row", d: -1 },
    a: { axis: "row", d: 1 },
    s: { axis: "col", d: -1 },
    d: { axis: "col", d: 1 },
  };

  const are_there_still_pellets = (grid) =>
    !!grid.some((row) => row.some((cell) => cell === PELLET));

  const current_stage = subscribable();
  const advance_to_next_stage = () => swap_in(current_stage, (n) => n + 1);

  function render_message(stage, id) {
    const container = document.createElement("div");
    container.innerText = stage.message;
    container.addEventListener("click", advance_to_next_stage);
    // Move along, move along...
    const response = fetch(stage.source).then((response) =>
      response.text().then((html) => (container.innerHTML = html))
    );
    return container;
  }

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
      .map((cells, row) =>
        [...cells]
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
  background-image: url("assets/${stage.floor.image}");
}`;
    }
    rules_ele.innerText += (stage.graphics || [])
      .map(
        (graphic) =>
          [
            ...combinations(
              [...Array(graphic.rows).keys()],
              [...Array(graphic.cols).keys()]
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
  background-image: url("assets/${graphic.image}");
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

  const RENDERERS = { maze: render_maze, message: render_message };

  function render_stage(stage, stage_number) {
    const ele = document.createElement("div");
    ele.setAttribute("class", "stage");
    if (stage.name) ele.setAttribute("data-stage", stage.name);
    ele.setAttribute("data-stage-number", stage_number);
    const container = RENDERERS[stage.type](stage, stage_number);
    container.setAttribute("class", stage.type);
    ele.appendChild(container);
    return ele;
  }

  // Note that score spans across the stages
  const score = subscribable(0);

  function do_stage(stage, stage_ele, stage_number) {
    const maze = stage_ele.querySelector(".maze");
    const grid = stage.maze.map((cols) => [...cols]);
    // Make all teleports automatically bidirectional
    const teleports = stage.teleports
      ? [
          ...stage.teleports,
          ...stage.teleports.map((_) => ({ from: _.to, to: _.from })),
        ]
      : [];

    const power_ttl = subscribable(0);
    const pacman = subscribable(stage.pacman_start);
    const ghosts = stage.ghosts.map((start) =>
      subscribable({ ...start, start_row: start.row, start_col: start.col })
    );
    const pacman_ticker = subscribable(0);
    const ghost_ticker = subscribable(0);

    const ROWS = grid.length;
    const COLS = grid[0].length;

    const rows = [...new Array(ROWS).keys()];
    const cols = [...new Array(COLS).keys()];
    const scope = `[data-stage-number="${stage_number}"]`;

    document.body.addEventListener("keydown", ({ key }) => {
      const dir = DIRS[key];
      if (dir) swap_in(pacman, (p) => ({ ...p, ...dir }));
    });

    let last_pacman_frame = performance.now();
    let last_ghost_frame = performance.now();
    let last_power_tick = performance.now();
    const frame = (now) => {
      if (now - last_power_tick >= 100) {
        last_power_tick = now;
        if (power_ttl.deref() > 0) swap_in(power_ttl, (v) => Math.max(v - 100));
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
    // Disallow is an extra cell type that is off limits
    const maybe_move = (thing, disallow) => {
      const p = thing.deref();
      const to_row = p.axis === "row" ? p.row + p.d : p.row;
      const to_col = p.axis === "col" ? p.col + p.d : p.col;
      const teleport = teleports.find(
        (_) => _.from.row === to_row && _.from.col === to_col
      );
      if (teleport) {
        thing.next({ ...p, ...teleport.to });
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
      if (success) thing.next({ ...p, [p.axis]: p[p.axis] + p.d });
      return { success, to_row, to_col };
    };

    ghost_ticker.subscribe(() => {
      for (const ghost_stream of ghosts) {
        const ghost = ghost_stream.deref();
        let normal_move = true;
        if (ghost.vulnerable && power_ttl.deref() <= 0) {
          swap_in(ghost_stream, (it) => ({ vulnerable: false }));
        }
        if (ghost.resetting) {
          if (
            power_ttl.deref() <= 0 ||
            (ghost.row === ghost.start_row && ghost.col === ghost.start_col)
          ) {
            swap_in(ghost_stream, (it) => ({
              ...it,
              vulnerable: false,
              resetting: false,
            }));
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
              ghost_stream.next({ ...ghost, d: -ghost.d });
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
          for (const ghost of ghosts)
            swap_in(ghost, (it) => ({ ...it, vulnerable: true }));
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
        swap_in(score, (n) => n + 50);
        set_done("win");
        return;
      }
      for (const ghost of ghosts) {
        if (same_cell(pacman.deref(), ghost.deref())) {
          if (power_ttl.deref() > 0) {
            swap_in(ghost, (it) => ({ ...it, resetting: true }));
            swap_in(score, (n) => n + 5);
          } else {
            set_done("lose");
          }
          return;
        }
      }
    };
    score.subscribe((value) => {
      const score_ele = document.getElementById("score");
      score_ele.innerText = value.toString();
      score_ele.offsetWidth = score_ele.offsetWidth;
      // Retriggers animation
      requestAnimationFrame(() => {
        score_ele.classList.remove("score");
        requestAnimationFrame(() => {
          score_ele.classList.add("score");
        });
      });
    });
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

  current_stage.subscribe((stage_num) => {
    const stage = stages[stage_num];
    const stage_ele = stage_eles[stage_num];
    stages_ele.style.setProperty("--current-stage", stage_num + 1);
    if (stage.type === "maze") do_stage(stage, stage_ele, stage_num);
  });

  const model = await (await fetch("./model.json")).json();
  const { stages } = model;

  const stages_ele = document.querySelector("#stages");
  const stage_eles = stages.map(render_stage);
  for (const stage_ele of stage_eles) {
    stages_ele.appendChild(stage_ele);
  }
  const query = document.location.search.replace(/^\?/, "");
  const stage_num = query in stages ? parseInt(query) : 0;
  current_stage.next(stage_num);
});
