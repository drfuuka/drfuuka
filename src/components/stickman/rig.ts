/**
 * The stickman rig. Every figure on the site is posed and drawn here, live, on
 * a 2D canvas: noodle limbs solved with two-bone IK, a big white head and the
 * thick plum outline of the films. One figure stands about 88 units tall and
 * its origin is the ground point between the feet.
 */

const INK = "#17111F";
const SKIN = "#FFFFFF";
const OUTLINE = 3;

export type Pose = {
  hipX: number;
  hipY: number;
  /** Torso tilt from vertical, in radians. Positive leans the way he faces. */
  lean: number;
  /** Head tilt on top of the torso's. */
  head: number;
  farHandX: number;
  farHandY: number;
  nearHandX: number;
  nearHandY: number;
  farFootX: number;
  farFootY: number;
  nearFootX: number;
  nearFootY: number;
  lookX: number;
  lookY: number;
  /** 0 is wide open, 1 is closed. */
  lid: number;
  /** 0 is a smirk, 1 is a shout. */
  mouth: number;
  brow: number;
  squashX: number;
  squashY: number;
};

export type Costume = {
  coat: string;
  trousers: string;
  boots: string;
  top: "messy" | "tricorn" | "short" | "beret" | "straw";
  topColor: string;
  glasses?: boolean;
  detail?: "hoodie" | "buttons" | "collar" | "overalls";
};

export type Prop = "umbrella" | "laptop" | "megaphone" | "brush";

export const costumes = {
  mike: { coat: "#E5412D", trousers: "#2B3A67", boots: "#FFFFFF", top: "messy", topColor: "#3B2331", detail: "hoodie" },
  gent: { coat: "#2C3F8F", trousers: "#ECEAF3", boots: "#5B3A2A", top: "tricorn", topColor: "#1E2450", detail: "buttons" },
  coder: { coat: "#FFFFFF", trousers: "#1F4FD8", boots: "#E5412D", top: "short", topColor: "#17111F", glasses: true, detail: "collar" },
  director: { coat: "#4A3F63", trousers: "#17111F", boots: "#FFC629", top: "beret", topColor: "#E5412D", detail: "collar" },
  farmer: { coat: "#4F7CC2", trousers: "#4F7CC2", boots: "#7A4B2C", top: "straw", topColor: "#F2D27A", detail: "overalls" },
} satisfies Record<string, Costume>;

export type CostumeName = keyof typeof costumes;

/* ---------- Poses ---------- */

const STAND: Pose = {
  hipX: 0,
  hipY: -33,
  lean: 0,
  head: 0,
  farHandX: -14,
  farHandY: -31,
  nearHandX: 14,
  nearHandY: -31,
  farFootX: -6,
  farFootY: 0,
  nearFootX: 5,
  nearFootY: 0,
  lookX: 0.4,
  lookY: 0,
  lid: 0.4,
  mouth: 0,
  brow: 0,
  squashX: 1,
  squashY: 1,
};

const blink = (t: number, base: number) => (t % 3.7 < 0.13 ? 1 : base);

export function mix(a: Pose, b: Pose, amount: number): Pose {
  const u = Math.min(1, Math.max(0, amount));
  const out = { ...a };
  for (const key of Object.keys(a) as (keyof Pose)[]) {
    out[key] = a[key] + (b[key] - a[key]) * u;
  }
  return out;
}

