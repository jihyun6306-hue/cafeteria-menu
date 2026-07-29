/* ============================================
   오늘의 카페테리아 — app
   ============================================ */

const CATEGORY_COLOR = {
  중식: 'var(--c-chinese)',
  양식: 'var(--c-western)',
  일식: 'var(--c-japanese)',
};

/* ---------- 코너(픽업 장소) 정보 ---------- */
const CORNERS = {
  wok:    { name: '아시안 웍',       floor: 'B1', station: '3번 스테이션', hours: '11:30–14:00 / 17:30–19:30', desc: '중식 웍 요리와 튀김을 주문 즉시 조리합니다.' },
  noodle: { name: '누들 바',         floor: 'B1', station: '1번 스테이션', hours: '11:30–14:00 / 17:30–19:30', desc: '면을 주문 후 삶아 내는 국물 요리 전용 코너.' },
  sushi:  { name: '스시 & 돈부리',   floor: 'B1', station: '5번 스테이션', hours: '11:30–14:00 (석식 미운영)', desc: '당일 입고된 생선으로 초밥과 덮밥을 만듭니다.' },
  katsu:  { name: '가츠엔',          floor: 'B1', station: '4번 스테이션', hours: '11:30–14:00 / 17:30–19:30', desc: '돈카츠·일본식 카레·오뎅 전문 코너.' },
  grill:  { name: '그릴 & 파스타',   floor: '1F', station: '2번 스테이션', hours: '11:30–14:00 / 17:30–19:30', desc: '화덕과 그릴을 사용하는 양식 코너.' },
  deli:   { name: '델리 & 샐러드바', floor: '1F', station: '6번 스테이션', hours: '07:30–19:30 (종일)', desc: '샐러드와 수프를 직접 담아 가는 셀프 코너.' },
};

