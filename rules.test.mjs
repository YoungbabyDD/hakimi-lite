import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame, isBlocked, pick} from './rules.mjs';

test('starts with 21 tiles and rejects a covered tile', () => {
  const initial = newGame();
  assert.equal(initial.board.length, 21);
  assert(isBlocked(initial.board[0], initial.board));
  assert.equal(pick(initial, 0), initial);
  assert.equal(pick(initial, 99), initial);
});
test('taking an exposed tile reveals the next one, but cannot take the same tile twice', () => {
  const state = pick(newGame(), 2);
  assert(!isBlocked(state.board.find(t => t.id === 1), state.board));
  assert.equal(pick(state, 2), state);
});
test('same-type tiles are kept adjacent and the third clears them', () => {
  let s = [2,5,8].reduce(pick, newGame());
  assert.deepEqual(s.slots.map(t => t.type), [1,1,4]);
  s = pick(s, 17);
  assert.deepEqual(s.slots.map(t => t.type), [4]);
  assert.equal(s.matched, 1);
});
test('a nonmatching seventh tile loses and further picks have no effect', () => {
  const s = [2,1,0,5,4,3,20].reduce(pick, newGame());
  assert.equal(s.slots.length, 7);
  assert.equal(s.outcome, 'lost');
  assert.equal(pick(s, 8), s);
});
test('a matching seventh tile clears before the loss check', () => {
  const s = [2,1,0,5,4,8,17].reduce(pick, newGame());
  assert.equal(s.slots.length, 4);
  assert.equal(s.outcome, 'playing');
});
test('the sample level can be fully solved', () => {
  const steps = [2,8,17,1,7,16,0,6,15,5,11,14,4,10,13,3,9,12,20,19,18];
  const s = steps.reduce(pick, newGame());
  assert.equal(s.outcome, 'won');
  assert.deepEqual([s.board.length,s.slots.length,s.matched], [0,0,7]);
});