export const poses = {
  idle(t: number): Pose {
    const breath = Math.sin(t * 2.4);
    return {
      ...STAND,
      hipY: -33 + breath * 0.7,
      head: Math.sin(t * 0.9) * 0.05,
      farHandY: -31 + breath * 0.9,
      nearHandY: -31 + breath * 0.9,
      lid: blink(t, 0.4),
    };
  },

  wave(t: number): Pose {
    return {
      ...poses.idle(t),
      nearHandX: 27 + Math.sin(t * 10) * 4,
      nearHandY: -68,
      mouth: 0.7,
      lid: blink(t, 0),
      brow: -1.5,
      head: 0.08,
    };
  },

  run(phase: number, effort = 1): Pose {
    const foot = (p: number) => [
      Math.cos(p) * 14 * effort,
      -Math.max(0, -Math.sin(p)) * 11 * effort,
    ];
    const [farX, farY] = foot(phase);
    const [nearX, nearY] = foot(phase + Math.PI);
    return {
      ...STAND,
      hipY: -32 - Math.abs(Math.sin(phase)) * 3.5 * effort,
      lean: 0.24 * effort,
      head: -0.14 * effort,
      farFootX: farX,
      farFootY: farY,
      nearFootX: nearX,
      nearFootY: nearY,
      farHandX: 5 - Math.cos(phase) * 16 * effort,
      farHandY: -40,
      nearHandX: 7 + Math.cos(phase) * 16 * effort,
      nearHandY: -40,
      lookX: 0.9,
      lid: 0.15,
    };
  },

  crouch(): Pose {
    return {
      ...STAND,
      hipY: -21,
      lean: 0.2,
      farHandX: -17,
      farHandY: -26,
      nearHandX: -4,
      nearHandY: -24,
      lookY: -0.6,
      lid: 0.1,
      squashX: 1.07,
      squashY: 0.92,
    };
  },

  leap(): Pose {
    return {
      ...STAND,
      hipY: -35,
      lean: 0.1,
      farHandX: -26,
      farHandY: -66,
      nearHandX: 28,
      nearHandY: -68,
      farFootX: -13,
      farFootY: -9,
      nearFootX: 9,
      nearFootY: -14,
      lookX: 0.8,
      lid: 0,
      mouth: 1,
      brow: -2,
      squashX: 0.95,
      squashY: 1.07,
    };
  },

  /** Origin is the edge he sits on; the legs hang over it. */
  sitTyping(t: number): Pose {
    return {
      ...STAND,
      hipX: 0,
      hipY: -4,
      lean: 0.12,
      head: 0.1,
      farFootX: 15 + Math.sin(t * 2.1) * 3,
      farFootY: 29,
      nearFootX: 21 + Math.sin(t * 2.1 + 1.8) * 3,
      nearFootY: 27,
      farHandX: 18 + Math.sin(t * 15) * 1.3,
      farHandY: -15,
      nearHandX: 22,
      nearHandY: -15 + Math.sin(t * 18) * 1.2,
      lookX: 0.8,
      lookY: 0.8,
      lid: blink(t, 0.35),
    };
  },

  hang(t: number): Pose {
    const sway = Math.sin(t * 1.3);
    return {
      ...STAND,
      hipX: -sway * 2,
      hipY: -31,
      lean: sway * 0.09,
      nearHandX: 23,
      nearHandY: -68,
      farHandX: -17,
      farHandY: -38 + sway * 3,
      farFootX: -8 - sway * 4,
      farFootY: -1,
      nearFootX: 1 - sway * 4,
      nearFootY: 2,
      lookY: 0.5,
      lid: blink(t, 0.45),
    };
  },

  shout(t: number): Pose {
    const beat = Math.max(0, Math.sin(t * 5));
    return {
      ...poses.idle(t),
      lean: 0.1 + beat * 0.05,
      nearHandX: 22,
      nearHandY: -57,
      farHandX: -24,
      farHandY: -50 - beat * 8,
      mouth: 0.4 + beat * 0.6,
      lid: 0.1,
      brow: 1.5,
    };
  },

  kneel(): Pose {
    return {
      ...STAND,
      hipX: -5,
      hipY: -17,
      lean: 0.08,
      farFootX: -26,
      farFootY: -1,
      nearFootX: -22,
      nearFootY: 0,
      farHandX: 11,
      farHandY: -43,
      nearHandX: 13,
      nearHandY: -42,
      lid: 0.5,
    };
  },

  /** Sungkem: kneeling, hands together, forehead to the hands. */
  sungkem(t: number): Pose {
    return {
      ...poses.kneel(),
      hipY: -16 + Math.sin(t * 2) * 0.4,
      lean: 1.28,
      head: 0.52,
      farHandX: 39,
      farHandY: -4,
      nearHandX: 42,
      nearHandY: -4,
      lid: 1,
    };
  },
};