/* ---------- 메뉴 데이터 ---------- */
const MENUS = [
  /* ===== 중식 ===== */
  {
    id: 'c1', cat: '중식', emoji: '🍜', img: 'images/c1.jpg', corner: 'noodle',
    name: '사천 마라탕면', en: 'Sichuan Mala Noodle',
    price: 9500, kcal: 720, rating: 4.8, spicy: 3,
    desc: '사천식 마라 육수에 수타면과 청경채, 목이버섯, 소고기를 듬뿍 넣어 끓여낸 얼얼하고 시원한 국물 요리.',
    tags: ['매운맛', '면요리', '인기'],
    allergy: '대두, 밀, 소고기, 계란',
    origin: '소고기(호주산), 배추(국내산)',
    recommend: true,
  },
  {
    id: 'c2', cat: '중식', emoji: '🥟', img: 'images/c2.jpg', corner: 'wok',
    name: '삼선 군만두', en: 'Pan-fried Seafood Dumpling',
    price: 6000, kcal: 480, rating: 4.5, spicy: 0,
    desc: '새우·부추·돼지고기를 채운 만두를 무쇠팬에 바삭하게 구워냈습니다. 흑초 간장과 함께 제공.',
    tags: ['튀김', '사이드'],
    allergy: '밀, 새우, 돼지고기, 대두',
    origin: '돼지고기(국내산), 새우(베트남산)',
  },
  {
    id: 'c3', cat: '중식', emoji: '🍚', img: 'images/c3.jpg', corner: 'wok',
    name: '광동식 새우 볶음밥', en: 'Cantonese Shrimp Fried Rice',
    price: 8500, kcal: 640, rating: 4.6, spicy: 0,
    desc: '센 불에 단숨에 볶아 불맛을 입힌 밥에 통새우와 계란, 대파를 넣어 담백하게 마무리했습니다.',
    tags: ['밥요리', '순한맛'],
    allergy: '새우, 계란, 대두',
    origin: '쌀(국내산), 새우(에콰도르산)',
  },
  {
    id: 'c4', cat: '중식', emoji: '🍗', img: 'images/c4.jpg', corner: 'wok',
    name: '깐풍기', en: 'Kkanpunggi',
    price: 11000, kcal: 810, rating: 4.7, spicy: 2,
    desc: '두 번 튀긴 닭다리살에 마늘·건고추·간장 소스를 조려 낸 새콤달콤 매콤한 대표 중화요리.',
    tags: ['매운맛', '튀김', '인기'],
    allergy: '밀, 닭고기, 대두, 땅콩',
    origin: '닭고기(국내산)',
    recommend: true,
  },
  {
    id: 'c5', cat: '중식', emoji: '🍲', img: 'images/c5.jpg', corner: 'wok',
    name: '마파두부덮밥', en: 'Mapo Tofu Rice',
    price: 8000, kcal: 690, rating: 4.4, spicy: 2,
    desc: '두반장과 화자오로 볶은 다진 고기 소스를 연두부 위에 얹어 밥과 함께 즐기는 한 그릇 메뉴.',
    tags: ['매운맛', '밥요리'],
    allergy: '대두, 밀, 돼지고기',
    origin: '두부(국내산), 돼지고기(국내산)',
  },
  {
    id: 'c6', cat: '중식', emoji: '🥡', img: 'images/c6.jpg', corner: 'wok',
    name: '유린기 샐러드', en: 'Yurinchi Salad',
    price: 9000, kcal: 520, rating: 4.3, spicy: 1,
    desc: '바삭한 닭가슴살 튀김을 채소 위에 올리고 간장 식초 소스를 뿌린 산뜻한 중화풍 샐러드.',
    tags: ['샐러드', '가벼움'],
    allergy: '밀, 닭고기, 대두',
    origin: '닭고기(브라질산)',
    soldout: true,
  },

  /* ===== 양식 ===== */
  {
    id: 'w1', cat: '양식', emoji: '🍝', img: 'images/w1.jpg', corner: 'grill',
    name: '트러플 크림 파스타', en: 'Truffle Cream Pasta',
    price: 12000, kcal: 780, rating: 4.9, spicy: 0,
    desc: '생크림 소스에 블랙 트러플 오일과 파르미지아노를 더한 진한 풍미의 페투치네.',
    tags: ['파스타', '베스트', '순한맛'],
    allergy: '밀, 우유, 계란',
    origin: '밀(미국산), 유제품(국내산)',
    recommend: true,
  },
  {
    id: 'w2', cat: '양식', emoji: '🥩', img: 'images/w2.jpg', corner: 'grill',
    name: '허브 그릴 스테이크', en: 'Herb Grilled Steak',
    price: 16500, kcal: 640, rating: 4.8, spicy: 0,
    desc: '로즈마리와 통후추로 마리네이드한 부채살을 미디엄으로 구워 감자 퓨레와 함께 냅니다.',
    tags: ['단백질', '프리미엄'],
    allergy: '소고기, 우유',
    origin: '소고기(미국산)',
  },
  {
    id: 'w3', cat: '양식', emoji: '🍕', img: 'images/w3.jpg', corner: 'grill',
    name: '마르게리타 피자', en: 'Margherita Pizza',
    price: 11000, kcal: 720, rating: 4.5, spicy: 0,
    desc: '화덕에서 구운 도우 위에 산 마르자노 토마토 소스, 생 모차렐라, 바질을 올린 정통 나폴리 스타일.',
    tags: ['피자', '채식 가능'],
    allergy: '밀, 우유',
    origin: '치즈(이탈리아산), 밀(미국산)',
  },
  {
    id: 'w4', cat: '양식', emoji: '🥗', img: 'images/w4.jpg', corner: 'deli',
    name: '리코타 비트 샐러드', en: 'Ricotta & Beet Salad',
    price: 8500, kcal: 320, rating: 4.4, spicy: 0,
    desc: '구운 비트와 홈메이드 리코타, 호두를 발사믹 드레싱에 버무린 저칼로리 샐러드.',
    tags: ['저칼로리', '채식', '샐러드'],
    allergy: '우유, 호두',
    origin: '비트(국내산)',
  },
  {
    id: 'w5', cat: '양식', emoji: '🍔', img: 'images/w5.jpg', corner: 'grill',
    name: '수제 체다 버거', en: 'Handmade Cheddar Burger',
    price: 10500, kcal: 890, rating: 4.6, spicy: 1,
    desc: '100% 소고기 패티에 숙성 체다와 캐러멜라이즈드 어니언을 겹쳐 브리오슈 번에 담았습니다.',
    tags: ['버거', '인기'],
    allergy: '밀, 우유, 계란, 소고기',
    origin: '소고기(호주산)',
  },
  {
    id: 'w6', cat: '양식', emoji: '🍲', img: 'images/w6.jpg', corner: 'deli',
    name: '토마토 미네스트로네', en: 'Minestrone Soup',
    price: 6500, kcal: 260, rating: 4.2, spicy: 0,
    desc: '제철 채소와 병아리콩을 토마토 베이스에 푹 끓여 낸 담백한 이탈리안 수프.',
    tags: ['저칼로리', '수프', '채식'],
    allergy: '셀러리, 밀',
    origin: '토마토(국내산)',
  },

  /* ===== 일식 ===== */
  {
    id: 'j1', cat: '일식', emoji: '🍣', img: 'images/j1.jpg', corner: 'sushi',
    name: '모둠 초밥 10P', en: 'Assorted Sushi 10pcs',
    price: 15000, kcal: 560, rating: 4.9, spicy: 0,
    desc: '당일 입고된 연어·광어·새우·계란 등 10가지 네타를 셰프가 직접 쥐어 냅니다. 미소시루 포함.',
    tags: ['베스트', '해산물', '프리미엄'],
    allergy: '생선, 새우, 계란, 대두',
    origin: '연어(노르웨이산), 광어(국내산)',
    recommend: true,
  },
  {
    id: 'j2', cat: '일식', emoji: '🍜', img: 'images/j2.jpg', corner: 'noodle',
    name: '돈코츠 라멘', en: 'Tonkotsu Ramen',
    price: 10000, kcal: 830, rating: 4.7, spicy: 1,
    desc: '돼지 사골을 12시간 우려낸 진한 백탕 육수에 차슈, 반숙란, 목이버섯을 올렸습니다.',
    tags: ['면요리', '인기'],
    allergy: '밀, 돼지고기, 계란, 대두',
    origin: '돼지고기(국내산), 밀(미국산)',
  },
  {
    id: 'j3', cat: '일식', emoji: '🍱', img: 'images/j3.jpg', corner: 'sushi',
    name: '연어 사케동', en: 'Salmon Sakedon',
    price: 13000, kcal: 610, rating: 4.8, spicy: 0,
    desc: '두툼하게 썬 생연어를 초밥용 밥 위에 가득 올리고 특제 간장과 와사비를 곁들였습니다.',
    tags: ['해산물', '덮밥'],
    allergy: '생선, 대두, 밀',
    origin: '연어(노르웨이산), 쌀(국내산)',
  },
  {
    id: 'j4', cat: '일식', emoji: '🍤', img: 'images/j4.jpg', corner: 'noodle',
    name: '새우 튀김 우동', en: 'Tempura Udon',
    price: 9500, kcal: 700, rating: 4.5, spicy: 0,
    desc: '가쓰오부시 다시에 쫄깃한 사누키 우동면, 바삭하게 튀긴 대하 튀김 두 마리를 올렸습니다.',
    tags: ['면요리', '튀김'],
    allergy: '밀, 새우, 대두, 계란',
    origin: '새우(베트남산), 밀(호주산)',
  },
  {
    id: 'j5', cat: '일식', emoji: '🍛', img: 'images/j5.jpg', corner: 'katsu',
    name: '가츠 카레', en: 'Katsu Curry',
    price: 11000, kcal: 950, rating: 4.6, spicy: 2,
    desc: '이틀간 숙성한 일본식 카레에 두툼한 등심 돈카츠를 올린 든든한 한 접시.',
    tags: ['밥요리', '든든한'],
    allergy: '밀, 돼지고기, 계란, 우유',
    origin: '돼지고기(국내산)',
  },
  {
    id: 'j6', cat: '일식', emoji: '🍢', img: 'images/j6.jpg', corner: 'katsu',
    name: '오뎅 나베', en: 'Oden Nabe',
    price: 8500, kcal: 380, rating: 4.3, spicy: 0,
    desc: '무, 곤약, 어묵, 유부주머니를 맑은 다시 국물에 오래 끓여 낸 따뜻한 냄비 요리.',
    tags: ['저칼로리', '국물'],
    allergy: '생선, 대두, 밀',
    origin: '어묵(국내산), 무(국내산)',
  },
];

