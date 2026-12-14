import { newGame, pick, isBlocked, SLOT_CAPACITY } from './rules.mjs';
const $ = id => document.getElementById(id);
let state = newGame();

function render() {
  $('remaining').textContent = state.board.length + ' 张';
  $('used').textContent = state.slots.length + ' / ' + SLOT_CAPACITY;
  const buttons = [...state.board].sort((a,b) => a.layer - b.layer).map(t => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'tile';
    b.dataset.id = t.id;
    b.style.left = t.x + 'px';
    b.style.top = t.y + 'px';
    b.textContent = t.type;
    b.setAttribute('aria-label', '数字 ' + t.type + '，第 ' + (t.layer + 1) + ' 层');
    b.disabled = state.outcome !== 'playing' || isBlocked(t, state.board);
    b.onclick = () => {
      state = pick(state, t.id);
      render();
      ($('board').querySelector('button:not(:disabled)') || $('reset')).focus({preventScroll:true});
    };
    return b;
  });
  $('board').replaceChildren(...buttons);
  $('slots').replaceChildren(...Array.from({length:SLOT_CAPACITY}, (_, i) => {
    const cell = document.createElement('li');
    const t = state.slots[i];
    cell.textContent = t ? String(t.type) : '·';
    cell.setAttribute('aria-label', t ? '数字 ' + t.type : '空格');
    return cell;
  }));
  $('status').textContent = state.outcome === 'won' ? '通关！所有牌都消除了。'
    : state.outcome === 'lost' ? '挑战失败。点「重开」再试一次。'
    : state.lastMatch !== null ? '消除了三张 ' + state.lastMatch + '。'
    : state.slots.length > 0 ? '继续找相同的数字。' : '选一张上层的牌开始。';
}
$('reset').onclick = () => { state = newGame(); render(); };
render();
