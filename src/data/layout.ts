export const board = {
  width: 1500,
  height: 1120,
  items: {
    intro: { x: 8, y: 16, w: 470, h: 400 },
    contact: { x: 8, y: 432, w: 470, h: 156 },
    alexandra: { x: 496, y: 16, w: 620, h: 572 },
    jopper: { x: 8, y: 608, w: 470, h: 340 },
    bookeasy: { x: 496, y: 608, w: 300, h: 340 },
    lex11: { x: 814, y: 608, w: 302, h: 340 },
    mcp: { x: 1136, y: 16, w: 348, h: 932 },
    profile: { x: 8, y: 968, w: 1108, h: 132 },
  },
} as const;

export type BoardItem = keyof typeof board.items;