/* ---------- 사진 출처 (Wikimedia Commons) ---------- */
const CREDITS = [
  { id: 'c1', artist: 'N509FZ', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Malatang_from_Hope_Tree_(20220226172344).jpg' },
  { id: 'c2', artist: 'a2335825', license: 'CC BY-SA 2.0', source: 'https://commons.wikimedia.org/wiki/File:15_pan_fried_dumplings_of_Bafang_Yunji_20150305.jpg' },
  { id: 'c3', artist: 'Ralff Nestor Nacor', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Shrimp_Fried_Rice_(Taiwan).jpg' },
  { id: 'c4', artist: 'erin', license: 'CC BY 2.0', source: 'https://commons.wikimedia.org/wiki/File:Kkanpunggi.jpg' },
  { id: 'c5', artist: 'Sichuanfoodlover', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Authentic_Mapo_Tofu.jpg' },
  { id: 'c6', artist: '毒島みるく', license: 'CC0', source: 'https://commons.wikimedia.org/wiki/File:Youlinji_of_Gyouza_no_Ohsho_(1).jpg' },
  { id: 'w1', artist: 'Missvain', license: 'CC BY 4.0', source: 'https://commons.wikimedia.org/wiki/File:Shaved_black_truffles_with_pasta_-_Spago_Las_Vegas_-_March_2022_-_Sarah_Stierch.jpg' },
  { id: 'w2', artist: 'JIP', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Beef_sirloin_on_a_square_plate.jpg' },
  { id: 'w3', artist: 'Mario56', license: 'CC BY-SA 3.0', source: 'https://commons.wikimedia.org/wiki/File:Margherita_Originale.JPG' },
  { id: 'w4', artist: 'Chris Olszewski', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Beetroot,_spinach,_rocket,_goat_cheese_and_pumpkin_seeds_salad.jpg' },
  { id: 'w5', artist: 'Horacio Cambeiro', license: 'CC BY-SA 3.0', source: 'https://commons.wikimedia.org/wiki/File:Argentine_hamburgers_made_with_Paty_Cl%C3%A1sicas_patties,_lettuce,_tomato,_fried_egg,_and_mozzarella_cheese_on_Don_Yeyo_buns,_with_a_jar_of_malagueta_chili_peppers.jpg' },
  { id: 'w6', artist: 'Katrin Morenz', license: 'CC BY-SA 2.0', source: 'https://commons.wikimedia.org/wiki/File:Minestrone_soup.jpg' },
  { id: 'j1', artist: 'Joli Rumi', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Sushi_platter,_Nikko,_Japan.jpg' },
  { id: 'j2', artist: 'Andy Li', license: 'CC0', source: 'https://commons.wikimedia.org/wiki/File:Tonkotsu_Ramen_-_Goemon_Ramen_Bar_2023-06-06.jpg' },
  { id: 'j3', artist: 'ノボホショコロトソ', license: 'CC BY 4.0', source: 'https://commons.wikimedia.org/wiki/File:Salmon_don_of_Nakau.jpg' },
  { id: 'j4', artist: 'IXTA9839', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Chicken_and_burdock_tempura_udon_in_Sukesan_Udon_Maebashi-Nishi.jpg' },
  { id: 'j5', artist: 'ノボホショコロトソ', license: 'CC BY 4.0', source: 'https://commons.wikimedia.org/wiki/File:Jumbo_katsu_curry_rice_01.jpg' },
  { id: 'j6', artist: 'kimubert', license: 'CC BY 2.0', source: 'https://commons.wikimedia.org/wiki/File:Oden,_in_pot_(8413358163).jpg' },
];

/* ---------- 상태 ---------- */
const state = { filter: 'all', keyword: '', sort: 'default' };

/* ---------- DOM ---------- */
const $ = (sel) => document.querySelector(sel);
const menuGrid    = $('#menuGrid');
const heroGrid    = $('#heroGrid');
const emptyState  = $('#emptyState');
const resultCount = $('#resultCount');
const modal       = $('#modal');
const modalBody   = $('#modalBody');

/* ---------- 유틸 ---------- */
const won = (n) => n.toLocaleString('ko-KR') + '원';
const spicyLabel = (lv) => lv > 0 ? '🌶'.repeat(lv) : '순한맛';
const stars = (r) => '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));

/* 'B1 · 아시안 웍' 형태의 픽업 위치 문자열 */
function cornerLabel(m) {
  const c = CORNERS[m.corner];
  return c ? `${c.floor} · ${c.name}` : '위치 미정';
}

/* 이미지 로드 실패 시 이모지 폴백이 드러나도록 숨김 처리 */
function thumbImg(m, cls, eager) {
  return `<img class="${cls}" src="${m.img}" alt="${m.name}"
               ${eager ? '' : 'loading="lazy"'} decoding="async"
               onerror="this.style.display='none'">`;
}

/* ---------- 날짜 & 영업 상태 ---------- */
function renderToday() {
  const now = new Date();
  const days = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];

  $('#todayDate').textContent =
    `${now.getFullYear()}년 ${now.getMonth() + 1}월 ${now.getDate()}일`;
  $('#todayDay').textContent = days[now.getDay()];

  const mins = now.getHours() * 60 + now.getMinutes();
  const slots = [
    { name: '조식', from: 7 * 60 + 30, to: 9 * 60 },
    { name: '중식', from: 11 * 60 + 30, to: 14 * 60 },
    { name: '석식', from: 17 * 60 + 30, to: 19 * 60 + 30 },
  ];

  const el = $('#openStatus');
  const weekend = now.getDay() === 0 || now.getDay() === 6;
  const current = slots.find((s) => mins >= s.from && mins < s.to);

  if (weekend) {
    el.className = 'status is-close';
    el.innerHTML = '<span class="dot"></span>주말 휴무';
    return;
  }
  if (current) {
    el.className = 'status is-open';
    el.innerHTML = `<span class="dot"></span>${current.name} 운영 중`;
  } else {
    const next = slots.find((s) => mins < s.from);
    el.className = 'status is-close';
    el.innerHTML = `<span class="dot"></span>${next ? `준비 중 · 다음 ${next.name} 오픈` : '오늘 운영 종료'}`;
  }
}

/* ---------- 추천 메뉴 ---------- */
function renderHero() {
  heroGrid.innerHTML = MENUS.filter((m) => m.recommend).map((m) => `
    <article class="hero-card" data-id="${m.id}" style="--cat-color:${CATEGORY_COLOR[m.cat]}">
      <div class="hero-card__thumb">
        <span class="fallback">${m.emoji}</span>
        ${thumbImg(m, 'hero-card__img', true)}
      </div>
      <div class="hero-card__info">
        <div class="hero-card__cat">${m.cat}</div>
        <h3 class="hero-card__name">${m.name}</h3>
        <div class="hero-card__meta">${won(m.price)} · ${m.kcal}kcal · ★ ${m.rating}</div>
        <div class="loc"><span class="loc__pin">📍</span>${cornerLabel(m)}</div>
      </div>
    </article>
  `).join('');
}

/* ---------- 목록 ---------- */
function getVisibleMenus() {
  const kw = state.keyword.trim().toLowerCase();

  let list = MENUS.filter((m) => {
    const byCat = state.filter === 'all' || m.cat === state.filter;
    const byKw = !kw
      || m.name.toLowerCase().includes(kw)
      || m.en.toLowerCase().includes(kw)
      || m.desc.toLowerCase().includes(kw)
      || cornerLabel(m).toLowerCase().includes(kw)
      || m.tags.some((t) => t.toLowerCase().includes(kw));
    return byCat && byKw;
  });

  const sorters = {
    'price-asc':   (a, b) => a.price - b.price,
    'price-desc':  (a, b) => b.price - a.price,
    'kcal-asc':    (a, b) => a.kcal - b.kcal,
    'rating-desc': (a, b) => b.rating - a.rating,
  };
  if (sorters[state.sort]) list = [...list].sort(sorters[state.sort]);

  return list;
}

function renderMenus() {
  const list = getVisibleMenus();

  resultCount.innerHTML = `총 <strong>${list.length}개</strong>의 메뉴`;
  emptyState.hidden = list.length !== 0;

  menuGrid.innerHTML = list.map((m, i) => `
    <article class="card ${m.soldout ? 'is-soldout' : ''}"
             data-id="${m.id}"
             style="--cat-color:${CATEGORY_COLOR[m.cat]}; animation-delay:${i * 35}ms">
      <div class="card__thumb">
        <span class="fallback">${m.emoji}</span>
        ${thumbImg(m, 'card__img', i < 3)}
        <span class="card__cat">${m.cat}</span>
        ${m.soldout ? '<div class="card__soldout">SOLD OUT</div>' : ''}
      </div>
      <div class="card__body">
        <div class="card__head">
          <div>
            <h3 class="card__name">${m.name}</h3>
            <div class="card__en">${m.en}</div>
          </div>
          <div class="card__price">${won(m.price)}</div>
        </div>
        <div class="loc loc--card"><span class="loc__pin">📍</span>${cornerLabel(m)}</div>
        <p class="card__desc">${m.desc}</p>
        <div class="card__tags">
          ${m.tags.map((t) => `<span class="chip ${t === '인기' || t === '베스트' ? 'chip--hot' : ''}">${t}</span>`).join('')}
        </div>
        <div class="card__foot">
          <span class="rating"><span>★</span> ${m.rating}</span>
          <span>${m.kcal} kcal · ${spicyLabel(m.spicy)}</span>
        </div>
      </div>
    </article>
  `).join('');
}

/* ---------- 상세 모달 ---------- */
function openDetail(id) {
  const m = MENUS.find((x) => x.id === id);
  if (!m) return;
  const credit = CREDITS.find((c) => c.id === id);
  const corner = CORNERS[m.corner];

  modalBody.innerHTML = `
    <div style="--cat-color:${CATEGORY_COLOR[m.cat]}">
      <div class="detail__thumb">
        <span class="fallback">${m.emoji}</span>
        ${thumbImg(m, 'detail__img', true)}
      </div>
      <div class="detail__body">
        <div class="detail__cat">${m.cat}${m.soldout ? ' · 품절' : ''}</div>
        <h2 class="detail__name" id="modalTitle">${m.name}</h2>
        <div class="detail__en">${m.en}</div>
        <p class="detail__desc">${m.desc}</p>

        <div class="detail__stats">
          <div class="stat"><div class="stat__v">${won(m.price)}</div><div class="stat__k">가격</div></div>
          <div class="stat"><div class="stat__v">${m.kcal}</div><div class="stat__k">칼로리 (kcal)</div></div>
          <div class="stat"><div class="stat__v">${spicyLabel(m.spicy)}</div><div class="stat__k">맵기</div></div>
        </div>

        ${corner ? `
        <div class="detail__row detail__corner">
          <h4>픽업 장소</h4>
          <div class="corner-box">
            <div class="corner-box__head">
              <span class="corner-box__floor">${corner.floor}</span>
              <strong>${corner.name}</strong>
              <span class="corner-box__station">${corner.station}</span>
            </div>
            <p class="corner-box__desc">${corner.desc}</p>
            <p class="corner-box__hours">🕒 ${corner.hours}</p>
          </div>
        </div>` : ''}

        <div class="detail__row">
          <h4>평점</h4>
          <p><span style="color:#e8a33d">${stars(m.rating)}</span> ${m.rating} / 5.0</p>
        </div>
        <div class="detail__row">
          <h4>알레르기 유발 성분</h4>
          <p>${m.allergy}</p>
        </div>
        <div class="detail__row">
          <h4>원산지</h4>
          <p>${m.origin}</p>
        </div>
        <div class="detail__row">
          <h4>태그</h4>
          <div class="card__tags" style="margin:0">
            ${m.tags.map((t) => `<span class="chip">${t}</span>`).join('')}
          </div>
        </div>
        ${credit ? `
        <div class="detail__row detail__credit">
          <h4>사진 출처</h4>
          <p><a href="${credit.source}" target="_blank" rel="noopener noreferrer">${credit.artist}</a>
             · ${credit.license} · Wikimedia Commons</p>
        </div>` : ''}
      </div>
    </div>
  `;

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeDetail() {
  modal.hidden = true;
  document.body.style.overflow = '';
}

/* ---------- 코너 안내 ---------- */
function renderCorners() {
  const el = $('#cornerList');
  if (!el) return;
  el.innerHTML = Object.entries(CORNERS).map(([key, c]) => {
    const count = MENUS.filter((m) => m.corner === key).length;
    return `<li class="corner-item">
      <span class="corner-item__floor">${c.floor}</span>
      <span class="corner-item__name">${c.name}</span>
      <span class="corner-item__station">${c.station}</span>
      <span class="corner-item__count">${count}종</span>
    </li>`;
  }).join('');
}

/* ---------- 사진 출처 목록 ---------- */
function renderCredits() {
  const el = $('#credits');
  if (!el) return;
  el.innerHTML = CREDITS.map((c) => {
    const m = MENUS.find((x) => x.id === c.id);
    return `<li><span class="credits__dish">${m ? m.name : c.id}</span>
      <a href="${c.source}" target="_blank" rel="noopener noreferrer">${c.artist}</a>
      <span class="credits__lic">${c.license}</span></li>`;
  }).join('');
}

/* ---------- 테마 ---------- */
function initTheme() {
  const saved = localStorage.getItem('cafeteria-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  setTheme(saved || (prefersDark ? 'dark' : 'light'));
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  $('#themeIcon').textContent = theme === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('cafeteria-theme', theme);
}

/* ---------- 이벤트 ---------- */
$('#tabs').addEventListener('click', (e) => {
  const tab = e.target.closest('.tab');
  if (!tab) return;
  document.querySelectorAll('.tab').forEach((t) => t.classList.remove('is-active'));
  tab.classList.add('is-active');
  state.filter = tab.dataset.filter;
  renderMenus();
});

$('#searchInput').addEventListener('input', (e) => {
  state.keyword = e.target.value;
  renderMenus();
});

$('#sortSelect').addEventListener('change', (e) => {
  state.sort = e.target.value;
  renderMenus();
});

$('#themeToggle').addEventListener('click', () => {
  setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
});

document.addEventListener('click', (e) => {
  if (e.target.closest('[data-close]')) { closeDetail(); return; }
  if (e.target.closest('#credits')) return;      // 출처 링크는 모달을 열지 않음
  const card = e.target.closest('.card, .hero-card');
  if (card) openDetail(card.dataset.id);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.hidden) closeDetail();
});

/* ---------- 시작 ---------- */
initTheme();
renderToday();
renderHero();
renderMenus();
renderCorners();
renderCredits();
setInterval(renderToday, 60_000);
