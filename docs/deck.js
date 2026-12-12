const notes='https://lee3q.github.io/ooo-seed-notes/';
const slides=[
['15:30　함께 시작해요','OOO Seed 모각코','오늘 만들고 싶은 것 하나를 가져오세요.<br>자리 번호를 확인하고 안내에 따라 출석해 주세요.','event'],
['작업 노트 01','AI가 같은 실수를 반복한다면','방금 정한 조건을 잊거나 오류를 되풀이할 때.<br>확정한 조건과 남은 일을 추려 새 세션에 넘겨봅니다.','notes1',1],
['작업 노트 02','회의록은 언제 저장될까요?','“개인정보를 지우고 사람이 확인한 뒤 저장해 줘.”<br>요구를 나중에 덧붙였더니 확인 전에 저장되고 개인정보도 남는다면?','notes2',2],
['시작 전에 설계하기','Interview → Seed → Run','질문으로 목표와 제약을 찾고 → 완료 기준을 정리하고 → 새 맥락에서 만들고 확인합니다.'],
['출석 관리 데모 · 가상 시나리오','3-2 자리를 관리한다면?','가상의 출석 데이터를 예로 들어볼게요.<br>좌석 중복과 설문에만 있는 번호를 어떻게 찾을까요?<br>실제 기능과 연결 여부는 현장에서 확인합니다.'],
['설계할 때 정할 것','무엇을 확인하면 될까요?','① 3-2 출석 기록을 확인할 수 있다.<br>② 같은 좌석의 중복을 알아볼 수 있다.<br>③ 출석과 설문의 좌석 번호 차이를 찾을 수 있다.<br>이 항목은 완료 기준 예시입니다.'],
['15:40　현장 안내','3번 테이블, 2번 자리는 3-2','도움이 필요하면 현장에서 안내하는 디스코드 경로에 좌석 번호와 질문을 남기거나 직접 말씀해 주세요.<br>👀 확인　 ✅ 해결'],
['15:45　테이블별 10분','오늘 어디까지 해볼까요?','같은 테이블이 한 조입니다. 조장을 정하고<br>이름 · 오늘 할 일 · 오늘의 작은 목표를 돌아가며 소개해 주세요.'],
['15:55 – 18:00　자유 모각코','각자의 작업을 시작하세요','막히면 좌석 번호와 질문을 알려주세요.<br>잠깐 쉬어도, 옆 사람과 이야기해도 좋습니다.<br>QR로 현장 안내를 다시 볼 수 있어요.','event'],
['18:00　테이블별 공유','오늘 한 일을 한두 문장으로','조장이 #seed-오프라인에 ‘모각코’ 태그로 테이블별 포럼 글 하나를 열어주세요. 각자 댓글로 이름과 오늘 한 일을 남깁니다. 링크는 선택이에요.'],
['18:15　조별 1분 공유','우리 테이블에서는요…','조장이 테이블의 이야기를 1분으로 전합니다.<br>만든 것 하나, 막혔던 것 하나면 충분해요.'],
['18:25 – 18:30　마무리','함께해 주셔서 고맙습니다','현장에서 안내하는 만족도 조사에 출석할 때 쓴 좌석 번호를 적어주세요. 다음 만남도 #seed-오프라인에서 이어가요.']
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