/* ---------- Drawing ---------- */

type Point = [number, number];

function joint(a: Point, b: Point, bone: number, direction: number): Point {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const distance = Math.hypot(dx, dy) || 0.001;
  const lift = Math.sqrt(Math.max(0, bone * bone - (distance * distance) / 4));
  return [
    (a[0] + b[0]) / 2 + (-dy / distance) * lift * direction,
    (a[1] + b[1]) / 2 + (dx / distance) * lift * direction,
  ];
}

export type Figure = {
  x: number;
  y: number;
  scale: number;
  pose: Pose;
  costume: Costume;
  prop?: Prop;
  flip?: boolean;
  /** Colour of a sticker edge behind the figure, for dark backgrounds. */
  rim?: string;
};

export function drawFigure(ctx: CanvasRenderingContext2D, figure: Figure) {
  if (figure.rim) paint(ctx, figure, figure.rim);
  paint(ctx, figure, null);
}

function paint(ctx: CanvasRenderingContext2D, figure: Figure, rim: string | null) {
  const { pose, costume, prop } = figure;

  ctx.save();
  ctx.translate(figure.x, figure.y);
  ctx.scale(
    figure.scale * pose.squashX * (figure.flip ? -1 : 1),
    figure.scale * pose.squashY
  );
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  const shape = (trace: () => void, fill: string, width = OUTLINE) => {
    ctx.beginPath();
    trace();
    ctx.fillStyle = rim ?? fill;
    ctx.strokeStyle = rim ?? INK;
    ctx.lineWidth = rim ? width + 5 : width;
    ctx.fill();
    ctx.stroke();
  };

  const mark = (trace: () => void, width: number, color = INK) => {
    if (rim) return;
    ctx.beginPath();
    trace();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  };

  const limb = (a: Point, b: Point, bone: number, direction: number, fill: string) => {
    const bend = joint(a, b, bone, direction);
    // Overshooting the joint turns two straight bones into one soft noodle.
    const cx = bend[0] * 1.6 - ((a[0] + b[0]) / 2) * 0.6;
    const cy = bend[1] * 1.6 - ((a[1] + b[1]) / 2) * 0.6;
    const trace = () => {
      ctx.moveTo(a[0], a[1]);
      ctx.quadraticCurveTo(cx, cy, b[0], b[1]);
    };
    ctx.beginPath();
    trace();
    ctx.strokeStyle = rim ?? INK;
    ctx.lineWidth = rim ? 12.5 : 7.5;
    ctx.stroke();
    mark(trace, 3, fill);
  };

  const hip: Point = [pose.hipX, pose.hipY];
  const up: Point = [Math.sin(pose.lean), -Math.cos(pose.lean)];
  const side: Point = [Math.cos(pose.lean), Math.sin(pose.lean)];
  const along = (height: number, across: number): Point => [
    hip[0] + up[0] * height + side[0] * across,
    hip[1] + up[1] * height + side[1] * across,
  ];

  const farHand: Point = [pose.farHandX, pose.farHandY];
  const nearHand: Point = [pose.nearHandX, pose.nearHandY];

  const hand = (at: Point) =>
    shape(() => ctx.arc(at[0], at[1], 3.4, 0, Math.PI * 2), SKIN, 2.6);

  const boot = (x: number, y: number) => {
    const airborne = Math.min(1, Math.max(0, -y / 11));
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((x < pose.hipX ? 0.9 : -0.35) * airborne);
    shape(
      () => {
        ctx.moveTo(-4, 0);
        ctx.lineTo(-4, -6);
        ctx.quadraticCurveTo(2, -8, 7, -3);
        ctx.quadraticCurveTo(9.5, 0, 6.5, 0);
        ctx.closePath();
      },
      costume.boots,
      2.6
    );
    ctx.restore();
  };

  // Far side first, so the body covers it.
  limb(along(20, -6), farHand, 14.5, pose.farHandY < -46 && pose.farHandX < -12 ? 1 : pose.farHandX < pose.hipX ? 1 : -1, costume.coat);
  hand(farHand);
  limb(along(1, -4), [pose.farFootX, pose.farFootY - 4], 16.5, -1, costume.trousers);
  boot(pose.farFootX, pose.farFootY);
  limb(along(1, 4), [pose.nearFootX, pose.nearFootY - 4], 16.5, -1, costume.trousers);
  boot(pose.nearFootX, pose.nearFootY);

  /* Torso */
  ctx.save();
  ctx.translate(hip[0], hip[1]);
  ctx.rotate(pose.lean);
  const torso = () => {
    ctx.moveTo(-7, -25);
    ctx.quadraticCurveTo(0, -29, 7, -25);
    ctx.bezierCurveTo(12, -19, 12, -7, 11.5, 3);
    ctx.quadraticCurveTo(0, 8, -11.5, 3);
    ctx.bezierCurveTo(-12, -7, -12, -19, -7, -25);
    ctx.closePath();
  };
  shape(torso, costume.coat);
  if (!rim) {
    ctx.save();
    ctx.beginPath();
    torso();
    ctx.clip();
    ctx.fillStyle = "rgba(23,17,31,0.16)";
    ctx.fillRect(-14, -30, 8, 42);
    ctx.restore();
  }
  if (costume.detail === "hoodie") {
    mark(() => {
      ctx.moveTo(-5, -4);
      ctx.lineTo(-3.5, -10);
      ctx.lineTo(6, -10);
      ctx.lineTo(8, -4);
    }, 1.6);
    mark(() => {
      ctx.moveTo(-1, -23);
      ctx.lineTo(-1.5, -17);
      ctx.moveTo(4, -23);
      ctx.lineTo(4.5, -18);
    }, 1.6, SKIN);
  }
  if (costume.detail === "buttons") {
    mark(() => {
      ctx.moveTo(2, -25);
      ctx.lineTo(3, 5);
    }, 1.6);
    for (const y of [-19, -12, -5]) {
      mark(() => ctx.arc(6.5, y, 0.6, 0, Math.PI * 2), 2, "#FFC629");
    }
  }
  if (costume.detail === "collar") {
    mark(() => {
      ctx.moveTo(-3, -25);
      ctx.lineTo(2, -18);
      ctx.lineTo(7, -25);
    }, 1.8);
  }
  if (costume.detail === "overalls") {
    mark(() => {
      ctx.moveTo(-5, -26);
      ctx.lineTo(-4, -16);
      ctx.lineTo(7, -16);
      ctx.lineTo(7, -26);
    }, 1.8, "#FFC629");
  }
  ctx.restore();

  if (prop === "laptop") {
    shape(
      () => {
        ctx.moveTo(8, -11);
        ctx.lineTo(29, -11);
        ctx.lineTo(36, -29);
        ctx.lineTo(39, -28);
        ctx.lineTo(31, -8);
        ctx.lineTo(8, -8);
        ctx.closePath();
      },
      "#B9B2C6",
      2.4
    );
  }

  if (prop === "umbrella") umbrella(ctx, nearHand, shape, mark);

  /* Head */
  const tilt = pose.lean + pose.head;
  const neck = along(25, 0);
  ctx.save();
  ctx.translate(neck[0], neck[1]);
  ctx.rotate(tilt);
  ctx.translate(0, -15);
  head(ctx, pose, costume, shape, mark, rim);
  ctx.restore();

  if (prop === "megaphone") {
    const [x, y] = nearHand;
    shape(() => {
      ctx.moveTo(x - 3, y - 4);
      ctx.lineTo(x + 18, y - 13);
      ctx.lineTo(x + 18, y + 7);
      ctx.lineTo(x - 3, y + 1);
      ctx.closePath();
    }, "#FFC629", 2.6);
  }

  if (prop === "brush") {
    const [x, y] = nearHand;
    shape(() => ctx.rect(x - 1.5, y - 15, 3, 22), "#A8713F", 2);
    shape(() => ctx.rect(x - 4, y - 24, 8, 10), "#FFFFFF", 2.4);
  }

  // Near arm last: it crosses in front of everything.
  limb(along(20, 6), nearHand, 14.5, pose.nearHandY < -54 ? -1 : 1, costume.coat);
  hand(nearHand);

  ctx.restore();
}

