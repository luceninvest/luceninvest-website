const posts = [
  {
    "type": "NEWS",
    "date": "2026-05-29",
    "source": "더벨",
    "title": "‘AC 키우는 AC’ 씨엔티테크, 루센인베와 펀드 결성",
    "url": "https://www.thebell.co.kr/front/newsview.asp?key=202605291612228600106265",
    "group": "LUCEN INVEST"
  },
  {
    "type": "NEWS",
    "date": "2026-04-15",
    "source": "뉴스톱",
    "title": "루센인베스트, ‘IPO 설계형 AC’ 승부수",
    "url": "https://www.newstopkorea.com/ko-kr/articles/44411",
    "group": "LUCEN INVEST"
  },
  {
    "type": "NEWS",
    "date": "2026-03-26",
    "source": "더벨",
    "title": "루센인베스트, AC 등록…한화증권 IPO 본부장 출신 창업",
    "url": "https://www.thebell.co.kr/front/newsview.asp?key=202603260805099380101223",
    "group": "LUCEN INVEST"
  },
  {
    "type": "NEWS",
    "date": "2024-04-26",
    "source": "시사저널e",
    "title": "한화證, 셀로맥스사이언스로 스팩합병 3연속 성공 도전",
    "url": "https://www.sisajournal-e.com/news/articleView.html?idxno=402370",
    "group": "김진욱"
  },
  {
    "type": "NEWS",
    "date": "2024-02-07",
    "source": "뉴스웨이",
    "title": "한화투자證, 이에이트로 IPO 복귀···흥행 성공할까",
    "url": "https://www.newsway.co.kr/news/view?ud=2024020707344810931",
    "group": "김진욱"
  },
  {
    "type": "NEWS",
    "date": "2024-01-26",
    "source": "더벨",
    "title": "[IPO & CEO] 이에이트 \"디지털 트윈 기술로 거래소 칼날심사 통과\"",
    "url": "https://www.thebell.co.kr/free/content/ArticleView.asp?key=202401241553336840108190",
    "group": "김진욱"
  },
  {
    "type": "NEWS",
    "date": "2023-12-29",
    "source": "연합인포맥스",
    "title": "[금융가 사람들] 'IPO 재건' 김진욱 한화투자증권 본부장",
    "url": "https://news.einfomax.co.kr/news/articleView.html?idxno=4293060",
    "group": "김진욱"
  },
  {
    "type": "NEWS",
    "date": "2023-12-15",
    "source": "더벨",
    "title": "한화증권, IPO 비즈니스 연말까지 '바쁘다 바뻐'",
    "url": "https://www.thebell.co.kr/free/content/ArticleView.asp?key=202312121633482120107359",
    "group": "김진욱"
  },
  {
    "type": "NEWS",
    "date": "2023-11",
    "source": "더벨",
    "title": "IB ‘힘싣는’ 한화증권, IPO 조직 세분화",
    "url": "https://www.thebell.co.kr/front/newsview.asp?key=202311061446549640108254",
    "group": "김진욱"
  },
  {
    "type": "NEWS",
    "date": "2023-06-09",
    "source": "더벨",
    "title": "[IB 풍향계] 한화증권, 스팩 통해 IPO 비즈니스 '박차'",
    "url": "https://www.thebell.co.kr/free/content/ArticleView.asp?key=202306071324077880105611",
    "group": "김진욱"
  },
  {
    "type": "NEWS",
    "date": "2023-06-01",
    "source": "더벨",
    "title": "한화증권 IPO 비즈니스 확대 원년",
    "url": "https://www.thebell.co.kr/front/newsview.asp?key=202306011546344200109178",
    "group": "김진욱"
  },
  {
    "type": "NEWS",
    "date": "2023-01-11",
    "source": "딜사이트",
    "title": "\"단독 주관 증권사 역량, IPO 성공 좌우\"",
    "url": "https://dealsite.co.kr/articles/97139",
    "group": "김진욱"
  },
  {
    "type": "NEWS",
    "date": "2023-01-05",
    "source": "뉴스웨이",
    "title": "한화투자증권, 티이엠씨 IPO 공들인 까닭",
    "url": "https://www.newsway.co.kr/news/view?tp=1&ud=2023010508385030164",
    "group": "김진욱"
  },
  {
    "type": "NEWS",
    "date": "2022-12-14",
    "source": "시사저널이코노미",
    "title": "티이엠씨증권신고서 제출···한화證 상장주관사 역량 회복 시험대",
    "url": "http://www.sisajournal-e.com/news/articleView.html?idxno=295214",
    "group": "김진욱"
  },
  {
    "type": "NEWS",
    "date": "2022-10-20",
    "source": "뉴시스",
    "title": "[인터뷰]김진욱 한화투자 IPO센터장 \"중형 증권사의 반란?…주3일 지방 갔죠\"",
    "url": "https://newsis.com/view/?id=NISX20221020_0002055219&cID=10401&pID=10400",
    "group": "김진욱"
  },
  {
    "type": "NEWS",
    "date": "2022-10-07",
    "source": "머니투데이",
    "title": "\"단기 외형성장보다 장기적 기술대체가 가능한 기업 발굴\"",
    "url": "https://news.mt.co.kr/mtview.php?no=2022100617274350900",
    "group": "김진욱"
  },
  {
    "type": "NEWS",
    "date": "2022-09-20",
    "source": "더벨",
    "title": "'키맨' 확보 한화증권, 스팩 성공률 높인다",
    "url": "https://www.thebell.co.kr/free/content/ArticleView.asp?key=202209141305464160103254",
    "group": "김진욱"
  },
  {
    "type": "NEWS",
    "date": "2022-08-26",
    "source": "더벨",
    "title": "한화증권이 달라졌다, IPO 시장 '존재감' 키운다",
    "url": "https://www.thebell.co.kr/free/content/ArticleView.asp?key=202208240902149260101675",
    "group": "김진욱"
  },
  {
    "type": "NEWS",
    "date": "2022-07-19",
    "source": "머니투데이",
    "title": "한화투자증권, 2022 지속가능경영보고서 발간",
    "url": "https://www.mt.co.kr/stock/2022/07/19/2022071916350217856",
    "group": "이재만"
  },
  {
    "type": "NEWS",
    "date": "2022",
    "source": "THE CFO",
    "title": "이재만 — 한화투자증권 CFO 인물 프로필 (2022년 기준)",
    "url": "https://www.thecfo.kr/prism/thecfo_view.asp?cfo_id=445&company_id=860026&sdt=2016-03-01",
    "group": "이재만"
  },
  {
    "type": "NEWS",
    "date": "2021-12-15",
    "source": "한국경제",
    "title": "한화투자증권, 환경경영 국제표준 ISO 14001 인증 받아",
    "url": "https://www.hankyung.com/article/2021121593426",
    "group": "이재만"
  }
];
const sorted=posts.slice().sort((a,b)=>b.date.localeCompare(a.date));
function render(el,items){if(!el)return;el.replaceChildren();if(!items.length){el.textContent='등록된 게시물이 없습니다.';return;}for(const p of items){const a=document.createElement('a');a.className='news-row';a.href=p.url;a.target='_blank';a.rel='noopener noreferrer';const context=p.group==='LUCEN INVEST'?'루센인베스트':p.group+' · 한화투자증권 재직 당시';for(const [tag,txt] of [['small',p.type+' · '+p.date+' · '+p.source+' · '+context],['strong',p.title],['span','원문 보기 ↗']]){const n=document.createElement(tag);n.textContent=txt;a.append(n);}el.append(a);}}
render(document.querySelector('#latest-news'),sorted.filter(p=>p.type==='NEWS'&&p.group==='LUCEN INVEST').slice(0,3));
const list=document.querySelector('#news-list');if(list){let filter='ALL',page=1;const year=document.querySelector('#news-year'),q=document.querySelector('#news-query'),pager=document.querySelector('#news-pages'),count=document.querySelector('#news-count');for(const y of [...new Set(sorted.map(p=>p.date.slice(0,4)))]){const o=document.createElement('option');o.value=y;o.textContent=y+'년';year.append(o);}function update(){const term=q.value.trim().toLowerCase();const items=sorted.filter(p=>(filter==='ALL'||p.type===filter)&&(!year.value||p.date.startsWith(year.value))&&(!term||[p.title,p.source,p.group].join(' ').toLowerCase().includes(term)));const pages=Math.max(1,Math.ceil(items.length/10));page=Math.min(page,pages);render(list,items.slice((page-1)*10,page*10));count.textContent='총 '+items.length+'건';pager.replaceChildren();if(pages>1)for(let i=1;i<=pages;i++){const b=document.createElement('button');b.textContent=i;b.setAttribute('aria-current',i===page?'page':'false');b.onclick=()=>{page=i;update();};pager.append(b);}}document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;page=1;document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));update();}));year.onchange=q.oninput=()=>{page=1;update();};update();}
