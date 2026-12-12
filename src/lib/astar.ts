export type Cell = [number, number];

// A* on an 8-connected grid with an octile-distance heuristic. Diagonal moves need both
// neighbouring cells free, so the route never clips a corner. Returns [] if there is no route.
export function planPath(start: Cell, goal: Cell, isFree: (x: number, y: number) => boolean): Cell[] {
  const key = ([x, y]: Cell) => `${x},${y}`;
  const heuristic = ([x, y]: Cell) => {
    const dx = Math.abs(x - goal[0]);
    const dy = Math.abs(y - goal[1]);
    return Math.max(dx, dy) + (Math.SQRT2 - 1) * Math.min(dx, dy);
  };

  const cost = new Map([[key(start), 0]]);
  const parent = new Map<string, Cell>();
  const closed = new Set<string>();
  const open = [{ cell: start, f: heuristic(start) }];

  while (open.length) {
    open.sort((a, b) => a.f - b.f);
    const { cell } = open.shift()!;
    const id = key(cell);
    if (closed.has(id)) continue;
    closed.add(id);

    if (id === key(goal)) {
      const path = [cell];
      while (parent.has(key(path[0]))) path.unshift(parent.get(key(path[0]))!);
      return path;
    }

    const [x, y] = cell;
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        if ((!dx && !dy) || !isFree(x + dx, y + dy) || !isFree(x + dx, y) || !isFree(x, y + dy)) continue;
        const next: Cell = [x + dx, y + dy];
        const g = cost.get(id)! + Math.hypot(dx, dy);
        if (g < (cost.get(key(next)) ?? Infinity)) {
          cost.set(key(next), g);
          parent.set(key(next), cell);
          open.push({ cell: next, f: g + heuristic(next) });
        }
      }
    }
  }
  return [];
}
