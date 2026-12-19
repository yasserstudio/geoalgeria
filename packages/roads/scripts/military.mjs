// Military outlines (landuse=military) as rings, and the two tests the builds use.
// A way with a vertex inside an outline is left out (vertexInMilitary). A way that only
// passes through, segment across an edge, stays: it is a public numbered road, and
// cutting it would leave a gap that marks where the outline is (#658 review,
// 19 Dec). lineInMilitary also counts crossings; the RN build uses it so that a
// simplified line never cuts across an outline the real road goes around.

/** Rings with their bounding box, from the Motorway capture's `military` list. */
export function militaryRings(military) {
  return military.flatMap((m) =>
    m.rings.map((ring) => {
      const xs = ring.map((p) => p[0]), ys = ring.map((p) => p[1]);
      return { id: `${m.type}/${m.id}`, ring, box: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] };
    }),
  );
}

export function pointInRing([x, y], ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

const cross = (ax, ay, bx, by, cx, cy) => (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);

/** Do segments ab and cd touch or cross? */
export function segmentsMeet([ax, ay], [bx, by], [cx, cy], [dx, dy]) {
  const d1 = cross(cx, cy, dx, dy, ax, ay), d2 = cross(cx, cy, dx, dy, bx, by);
  const d3 = cross(ax, ay, bx, by, cx, cy), d4 = cross(ax, ay, bx, by, dx, dy);
  if (((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0))) return true;
  const on = (px, py, qx, qy, rx, ry) => Math.min(px, qx) <= rx && rx <= Math.max(px, qx) && Math.min(py, qy) <= ry && ry <= Math.max(py, qy);
  return (d1 === 0 && on(cx, cy, dx, dy, ax, ay)) || (d2 === 0 && on(cx, cy, dx, dy, bx, by)) || (d3 === 0 && on(ax, ay, bx, by, cx, cy)) || (d4 === 0 && on(ax, ay, bx, by, dx, dy));
}

const boxOf = (coords) => {
  const b = [Infinity, Infinity, -Infinity, -Infinity];
  for (const [x, y] of coords) (b[0] = Math.min(b[0], x)), (b[1] = Math.min(b[1], y)), (b[2] = Math.max(b[2], x)), (b[3] = Math.max(b[3], y));
  return b;
};

/** The id of the first ring with a vertex of the line inside it, or null. */
export function vertexInMilitary(coords, rings) {
  const box = boxOf(coords);
  for (const m of rings) {
    if (box[0] > m.box[2] || box[2] < m.box[0] || box[1] > m.box[3] || box[3] < m.box[1]) continue;
    if (coords.some((p) => pointInRing(p, m.ring))) return m.id;
  }
  return null;
}

/** The id of the first ring a line enters or crosses, or null. */
export function lineInMilitary(coords, rings) {
  const box = boxOf(coords);
  for (const m of rings) {
    if (box[0] > m.box[2] || box[2] < m.box[0] || box[1] > m.box[3] || box[3] < m.box[1]) continue;
    if (coords.some((p) => pointInRing(p, m.ring))) return m.id;
    for (let i = 1; i < coords.length; i++) {
      const a = coords[i - 1], b = coords[i];
      if (Math.max(a[0], b[0]) < m.box[0] || Math.min(a[0], b[0]) > m.box[2] || Math.max(a[1], b[1]) < m.box[1] || Math.min(a[1], b[1]) > m.box[3]) continue;
      for (let k = 1; k < m.ring.length; k++) if (segmentsMeet(a, b, m.ring[k - 1], m.ring[k])) return m.id;
    }
  }
  return null;
}
