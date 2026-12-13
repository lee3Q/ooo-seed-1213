const el = id => document.getElementById(id);
const deck = el('deck');
const notes = [...document.querySelectorAll('.notes a')];
const eventUrl = 'https://lee3q.github.io/ooo-seed-1213/';

const slides = [
  ...notes.map(note => ({
    label: note.querySelector('small').textContent.slice(3),
    tag: '작업 규칙　' + note.querySelector('small').textContent,
    title: note.querySelector('p').innerHTML,
    style: 'rule'
  })),
  {
    label:'시간표', tag:'OOO Seed 1기　/　12.13',
    title:'오늘의 시간표',
    extra:document.querySelector('.schedule').outerHTML
  },
  {
    label:'현장 안내', tag:'디스코드　/　#seed-오프라인',
    title:'질문 · 공유 · 발표',
    extra:`<div class="instructions">
      <p><em>질문</em> “3번 테이블로 와 주세요.”</p>
      <p><em>공유</em> 디스코드에 오늘 한 일을 올려요.</p>
      <p><em>발표</em> 희망자 전원 → 각 조에서 이모지 반응을 가장 많이 받은 분</p>
    </div>`,
    qr:'event', caption:'시간표 · 발표 다시 보기'
  }
];

let current = 0;
const jump = el('jump');
slides.forEach((item, n) => jump.add(new Option(String(n+1).padStart(2,'0') + '　' + item.label,n)));

function show(n) {
  current = Math.max(0,Math.min(n,slides.length-1));
  const item = slides[current];
  const qr = item.qr ? `<a class="qr" href="${item.link || eventUrl}" target="_blank" rel="noopener">
    <img src="${item.qr}.png" alt="${item.caption} QR 코드">${item.caption} ↗</a>` : '';
  el('slide').innerHTML = `<div>
    <small>${item.tag}</small><h2 class="${item.style || ''}">${item.title}</h2>
    ${item.extra || ''}
  </div>${qr}`;
  if (location.protocol === 'https:') history.replaceState(null, '', '#slide-' + (current+1));
  jump.selectedIndex = current;
  el('count').textContent = (current+1) + ' / ' + slides.length;
  el('progress').style.width = (current+1)/slides.length*100 + '%';
  el('prev').disabled = !current;
  el('next').textContent = current === slides.length-1 ? '끝내기' : '다음';
  // Replacing a focused QR link sends keyboard focus to the body.
  if (deck.open && (!deck.contains(document.activeElement) || document.activeElement.disabled)) {
    el('next').focus({preventScroll:true});
  }
  deck.scrollTop = 0;
}
jump.onchange = () => { show(jump.selectedIndex); el('next').focus({preventScroll:true}); };
el('start').onclick = () => { show(current); deck.showModal(); el('next').focus({preventScroll:true}); };
el('exit').onclick = () => deck.close();
el('prev').onclick = () => show(current-1);
el('next').onclick = () => current === slides.length-1 ? deck.close() : show(current+1);
deck.onkeydown = event => {
  if (event.target === jump || event.altKey || event.ctrlKey || event.metaKey) return;
  const positions = {ArrowRight:current+1, PageDown:current+1, ArrowLeft:current-1, PageUp:current-1, Home:0, End:slides.length-1};
  if (Object.hasOwn(positions,event.key)) {
    event.preventDefault();
    show(positions[event.key]);
  }
};

// A shared presentation link opens at the requested scene; the event QR stays on the guide.
function openLinkedSlide() {
  const requested = location.hash.match(/^#slide-(\d+)$/);
  if (!requested) { if (deck.open) deck.close(); return; }
  const n = Number(requested[1]);
  if (n < 1 || n > slides.length) return;
  if (deck.open) show(n - 1);
  else {
    current = n - 1;
    el('start').click();
  }
}
deck.addEventListener('close', () => {
  current = 0;
  if (location.hash.startsWith('#slide-')) history.replaceState(null, '', location.href.split('#')[0]);
});
window.addEventListener('hashchange', openLinkedSlide);
openLinkedSlide();
