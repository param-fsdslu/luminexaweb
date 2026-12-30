/**
 * The geometry of the drawn model town on the portfolio's covers (portfolio/Cover.js): a town plan
 * seen from above at an angle, like an architect's scale model, and a route along
 * its streets.
 *
 * The streets are the whole numbers of a grid. A step along `u` goes down and to
 * the right on screen, one along `v` down and to the left; a block lies between
 * four streets. The same grid always gives the same town.
 */

/* the route's steps: "R" is right and down, "L" left and down, and the small
   letters go back up: "r" up to the right, "l" up to the left */
const STEP = { R: [1, 0], L: [0, 1], r: [0, -1], l: [-1, 0] };

export const walk = (steps, [u, v] = [0, 0]) => {
  const points = [[u, v]];
  for (const step of steps) {
    const [du, dv] = STEP[step];
    u += du;
    v += dv;
    points.push([u, v]);
  }
  return points;
};

const n = (value) => Math.round(value * 10) / 10;
const chance = (u, v, salt) => {
  const s = Math.sin(u * 127.1 + v * 311.7 + salt * 74.7) * 43758.5453;
  return s - Math.floor(s);
};
const every = (value, size) => ((value % size) + size) % size;

/* `view`: where the grid's middle is on screen, and how large a block is */
export const onScreen = ({ x, y, cx, cy }, [u, v]) => [x + (u - v) * cx, y + (u + v) * cy];

/* the route as an SVG path, with its corners rounded */
export const routePath = (view, points) => {
  const corners = points.filter((p, i) => {
    const [a, b] = [points[i - 1], points[i + 1]];
    return !a || !b || b[0] - p[0] !== p[0] - a[0] || b[1] - p[1] !== p[1] - a[1];
  });
  const at = (p) => onScreen(view, p).map(n).join(" ");
  const towards = (p, q) => {
    const far = Math.abs(q[0] - p[0]) + Math.abs(q[1] - p[1]);
    return [p[0] + ((q[0] - p[0]) / far) * 0.45, p[1] + ((q[1] - p[1]) / far) * 0.45];
  };
  return corners
    .map((p, i) => {
      if (!i) return `M ${at(p)}`;
      if (i === corners.length - 1) return `L ${at(p)}`;
      return `L ${at(towards(p, corners[i - 1]))} Q ${at(p)} ${at(towards(p, corners[i + 1]))}`;
    })
    .join(" ");
};

const STREET = 0.15; // from the middle of a street to the block beside it

/**
 * The town, as SVG paths: `ground` first (blocks, parks, water, shadows), then
 * `rows` of buildings from the back to the front, one path for each colour. Blocks
 * in `clear` are left empty; `green` is the share of parks.
 */
export const buildTown = (view, points, width, height, { clear = [], green = 0.1, trees = false } = {}) => {
  const taken = new Set(clear.map(([u, v]) => `${u} ${v}`));
  const { cx, cy } = view;
  const slope = cy / cx;
  const route = points.flatMap((p, i) => {
    const next = points[i + 1];
    return next ? [p, [(p[0] + next[0]) / 2, (p[1] + next[1]) / 2]] : [p];
  }).map((p) => onScreen(view, p));

  const ground = { block: "", park: "", water: "", shadow: "", trees: [] };
  const rows = new Map();
  const quad = (corners, up = 0) =>
    `M${corners.map((p) => {
      const [x, y] = onScreen(view, p);
      return `${n(x)} ${n(y - up)}`;
    }).join("L")}Z`;

  const building = (u, v, w, d, tall) => {
    const row = Math.round((u + v) * 4);
    if (!rows.has(row)) rows.set(row, { left: "", right: "", top: "" });
    const paths = rows.get(row);
    const [left, front, right, back] = [[u, v + d], [u + w, v + d], [u + w, v], [u, v]].map((p) => onScreen(view, p));
    const side = (a, b) => `M${n(a[0])} ${n(a[1])}L${n(b[0])} ${n(b[1])}V${n(b[1] - tall)}L${n(a[0])} ${n(a[1] - tall)}Z`;
    paths.left += side(left, front);
    paths.right += side(front, right);
    paths.top += quad([[u, v], [u + w, v], [u + w, v + d], [u, v + d]], tall);
    // the sun is on the left
    const s = tall * 0.75;
    const to = ([x, y], by = 0) => `${n(x + by)} ${n(y)}`;
    ground.shadow += `M${to(left)}L${to(back)}L${to(back, s)}L${to(right, s)}L${to(front, s)}L${to(front)}Z`;
  };

  const most = Math.ceil((width / cx + height / cy) / 2) + 2;
  const [mu, mv] = [
    Math.round(((width / 2 - view.x) / cx + (height / 2 - view.y) / cy) / 2),
    Math.round(((height / 2 - view.y) / cy - (width / 2 - view.x) / cx) / 2),
  ];
  for (let sum = -2 * most; sum <= 2 * most; sum += 1) {
    for (let u = mu - most; u <= mu + most; u += 1) {
      const v = mu + mv + sum - u;
      const [x, y] = onScreen(view, [u, v]);
      if (x < -cx || x > width + cx || y < -2 * cy || y > height + 60) continue;

      const [a, b] = [STREET, 1 - STREET];
      if (taken.has(`${u} ${v}`)) {
        ground.block += quad([[u + 0.08, v + 0.08], [u + 0.92, v + 0.08], [u + 0.92, v + 0.92], [u + 0.08, v + 0.92]]);
        continue;
      }
      if (every(v, 11) === 4) {
        ground.water += quad([[u, v + 0.08], [u + 1, v + 0.08], [u + 1, v + 0.92], [u, v + 0.92]]);
        continue;
      }
      // nothing may stand in front of the route
      let room = 90;
      for (const [rx, ry] of route) {
        const away = Math.abs(rx - x);
        if (away > cx * 0.95) continue;
        const behind = y + away * slope - ry;
        if (behind > -2) room = Math.min(room, behind - 4);
      }
      const block = [[u + a, v + a], [u + b, v + a], [u + b, v + b], [u + a, v + b]];
      const kind = chance(u, v, 1);
      if (kind < green) {
        ground.park += quad(block);
        if (trees) {
          [[0.3, 0.35], [0.66, 0.3], [0.4, 0.7], [0.72, 0.66]].forEach(([tu, tv], i) => {
            if (chance(u, v, 20 + i) < 0.6) ground.trees.push(onScreen(view, [u + tu, v + tv]).map(n));
          });
        }
        continue;
      }
      ground.block += quad(block);
      // many blocks stay open, and what is built is low
      if (room < 12 || chance(u, v, 2) < 0.4) continue;
      const tall = (salt, from, to) => Math.min(room, (from + chance(u, v, salt) * (to - from)) * (cy / 50));
      const [i, half, wide] = [a + 0.09, 0.24, 0.52]; // the inset, and the sizes of a building
      if (chance(u, v, 9) < 0.45) {
        building(u + i, v + i, wide, wide, tall(3, 12, 34));
      } else if (chance(u, v, 10) < 0.5) {
        building(u + i, v + i, half, wide, tall(4, 24, 58));
        building(u + i + half + 0.04, v + i, half, wide, tall(5, 10, 22));
      } else {
        building(u + i, v + i, wide, half, tall(6, 24, 58));
        building(u + i, v + i + half + 0.04, wide, half, tall(7, 10, 22));
      }
    }
  }
  return { ground, rows: [...rows].sort((p, q) => p[0] - q[0]) };
};
