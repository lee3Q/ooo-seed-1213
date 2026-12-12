const el = id => document.getElementById(id);
const deck = el('deck');
const notes = [...document.querySelectorAll('.notes a')];
const eventUrl = 'https://lee3q.github.io/ooo-seed-1213/';

function reading(index) {
  const note = notes[index];
  return {
    label: index ? '요구사항 정리' : '컨텍스트 관리',
    tag: '작업 노트 0' + (index + 1) + '　/　' + note.querySelector('h3').textContent,
    title: note.querySelector('p').innerHTML,
    style: 'sentence',
    link: note.href, qr: 'notes' + (index + 1), caption: '글 전문 읽기'
  };
}

const slides = [
  {
    label:'시작', tag:'12.13 (일)　15:30 – 18:30　/　OOO Seed 1기',
    title:'여섯 시에 무엇을<br><em>보여주고 싶나요?</em>',
    body:'자리 번호를 확인하고 출석해 주세요.<br>오늘 해보고 싶은 일 하나를 떠올려 보세요.',
    qr:'event', caption:'오늘의 시간표와 안내'
  },
  reading(0), reading(1),
  {
    label:'회의록 사례', tag:'15:34　/　Ouroboros 설계 예시 · 회의록 도구',
    title:'확인도 안 했는데 <em>벌써 저장됐어요.</em>',
    extra:`<div class="flow">
      <div><strong>Interview · 질문</strong>언제 저장해도 될까요?</div>
      <div><strong>Seed · 조건</strong>이름을 지우고 사람이 확인한 뒤에만 저장해요.</div>
      <div><strong>Run · 구현과 확인</strong>확인 전엔 파일이 없고, 저장한 파일엔 이름이 없는지 봐요.</div>
    </div>`
  },
  {
    label:'출석 질문', tag:'15:36　/　출석 시트 실습 · 가상 데이터',
    title:'두 사람이 <em>3-2</em>로 출석했다면?',
    body:'두 번째 기록으로 덮어쓰면 처음에 누가 앉았는지 알 수 없어요.',
    example:'두 기록은 그대로 두고, 겹친 자리에만 표시해 봅시다.'
  },
  {
    label:'출석 대조', tag:'15:38　/　가상 데이터 · 출석 시트 예시',
    title:'어떤 자리를 <em>다시 확인</em>해야 할까요?', style:'demo-title', demo:true
  },
  {
    label:'도움 요청', tag:'15:40　/　현장 안내',
    title:'도움이 필요할 때도 <em>3-2</em>',
    body:'메인테이너가 찾아갈 수 있게 현장에서 안내한 디스코드 채널에 자리 번호와 질문을 적어 주세요.',
    example:'[3-2] 확인 전에 회의록이 저장돼요. 어디부터 볼까요?',
    extra:'<p class="signal">👀 요청 확인　 ✅ 해결　 ·　 접속이 어렵다면 손을 들어 주세요.</p>'
  },
  {
    label:'테이블 소개', tag:'15:45 – 15:55　/　같은 테이블이 한 조예요',
    title:'오늘 <em>어디까지 되면</em> 좋을까요?',
    body:'조장을 한 분 정하고 돌아가며 이름과 만들 것,<br>직접 확인할 장면 하나를 이야기해 주세요.',
    example:'“저는 민지예요. 회의록 도구에서 확인 버튼을 누르기 전엔 파일이 안 생기는지 볼 거예요.”'
  },
  {
    label:'자유 모각코', tag:'15:55 – 18:00　/　자유 모각코',
    title:'이제 각자 만들어 봐요.',
    body:'막히면 디스코드에 <em>[자리 번호] + 질문</em><br>👀 요청 확인　 ✅ 해결',
    example:'18:00에 모여 처음 정한 장면을 함께 봐요.',
    qr:'event', caption:'시간표 · 도움 요청 · 기록 방법'
  },
  {
    label:'작업 기록', tag:'18:00 – 18:15　/　#seed-오프라인',
    title:'처음 말한 대로 <em>됐나요?</em>',
    body:'조장은 ‘모각코’ 태그로 <em>[12/13] 3번 테이블</em>처럼 글 하나를 열어요. 각자 이름과 오늘 한 일을 한두 문장으로 댓글에 남겨요. 링크는 선택이에요.',
    example:'민지 · 확인 전엔 파일이 생기지 않았어요. 다음엔 이름이 잘 지워지는지 볼 거예요.'
  },
  {
    label:'조별 공유', tag:'18:15 – 18:25　/　조장 한 분당 1분',
    title:'다른 조에 들려줄 <em>장면 하나</em>',
    body:'댓글에서 하나를 골라, 무엇을 해봤고 무엇을 알게 됐는지 들려주세요. 아직 막힌 이야기도 좋아요.',
    example:'“저희 조는 자동 저장을 껐는데도 파일이 생겨서 찾아봤더니, 임시 저장이 따로 있었어요.”'
  },
  {
    label:'마무리', tag:'18:25 – 18:30　/　만족도 조사',
    title:'다음에도 <em>함께 하고 싶은 것</em>은?',
    body:'오늘 도움이 된 순간 하나를 알려 주세요.<br>설문에 좌석 번호 항목이 있다면 출석 때와 같은 번호를 써 주세요.',
    example:'다시 만나고 싶다면 #seed-오프라인에 ‘번개’ 태그로 새 글을 열어 보세요.'
  }
];

// All records are examples. Keep both entries when a seat occurs twice.
const attendance = ['3-2','3-3','3-2'];
const surveys = ['3-2','3-3','4-1'];
function comparison(reveal) {
  return [...new Set([...attendance,...surveys])].map(seat => {
    const count = attendance.filter(value => value === seat).length;
    const survey = surveys.includes(seat);
    const result = count > 1 ? '중복 · 두 건 유지' : !count ? '출석 기록 없음' : !survey ? '설문 미응답' : '일치';
    return `<div class="check"><b>${seat}</b><span>출석 ${count}건 · 설문 ${survey ? '있음' : '없음'}</span><span>${reveal ? result : '？'}</span></div>`;
  }).join('');
}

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
    ${item.demo ? '<div id="records">' + comparison(false) + '</div><button id="reveal" aria-pressed="false">대조 결과 보기</button>' : ''}
  </div>${qr}`;
  if (item.demo) {
    const button = el('reveal');
    button.onclick = () => {
      const reveal = button.getAttribute('aria-pressed') === 'false';
      el('records').innerHTML = comparison(reveal);
      button.setAttribute('aria-pressed',String(reveal));
      button.textContent = reveal ? '결과 가리기' : '대조 결과 보기';
    };
  }
  jump.selectedIndex = current;
  el('count').textContent = (current+1) + ' / ' + slides.length;
  el('progress').style.width = (current+1)/slides.length*100 + '%';
  el('prev').disabled = !current;
  el('next').textContent = current === slides.length-1 ? '끝내기' : '다음';
  // Replacing a focused QR link or demo button sends keyboard focus to the body.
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
  if (!requested) return;
  const n = Number(requested[1]);
  if (n < 1 || n > slides.length) return;
  if (deck.open) show(n - 1);
  else {
    current = n - 1;
    el('start').click();
  }
}
deck.addEventListener('close', () => {
  if (location.hash.startsWith('#slide-')) history.replaceState(null, '', location.pathname + location.search);
});
window.addEventListener('hashchange', openLinkedSlide);
openLinkedSlide();
