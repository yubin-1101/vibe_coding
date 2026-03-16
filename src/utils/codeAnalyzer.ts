import type { CodeAnalysis } from '../types';

export function analyzeCodeLocally(code: string): CodeAnalysis {
  const structure = analyzeStructure(code);
  const functions = analyzeFunctions(code);
  const techniques = analyzeTechniques(code);
  const explanation = generateExplanation(code, structure, functions, techniques);

  return { structure, functions, techniques, explanation };
}

function analyzeStructure(code: string): string {
  const parts: string[] = [];

  // HTML 구조 분석
  const tags = code.match(/<(\w+)[\s>]/g)?.map((t) => t.replace(/[<\s>]/g, '')) ?? [];
  const uniqueTags = [...new Set(tags)];

  const hasSemantic = ['header', 'nav', 'main', 'section', 'article', 'footer', 'aside'].filter((t) =>
    uniqueTags.includes(t),
  );
  if (hasSemantic.length > 0) {
    parts.push(`시맨틱 태그 사용: <${hasSemantic.join('>, <')}>`);
  }

  const hasForm = uniqueTags.includes('form') || uniqueTags.includes('input');
  if (hasForm) parts.push('폼 요소 포함');

  const hasList = uniqueTags.includes('ul') || uniqueTags.includes('ol');
  if (hasList) parts.push('리스트 구조 사용');

  const hasTable = uniqueTags.includes('table');
  if (hasTable) parts.push('테이블 구조 사용');

  // 레이아웃 방식
  if (code.includes('display: grid') || code.includes('display:grid')) {
    parts.push('CSS Grid 레이아웃');
  }
  if (code.includes('display: flex') || code.includes('display:flex')) {
    parts.push('Flexbox 레이아웃');
  }
  if (code.includes('position: absolute') || code.includes('position: fixed')) {
    parts.push('절대/고정 포지셔닝 사용');
  }

  if (parts.length === 0) parts.push('기본 HTML 구조');

  return parts.join(' | ');
}