type Shape = (trace: () => void, fill: string, width?: number) => void;
type Mark = (trace: () => void, width: number, color?: string) => void;

function umbrella(ctx: CanvasRenderingContext2D, [x, y]: Point, shape: Shape, mark: Mark) {
  shape(() => ctx.rect(x - 0.8, y - 34, 1.6, 42), "#7A4B2C", 2);
  shape(() => {
    ctx.moveTo(x - 36, y - 26);
    ctx.bezierCurveTo(x - 31, y - 58, x + 31, y - 58, x + 36, y - 26);
    ctx.quadraticCurveTo(x + 27, y - 32, x + 18, y - 27);
    ctx.quadraticCurveTo(x + 9, y - 33, x, y - 27);
    ctx.quadraticCurveTo(x - 9, y - 33, x - 18, y - 27);
    ctx.quadraticCurveTo(x - 27, y - 32, x - 36, y - 26);
    ctx.closePath();
  }, "#2F2947");
  mark(() => {
    ctx.moveTo(x, y - 49);
    ctx.quadraticCurveTo(x - 15, y - 44, x - 18, y - 28);
    ctx.moveTo(x, y - 49);
    ctx.quadraticCurveTo(x + 15, y - 44, x + 18, y - 28);
  }, 1.4, "#5B5279");
}

