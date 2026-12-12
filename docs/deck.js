const notes='https://lee3q.github.io/ooo-seed-notes/';
const slides=[
['12.13 SUN　 15:30 – 18:30','OOO Seed 모각코','오늘 만들고 싶은 게 있나요?<br>자리 번호를 확인하고 현장 안내에 따라 출석해 주세요.','event'],
['15:30　작업 노트','AI가 같은 실수를<br>반복하기 시작하면?','방금 정한 조건을 잊거나 같은 오류를 되풀이하면 잠깐 멈추세요. 확정한 조건과 남은 일만 추려 새 세션으로 옮겨봅시다.','notes1',1],
['회의록 도구를 만든다면','“요약해서 저장해 줘”','“개인정보는 지워줘.”<br>“아, 저장은 내가 확인한 다음에 해줘.”<br>처음부터 자동 저장으로 설계했다면 어디가 꼬일까요?','notes2',2],
['OUROBOROS','Interview → Seed → Run','먼저 모호한 부분을 서로 묻고 답합니다.<br>목표와 제약, 완료 기준을 한 문서에 담습니다.<br>새 세션에서 그 문서로 구현하고 결과를 확인합니다.'],
['15:40　출석 관리 데모 · 설계 예시','오늘 앉은 자리로<br>출석을 확인한다면?','기존 스프레드시트에 좌석 번호를 더해 봅시다.<br>같은 자리에 두 명이 등록되면 어떻게 알 수 있을까요? 설문에만 있는 번호는 어떻게 찾을까요?'],
['데모　완료 기준 예시','직접 확인할 세 가지','① 3-2로 출석하면 이름과 시각이 남는다.<br>② 같은 자리를 다시 입력하면 중복을 알린다.<br>③ 설문과 출석의 좌석 번호가 다르면 표시한다.'],
['15:50　현장 안내','3번 테이블, 2번 자리라면 3-2','디스코드 <em>#seed-도움요청</em>에 남겨주세요.<br>“[3-2] Interview가 같은 질문을 반복해요.”<br>👀 요청 확인　 ✅ 도움 완료'],
['16:00　테이블별 10분','오늘 어디까지 해볼까요?','같은 테이블이 한 조입니다. 조장을 한 분 정하고, 이름과 오늘 만들 것, 어디까지 되면 성공인지 돌아가며 소개해 주세요.'],
['16:10 – 18:00　자유 모각코','각자의 작업을 시작하세요','막히면 <em>#seed-도움요청</em>에 좌석 번호와 질문을 남겨주세요. 메인테이너가 찾아갑니다.<br>QR로 오늘의 안내를 다시 볼 수 있어요.','event'],
['18:00　테이블별 공유','작업 기록은 한두 문장으로','조장은 <em>#seed-오프라인</em>에 “12/13 3조 모각코”처럼 스레드를 열어주세요. 각자 이름과 오늘 한 일을 남겨주세요. 작업물이나 스크린샷도 좋아요.'],
['18:15　조별 1분 발표','우리 테이블에서는요…','조장님이 테이블에서 나온 이야기를 소개해 주세요. 만든 것 하나, 막혔던 것 하나면 충분해요.'],
['18:25 – 18:30　마무리','다음 모각코는 언제 할까요?','현장에서 안내하는 만족도 조사에 출석할 때 쓴 좌석 번호를 적어주세요. 다음에 함께 작업하고 싶다면 <em>#seed-오프라인</em>에서 번개를 열어보세요.']
];
const el=id=>document.getElementById(id),deck=el('deck');
let i=0;
function show(n){
 i=Math.min(slides.length-1,Math.max(0,n));
 const [tag,title,body,qr,post]=slides[i];
 const url=post?notes+'#post-'+post:'./';
 el('slide').innerHTML='<div><small>'+tag+'</small><h2>'+title+'</h2><p>'+body+'</p>'+(post?'<a target="_blank" rel="noopener" href="'+url+'">작업 노트에서 읽기</a>':'')+'</div>'+(qr?'<a target="_blank" rel="noopener" href="'+url+'"><img src="'+qr+'.png" alt="'+(post?'작업 노트':'행사 안내')+' QR 코드"></a>':'');
 el('count').textContent=(i+1)+' / '+slides.length;
 el('prev').disabled=!i;el('next').textContent=i===slides.length-1?'끝내기':'다음';deck.scrollTop=0;
}
el('start').onclick=()=>{deck.showModal();show(i);el('next').focus()};
el('exit').onclick=()=>deck.close();
el('prev').onclick=()=>show(i-1);
el('next').onclick=()=>i===slides.length-1?deck.close():show(i+1);
deck.onkeydown=e=>{if(['ArrowRight','ArrowLeft','PageDown','PageUp','Home','End'].includes(e.key)){e.preventDefault();show(e.key==='Home'?0:e.key==='End'?slides.length-1:i+(['ArrowRight','PageDown'].includes(e.key)?1:-1))}};