function analyzeFunctions(code: string): string[] {
  const functions: string[] = [];

  // function 선언
  const funcDecls = code.matchAll(/function\s+(\w+)\s*\(([^)]*)\)/g);
  for (const match of funcDecls) {
    const name = match[1];
    const params = match[2].trim();
    const desc = guessFunctionPurpose(name);
    functions.push(`${name}(${params}) — ${desc}`);
  }

  // 화살표 함수 (const/let/var name = ...)
  const arrowFuncs = code.matchAll(/(?:const|let|var)\s+(\w+)\s*=\s*(?:\([^)]*\)|(\w+))\s*=>/g);
  for (const match of arrowFuncs) {
    const name = match[1];
    const desc = guessFunctionPurpose(name);
    functions.push(`${name} — ${desc}`);
  }

  // 주요 DOM API 메서드 사용
  const domMethods = [
    { pattern: /getElementById\s*\(\s*['"](\w+)['"]\s*\)/g, desc: (id: string) => `getElementById("${id}") — ID로 요소 선택` },
    { pattern: /querySelector\s*\(\s*['"]([^'"]+)['"]\s*\)/g, desc: (sel: string) => `querySelector("${sel}") — CSS 선택자로 요소 선택` },
    { pattern: /querySelectorAll\s*\(\s*['"]([^'"]+)['"]\s*\)/g, desc: (sel: string) => `querySelectorAll("${sel}") — 다수 요소 선택` },
  ];
  for (const { pattern, desc } of domMethods) {
    const matches = code.matchAll(pattern);
    for (const m of matches) {
      functions.push(desc(m[1]));
    }
  }

  // 이벤트 리스너
  const events = code.matchAll(/addEventListener\s*\(\s*['"](\w+)['"]/g);
  for (const match of events) {
    functions.push(`addEventListener("${match[1]}") — ${match[1]} 이벤트 감지`);
  }

  // fetch 사용
  if (code.includes('fetch(')) {
    functions.push('fetch() — 외부 API 데이터 요청');
  }

  // localStorage
  if (code.includes('localStorage.getItem') || code.includes('localStorage.setItem')) {
    functions.push('localStorage — 브라우저 로컬 저장소 사용');
  }

  // setTimeout / setInterval
  if (code.includes('setTimeout')) functions.push('setTimeout() — 지연 실행');
  if (code.includes('setInterval')) functions.push('setInterval() — 반복 실행');

  // 중복 제거
  return [...new Set(functions)];
}

function guessFunctionPurpose(name: string): string {
  const lower = name.toLowerCase();
  if (lower.includes('render') || lower.includes('display') || lower.includes('show')) return '화면 렌더링/표시';
  if (lower.includes('handle') || lower.includes('on')) return '이벤트 핸들러';
  if (lower.includes('toggle')) return '상태 토글';
  if (lower.includes('add') || lower.includes('create') || lower.includes('append')) return '요소 추가/생성';
  if (lower.includes('remove') || lower.includes('delete') || lower.includes('clear')) return '요소 제거';
  if (lower.includes('update') || lower.includes('set') || lower.includes('change')) return '값 업데이트';
  if (lower.includes('get') || lower.includes('fetch') || lower.includes('load')) return '데이터 가져오기';
  if (lower.includes('save') || lower.includes('store') || lower.includes('submit')) return '데이터 저장/제출';
  if (lower.includes('validate') || lower.includes('check')) return '유효성 검증';
  if (lower.includes('format') || lower.includes('parse')) return '데이터 변환/포맷';
  if (lower.includes('init') || lower.includes('setup')) return '초기화';
  if (lower.includes('animate') || lower.includes('transition')) return '애니메이션 처리';
  if (lower.includes('filter') || lower.includes('search') || lower.includes('sort')) return '데이터 필터/검색/정렬';
  if (lower.includes('open') || lower.includes('close')) return '열기/닫기';
  return '사용자 정의 함수';
}

function analyzeTechniques(code: string): string[] {
  const techs: string[] = [];

  // CSS 기술
  if (code.includes('var(--')) techs.push('CSS 변수 (Custom Properties) — 재사용 가능한 값 정의');
  if (code.includes('@media')) techs.push('미디어 쿼리 — 반응형 디자인 구현');
  if (code.includes('@keyframes')) techs.push('CSS 키프레임 애니메이션');
  if (code.includes('transition:') || code.includes('transition :')) techs.push('CSS 트랜지션 — 부드러운 상태 변화');
  if (code.includes('transform:')) techs.push('CSS Transform — 요소 변형 (이동, 회전, 크기)');
  if (code.includes('box-shadow')) techs.push('Box Shadow — 그림자 효과');
  if (code.includes('linear-gradient') || code.includes('radial-gradient')) techs.push('CSS 그라데이션');
  if (code.includes('display: grid') || code.includes('display:grid')) techs.push('CSS Grid — 2차원 레이아웃 시스템');
  if (code.includes('display: flex') || code.includes('display:flex')) techs.push('Flexbox — 1차원 레이아웃 시스템');
  if (code.includes(':hover')) techs.push(':hover 가상 클래스 — 마우스 오버 효과');
  if (code.includes(':focus')) techs.push(':focus 가상 클래스 — 포커스 스타일');
  if (code.includes('::before') || code.includes('::after')) techs.push('가상 요소 (::before/::after)');
  if (code.includes('border-radius')) techs.push('Border Radius — 둥근 모서리');
  if (code.includes('opacity')) techs.push('Opacity — 투명도 조절');
  if (code.includes('z-index')) techs.push('Z-index — 요소 쌓임 순서 제어');
  if (code.includes('overflow')) techs.push('Overflow — 넘침 콘텐츠 처리');
  if (code.includes('calc(')) techs.push('CSS calc() — 동적 크기 계산');
  if (code.includes('clamp(')) techs.push('CSS clamp() — 반응형 값 제한');

  // JS 기술
  if (code.includes('async') || code.includes('await')) techs.push('Async/Await — 비동기 프로그래밍');
  if (code.includes('.map(') || code.includes('.filter(') || code.includes('.reduce(')) {
    techs.push('배열 고차 함수 (map/filter/reduce)');
  }
  if (code.includes('template') || code.includes('`')) {
    if (code.includes('${')) techs.push('템플릿 리터럴 — 문자열 내 변수 삽입');
  }
  if (code.includes('...') && (code.includes('...{') || code.includes('...[') || code.includes('... '))) {
    techs.push('스프레드 연산자 (...)');
  }
  if (code.includes('class ') && code.includes('constructor')) techs.push('ES6 클래스 문법');
  if (code.includes('import ') || code.includes('export ')) techs.push('ES 모듈 (import/export)');
  if (code.includes('JSON.parse') || code.includes('JSON.stringify')) techs.push('JSON 파싱/직렬화');
  if (code.includes('new Date') || code.includes('Date.now')) techs.push('Date API — 날짜/시간 처리');

  // HTML 기술
  if (code.includes('aria-')) techs.push('ARIA 속성 — 웹 접근성');
  if (code.includes('data-')) techs.push('data- 속성 — 커스텀 데이터 저장');
  if (code.includes('<canvas')) techs.push('Canvas API — 그래픽 렌더링');
  if (code.includes('<svg')) techs.push('SVG — 벡터 그래픽');
  if (code.includes('<video') || code.includes('<audio')) techs.push('미디어 요소 (video/audio)');

  return techs;
}

function generateExplanation(
  code: string,
  structure: string,
  functions: string[],
  techniques: string[],
): string {
  const parts: string[] = [];

  // HTML 설명
  const hasStyle = code.includes('<style');
  const hasScript = code.includes('<script');
  parts.push(
    `이 코드는 단일 HTML 파일로 구성되어 있으며${hasStyle ? ', <style> 태그에 CSS가' : ''}${hasScript ? ', <script> 태그에 JavaScript가' : ''} 포함되어 있습니다.`,
  );

  // 구조 설명
  parts.push(`레이아웃은 ${structure.split(' | ')[0]}을(를) 기반으로 구성되어 있습니다.`);

  // 기능 설명
  if (functions.length > 0) {
    parts.push(`JavaScript에서 ${functions.length}개의 주요 함수/기능이 사용되어 동적인 동작을 구현합니다.`);
  } else if (hasScript) {
    parts.push('JavaScript가 포함되어 있어 동적인 상호작용이 가능합니다.');
  }

  // 기술 설명
  const cssTechs = techniques.filter(
    (t) => t.includes('CSS') || t.includes('Flex') || t.includes('Grid') || t.includes('hover') || t.includes('미디어'),
  );
  if (cssTechs.length > 0) {
    parts.push(`스타일링에는 ${cssTechs.slice(0, 3).map((t) => t.split(' — ')[0]).join(', ')} 등의 CSS 기술이 활용되었습니다.`);
  }

  return parts.join(' ');
}