function head(
  ctx: CanvasRenderingContext2D,
  pose: Pose,
  costume: Costume,
  shape: Shape,
  mark: Mark,
  rim: string | null
) {
  const skull = () => ctx.ellipse(0, 0, 15.5, 17, 0, 0, Math.PI * 2);

  if (costume.top === "tricorn") {
    for (const x of [-15, 15]) {
      shape(() => ctx.arc(x, 1, 4.2, 0, Math.PI * 2), "#ECEAF3", 2.4);
      shape(() => ctx.arc(x, 8, 4.2, 0, Math.PI * 2), "#ECEAF3", 2.4);
    }
  }

  shape(skull, SKIN, 3.4);

  if (!rim) {
    ctx.save();
    ctx.beginPath();
    skull();
    ctx.clip();
    ctx.beginPath();
    ctx.rect(-20, -20, 40, 40);
    ctx.ellipse(4, -2, 16.5, 18, 0, 0, Math.PI * 2, true);
    ctx.fillStyle = "rgba(90,81,104,0.22)";
    ctx.fill();
    ctx.restore();

    const dx = pose.lookX * 3.4;
    const dy = pose.lookY * 2.4;

    for (const x of [-5.6, 5.6]) {
      ctx.beginPath();
      ctx.ellipse(x + dx, dy, 2.2, 3.4, 0, 0, Math.PI * 2);
      ctx.fillStyle = INK;
      ctx.fill();
      if (pose.lid > 0.06) {
        const lidY = dy - 3.6 + pose.lid * 5.4;
        ctx.fillStyle = SKIN;
        ctx.fillRect(x + dx - 3.4, dy - 4.4, 6.8, lidY - dy + 4.4);
        mark(() => {
          ctx.moveTo(x + dx - 4, lidY);
          ctx.lineTo(x + dx + 4, lidY);
        }, 1.9);
      }
      mark(() => {
        const inner = x < 0 ? 1 : -1;
        ctx.moveTo(x + dx - 3.6 * inner, dy - 7.6 + pose.brow * -0.3);
        ctx.lineTo(x + dx + 3.6 * inner, dy - 7.4 + pose.brow);
      }, 2.1);
    }

    if (pose.mouth > 0.12) {
      ctx.beginPath();
      ctx.moveTo(dx - 4.5, dy + 6.5);
      ctx.quadraticCurveTo(dx, dy + 7.5, dx + 4.5, dy + 6.5);
      ctx.quadraticCurveTo(dx + 4, dy + 7 + pose.mouth * 7, dx, dy + 7 + pose.mouth * 7);
      ctx.quadraticCurveTo(dx - 4, dy + 7 + pose.mouth * 7, dx - 4.5, dy + 6.5);
      ctx.closePath();
      ctx.fillStyle = "#8E1F2B";
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.8;
      ctx.stroke();
    } else {
      mark(() => {
        ctx.moveTo(dx - 3, dy + 8);
        ctx.quadraticCurveTo(dx + 2, dy + 10.5, dx + 5.5, dy + 6.5);
      }, 2);
    }

    if (costume.glasses) {
      for (const x of [-5.8, 5.8]) {
        mark(() => ctx.arc(x + dx, dy, 5, 0, Math.PI * 2), 1.7);
      }
      mark(() => {
        ctx.moveTo(dx - 0.8, dy);
        ctx.lineTo(dx + 0.8, dy);
      }, 1.7);
    }
  }

  const color = costume.topColor;
  switch (costume.top) {
    case "messy":
      shape(() => {
        ctx.moveTo(-15.5, -1);
        ctx.quadraticCurveTo(-20, -11, -13, -16);
        ctx.quadraticCurveTo(-13, -21, -6, -23);
        ctx.quadraticCurveTo(-6, -19, -4, -19);
        ctx.quadraticCurveTo(0, -27, 8, -25);
        ctx.quadraticCurveTo(5, -21, 8, -19);
        ctx.quadraticCurveTo(17, -20, 18, -14);
        ctx.quadraticCurveTo(14, -13, 16, -4);
        ctx.quadraticCurveTo(12, -11, 6, -12);
        ctx.quadraticCurveTo(4, -9, 0, -12);
        ctx.quadraticCurveTo(-3, -8, -8, -11);
        ctx.quadraticCurveTo(-13, -8, -15.5, -1);
        ctx.closePath();
      }, color, 2.6);
      break;
    case "short":
      shape(() => {
        ctx.moveTo(-16, -3);
        ctx.quadraticCurveTo(-18, -21, 1, -21);
        ctx.quadraticCurveTo(18, -21, 16, -4);
        ctx.quadraticCurveTo(10, -12, -2, -11);
        ctx.quadraticCurveTo(-12, -11, -16, -3);
        ctx.closePath();
      }, color, 2.6);
      break;
    case "tricorn":
      shape(() => {
        ctx.moveTo(-23, -13);
        ctx.quadraticCurveTo(0, -5, 23, -13);
        ctx.quadraticCurveTo(15, -22, 9, -25);
        ctx.quadraticCurveTo(0, -30, -9, -25);
        ctx.quadraticCurveTo(-15, -22, -23, -13);
        ctx.closePath();
      }, color);
      mark(() => {
        ctx.moveTo(-19, -14.5);
        ctx.quadraticCurveTo(0, -8.5, 19, -14.5);
      }, 1.7, "#FFC629");
      break;
    case "beret":
      shape(() => {
        ctx.moveTo(-16, -8);
        ctx.quadraticCurveTo(-25, -23, 0, -24);
        ctx.quadraticCurveTo(23, -24, 17, -9);
        ctx.quadraticCurveTo(0, -14, -16, -8);
        ctx.closePath();
      }, color);
      mark(() => {
        ctx.moveTo(1, -24);
        ctx.lineTo(3, -28);
      }, 2.6);
      break;
    case "straw":
      shape(() => {
        ctx.moveTo(-11, -13);
        ctx.quadraticCurveTo(-11, -26, 0, -26);
        ctx.quadraticCurveTo(11, -26, 11, -13);
        ctx.closePath();
      }, color);
      shape(() => ctx.ellipse(0, -12, 25, 4.6, 0, 0, Math.PI * 2), color);
      mark(() => {
        ctx.moveTo(-10.5, -17);
        ctx.quadraticCurveTo(0, -14.5, 10.5, -17);
      }, 2.4, "#E5412D");
      break;
  }
}

/** Sizes a canvas for the screen's pixel density and returns its context. */
export function fitCanvas(canvas: HTMLCanvasElement, width: number, height: number) {
  const density = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(width * density);
  canvas.height = Math.round(height * density);
  const ctx = canvas.getContext("2d");
  ctx?.setTransform(density, 0, 0, density, 0, 0);
  return ctx;
}
