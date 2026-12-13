const el = id => document.getElementById(id);
const deck = el('deck');
const notes = [...document.querySelectorAll('.notes a')];
const eventUrl = 'https://lee3q.github.io/ooo-seed-1213/';

function reading(index) {
  const note = notes[index];
  return {
    label: index ? '스펙과 구현 분리' : '컨텍스트 관리',
    tag: '작업 노트 0' + (index + 1) + '　/　' + note.querySelector('h3').textContent,
    title: note.querySelector('p').innerHTML,
    style: 'sentence',
    link: note.href, qr: 'notes' + (index + 1), caption: '글 전문 읽기'
  };
}

const slides = [
  {
    label:'시작', tag:'OOO Seed 1기　/　12.13 (일)　15:30 – 18:30',
    title:'AI랑 일하다가<br><em>또 같은 데서 막혔나요?</em>',
    body:'오늘은 두 가지를 해볼게요.<br>언제 대화를 끊고, 무엇을 새로 넘길까요?',
    qr:'event', caption:'발표 다시 보기 · 예문'
  },
  reading(0),
  {
    label:'새 대화로 인계', tag:'01　/　스마트 존 · 컨텍스트 관리',
    title:'“또 자동 저장을 켰네?”',
    body:'작업이 바뀌거나 같은 오류가 반복되면 잠깐 멈춰요.<br>새 대화에 이 세 줄만 가져가 볼게요.',
    example:'조건　확인 버튼을 누른 뒤에만 저장한다.<br>결과　미리보기를 열자 파일이 생겼다.<br>다음　미리보기에서 저장을 호출하는 곳을 찾는다.'
  },
  reading(1),
  {
    label:'스펙 예시', tag:'02　/　회의록 도구 · SPEC.md',
    title:'저장은 <em>언제</em> 해도 될까요?',
    body:'“아직 코드는 쓰지 말고, 애매한 점부터 물어봐 줘.”',
    extra:`<div class="flow">
      <div><strong>목표</strong>회의 내용을 요약해 보여준다.</div>
      <div><strong>제약</strong>이름을 가리고 사람이 확인한 뒤에만 저장한다.</div>
      <div><strong>완료 기준</strong>확인 전 파일 0개. 저장한 뒤 파일 속 이름 0개.</div>
    </div>`
  },
  {
    label:'새 대화에서 구현', tag:'02　/　스펙만 새 대화로',
    title:'“이 스펙대로 만들고<br><em>두 조건을 확인해 줘.</em>”',
    body:'평소 쓰는 AI에 스펙을 붙여 넣으면 돼요.',
    example:'Ouroboros를 쓴다면　Interview로 질문하고 → Seed로 스펙을 확정하고 → Run에서 새로 실행해요.'
  },
  {
    label:'도움 요청', tag:'현장 안내　/　화이트보드에서 테이블 번호 확인',
    title:'“<em>3번 테이블</em>로 와 주세요.”',
    body:'디스코드에 한 줄 남기면 스태프가 찾아갑니다.',
    example:'인터넷이 끊기면 손을 들어 주세요.'
  },
  {
    label:'자유 모각코', tag:'15:50 – 17:20　/　자유 모각코 90분',
    title:'지금 하고 싶은 일을<br><em>시작해 보세요.</em>',
    body:'막히면 디스코드에 “3번 테이블로 와 주세요.”<br>연결이 안 되면 손을 들어 주세요.',
    qr:'event', caption:'작업 예문 · 발표 다시 보기'
  },
  {
    label:'작업 공유', tag:'17:20 – 17:30　/　쉬는 시간 · #seed-오프라인',
    title:'오늘 <em>어디까지</em> 해보셨어요?',
    body:'한 줄이나 화면 한 장이면 충분해요. 글만 남겨도 좋아요.<br>직접 보여주고 싶다면 “발표할게요”를 덧붙여 주세요.',
    example:'“회의록 미리보기까지 만들었어요. 이름 가리기는 아직 테스트 중이에요.”'
  },
  {
    label:'자율 발표', tag:'17:30 – 18:10　/　희망자 발표',
    title:'오늘 해본 일 <em>하나만</em> 보여주세요.',
    body:'무엇을 해봤나요? 어디가 재미있거나 어려웠나요?',
    example:'궁금한 작업에는 디스코드 댓글로 말을 걸어 보세요.'
  },
  {
    label:'자유 네트워킹', tag:'18:10 – 18:30　/　자유 네트워킹과 정리',
    title:'“아까 그 부분,<br><em>어떻게 만드셨어요?</em>”',
    body:'직접 물어봐도, 디스코드에서 이어가도 좋아요.<br>18:30에 마칩니다. 함께해 주셔서 고맙습니다.',
    qr:'event', caption:'두 글과 발표 다시 보기'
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
    ${item.body ? '<p>' + item.body + '</p>' : ''}
    ${item.example ? '<p class="example">' + item.example + '</p>' : ''}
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
