export const CANVAS_W = 320;
export const CANVAS_H = 480;
export const FLOOR_Y = CANVAS_H - 20;
export const WALL_LEFT = 10;
export const WALL_RIGHT = CANVAS_W - 10;
export const GRAVITY = 0.4;
export const DAMPING = 0.55;
export const FRICTION = 0.85;
/** A ball whose top edge is above this line has reached the top of the board. */
export const OVERFLOW_LINE_Y = 10;
/** Ticks (60 per second) a ball must exist before it can count towards overflow, so a ball that was just dropped at the top is not "stuck there". */
export const OVERFLOW_SETTLE_TICKS = 30;

export const NUMBER_COLORS: Record<number, string> = {
  1:  '#FF6B6B',
  2:  '#FF8E53',
  3:  '#FFCA28',
  4:  '#66BB6A',
  5:  '#26C6DA',
  6:  '#42A5F5',
  7:  '#7E57C2',
  8:  '#EC407A',
  9:  '#8D6E63',
  10: '#455A64',
  // Sums above 10 (6 + 6, 8 + 8, 10 + 10, …)
  12: '#D81B60',
  16: '#5E35B1',
  20: '#00897B',
  24: '#F4511E',
  32: '#3949AB',
  40: '#6D4C41',
};

export const HEBREW_NUMBERS: Record<number, string> = {
  1:'אחד',2:'שניים',3:'שלוש',4:'ארבע',5:'חמש',
  6:'שש',7:'שבע',8:'שמונה',9:'תשע',10:'עשר',
  12:'שתים עשרה',16:'שש עשרה',20:'עשרים',24:'עשרים וארבע',32:'שלושים ושתיים',40:'ארבעים',
};
