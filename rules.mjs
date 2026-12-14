// Standalone adaptation of the original board and slot rules.
export const SLOT_CAPACITY = 7;
export const TILE_SIZE = 48;
const STACKS = [
  [3, 2, 1], [6, 5, 4], [3, 2, 1], [6, 5, 4],
  [6, 5, 4], [3, 2, 1], [7, 7, 7],
]; // Each stack is defined from bottom to top.
export function newGame() {
  return {
    board: STACKS.flatMap((stack, i) => stack.map((type, layer) => ({
      id: i * 3 + layer, type, layer,
      x: 8 + (i % 4) * 64 + layer * 4,
      y: 8 + Math.floor(i / 4) * 70 + layer * 4,
    }))),
    slots: [], outcome: 'playing', matched: 0, lastMatch: null,
  };
}

export function isBlocked(tile, board) {
  return board.some(other =>
    other.layer > tile.layer &&
    Math.abs(other.x - tile.x) < TILE_SIZE &&
    Math.abs(other.y - tile.y) < TILE_SIZE,
  );
}

export function pick(state, id) {
  const tile = state.board.find(t => t.id === id);
  if (state.outcome !== 'playing' || !tile || isBlocked(tile, state.board)) return state;

  const board = state.board.filter(t => t.id !== id);
  const slots = [...state.slots];
  // Keep equal tiles adjacent, as in the original SlotManager.
  const last = slots.findLastIndex(t => t.type === tile.type);
  slots.splice(last < 0 ? slots.length : last + 1, 0, tile);

  // Resolve triples before checking capacity: the seventh tile may clear a set.
  const triple = slots.filter(t => t.type === tile.type).length === 3;
  const nextSlots = triple ? slots.filter(t => t.type !== tile.type) : slots;
  const outcome = board.length === 0 && nextSlots.length === 0 ? 'won'
    : nextSlots.length >= SLOT_CAPACITY || board.length === 0 ? 'lost' : 'playing';
  return {
    board, slots: nextSlots, outcome, matched: state.matched + (triple ? 1 : 0),
    lastMatch: triple ? tile.type : null,
  };
}
