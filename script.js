const form = document.querySelector("#fortune-form");
const result = document.querySelector("#result");

const heavenlyStems = ["갑", "을", "병", "정", "무", "기", "경", "신", "임", "계"];
const earthlyBranches = ["자", "축", "인", "묘", "진", "사", "오", "미", "신", "유", "술", "해"];
const elements = ["목", "화", "토", "금", "수"];
const elementMessages = {
  "목": "성장과 확장의 기운이 강해 배움, 이동, 새 인연에서 운이 살아납니다.",
  "화": "표현과 명예의 불씨가 밝아 사람 앞에 서거나 결과를 드러낼 때 길합니다.",
  "토": "기반을 다지는 힘이 좋아 집, 일터, 장기 계획에서 안정이 쌓입니다.",
  "금": "판단과 정리의 운이 또렷해 계약, 기준 세우기, 재정 관리에 강점이 있습니다.",
  "수": "직감과 흐름을 읽는 힘이 좋아 협상, 연구, 멀리 보는 선택에 유리합니다."
};
const zodiac = [
  ["염소자리", "책임감과 실속"],
  ["물병자리", "개성과 변화"],
  ["물고기자리", "감수성과 직관"],
  ["양자리", "개척과 속도"],
  ["황소자리", "꾸준함과 소유"],
  ["쌍둥이자리", "소통과 순발력"],
  ["게자리", "보호와 가족"],
  ["사자자리", "자존감과 무대"],
  ["처녀자리", "분석과 정돈"],
  ["천칭자리", "균형과 관계"],
  ["전갈자리", "집중과 재생"],
  ["사수자리", "탐험과 확장"]
];
const lifePathThemes = {
  1: ["시작하는 사람", "누가 시키기 전에 길을 내는 힘", "혼자 결정해야 운이 빨라지는 구조"],
  2: ["잇는 사람", "사람 사이의 온도와 균형을 읽는 힘", "협력 속에서 복이 커지는 구조"],
  3: ["표현하는 사람", "말과 감각으로 분위기를 바꾸는 힘", "드러낼수록 기회가 붙는 구조"],
  4: ["쌓는 사람", "흔들리지 않는 체계와 반복의 힘", "기반을 만들 때 인생이 펴지는 구조"],
  5: ["흐르는 사람", "변화와 이동을 기회로 바꾸는 힘", "한곳에 묶이면 운이 답답해지는 구조"],
  6: ["돌보는 사람", "책임과 아름다움을 함께 세우는 힘", "관계와 공간을 가꿀 때 복이 모이는 구조"],
  7: ["파고드는 사람", "겉보다 속을 보려는 통찰의 힘", "혼자 깊어지는 시간이 운을 여는 구조"],
  8: ["이루는 사람", "현실 감각과 성취욕을 다루는 힘", "큰 판을 맡을수록 그릇이 커지는 구조"],
  9: ["마무리하는 사람", "넓은 시야와 포용으로 흐름을 정리하는 힘", "베풀고 비울 때 새 운이 들어오는 구조"]
};
const elementNatures = {
  "목": ["자라나는 나무", "확장", "배움", "새 인연"],
  "화": ["밝게 타오르는 불", "표현", "명예", "직감적인 결단"],
  "토": ["중심을 잡는 땅", "안정", "축적", "생활 기반"],
  "금": ["단단히 벼린 쇠", "판단", "정리", "재물 감각"],
  "수": ["깊게 흐르는 물", "직관", "협상", "장기적인 흐름"]
};
const toneDetails = {
  "책임감과 실속": "겉으로는 담담해 보여도 속으로는 끝까지 책임지는 성향이 강합니다.",
  "개성과 변화": "정해진 방식보다 자신만의 방식으로 판을 바꿀 때 빛이 납니다.",
  "감수성과 직관": "말로 설명되기 전의 분위기와 사람의 마음을 먼저 감지합니다.",
  "개척과 속도": "결정이 빠르고 시작이 강하지만, 마무리 루틴을 붙이면 운이 오래갑니다.",
  "꾸준함과 소유": "한 번 마음을 정하면 오래 지키는 힘이 있고, 안정적인 축적에 강합니다.",
  "소통과 순발력": "정보를 잡아내고 사람에게 전달하는 속도가 빠릅니다.",
  "보호와 가족": "가까운 사람을 지키려는 마음이 크고, 정서적 안정이 모든 운의 바탕입니다.",
  "자존감과 무대": "인정받을수록 더 크게 성장하며, 자신의 이름을 걸 때 에너지가 살아납니다.",
  "분석과 정돈": "작은 차이를 읽고 정리하는 능력이 좋아 실무와 관리에서 강합니다.",
  "균형과 관계": "관계의 무게를 맞추는 감각이 있고, 협업에서 좋은 운이 열립니다.",
  "집중과 재생": "한 번 꽂힌 일은 끝까지 파고들며, 위기를 지나 더 강해지는 힘이 있습니다.",
  "탐험과 확장": "좁은 울타리보다 넓은 세계, 배움, 여행, 새로운 분야에서 운이 커집니다."
};
const ageFocus = ["새로운 공부나 기술", "일하는 방식", "주변 사람과의 거리", "돈을 관리하는 습관", "사는 곳이나 생활 리듬", "자기 표현 방식"];
const actionAdvice = {
  "목": "처음부터 크게 벌리기보다 작게 시작해서 꾸준히 키우는 편이 좋습니다.",
  "화": "감정이 올라올수록 바로 반응하지 말고 하루 정도 시간을 둔 뒤 결정하는 편이 좋습니다.",
  "토": "익숙한 것을 붙잡기보다 필요한 것과 오래된 것을 구분해 정리하는 편이 좋습니다.",
  "금": "기준을 분명히 세우되, 사람에게는 한 번 더 설명할 여지를 남기는 편이 좋습니다.",
  "수": "걱정만 오래 품지 말고 확인할 것은 확인하고 움직일 것은 움직이는 편이 좋습니다."
};

function textScore(text) {
  return [...text].reduce((sum, char, index) => sum + char.charCodeAt(0) * (index + 3), 0);
}

function reduceNumber(num) {
  let value = Math.abs(num);
  while (value > 9) {
    value = String(value).split("").reduce((sum, digit) => sum + Number(digit), 0);
  }
  return value || 9;
}

function getZodiac(month, day) {
  const dates = [20, 19, 21, 20, 21, 22, 23, 23, 23, 23, 22, 22];
  const index = day < dates[month - 1] ? (month + 10) % 12 : (month + 11) % 12;
  return zodiac[index];
}

function getBranchName(year) {
  return `${heavenlyStems[(year - 4) % 10]}${earthlyBranches[(year - 4) % 12]}`;
}

function getTimeBranch(hour) {
  const index = Math.floor(((hour + 1) % 24) / 2);
  return earthlyBranches[index];
}

function pick(list, seed, offset = 0) {
  return list[Math.abs(seed + offset) % list.length];
}

function paragraphList(items) {
  return items.filter(Boolean);
}

function makeReading(data) {
  const birth = new Date(`${data.birthDate}T${data.birthTime}`);
  const year = birth.getFullYear();
  const month = birth.getMonth() + 1;
  const day = birth.getDate();
  const hour = birth.getHours();
  const seed = textScore(`${data.name}${data.hanjaName}${data.birthDate}${data.birthTime}`);
  const lifePath = reduceNumber(year + month + day);
  const nameNumber = reduceNumber(textScore(data.name));
  const hanjaNumber = reduceNumber(textScore(data.hanjaName));
  const element = elements[(year + month + day + hour + seed) % elements.length];
  const supportElement = elements[(nameNumber + hanjaNumber + hour) % elements.length];
  const [star, starTone] = getZodiac(month, day);
  const sajuYear = getBranchName(year);
  const timeBranch = getTimeBranch(hour);
  const fortuneScore = 64 + (seed % 31);
  const luckyFlow = pick(["새 판을 짜는 운", "숨은 귀인이 드러나는 운", "쌓아둔 실력이 인정받는 운", "관계를 정리하고 넓히는 운", "돈의 흐름을 재배치하는 운"], seed);
  const caution = pick(["말을 아끼고 문서로 확인하기", "과로와 수면 부족 피하기", "감정적인 지출 줄이기", "가까운 사람에게 서운함을 쌓아두지 않기", "서두른 약속과 즉흥 결정 조심하기"], seed, 2);
  const lifeTheme = lifePathThemes[lifePath];
  const [elementImage, elementKeyword, elementGift, elementDoor] = elementNatures[element];
  const [supportImage, supportKeyword] = elementNatures[supportElement];
  const nameFlow = nameNumber > hanjaNumber ? "밖으로 드러나는 이름의 힘이 더 빠르게 움직입니다" : "속에 담긴 한자 이름의 그릇이 더 깊게 작용합니다";
  const moneyStyle = lifePath % 2 === 0 ? "사람을 통해 돈이 움직이는 편" : "자기 기술과 독립적인 판단을 통해 돈이 움직이는 편";
  const sajuSummary = `${elementKeyword}과 ${elementGift}이 강한 흐름`;
  const nameSummary = nameNumber > hanjaNumber ? "표현과 대외 이미지가 강한 이름" : "속뜻과 지속력이 깊은 이름";
  const turningAge = 28 + ((seed + lifePath) % 12);
  const secondTurningAge = 41 + ((seed + hanjaNumber) % 11);
  const oldLuck = 56 + ((seed + nameNumber) % 10);
  const firstFocus = pick(ageFocus, seed, 1);
  const secondFocus = pick(ageFocus, seed, 5);

  return {
    name: data.name,
    summary: `여러 방식으로 본 결과를 하나로 묶어, 지금 어떤 흐름에 있고 어떻게 움직이면 좋은지 중심으로 풀어드립니다.`,
    score: fortuneScore,
    signals: [
      `토정비결: ${luckyFlow}`,
      `사주팔자: ${sajuSummary}`,
      `이름풀이: ${nameSummary}`,
      `별자리: ${star}`,
      `수비학: ${lifeTheme[0]}`,
      `오행: ${elementImage}`
    ],
    overview: paragraphList([
      `토정비결로 보면 지금은 ${luckyFlow}입니다. 새로 무언가를 벌이기보다, 이미 주변에 있는 사람·기회·정보를 다시 정리할 때 운이 살아납니다.`,
      `이름풀이로 보면 ${nameFlow}. 겉으로 보이는 이미지와 마음속 기준을 맞출수록 말, 관계, 일의 속도가 편안해집니다.`,
      `사주 흐름은 ${elementImage}처럼 움직입니다. ${elementKeyword}의 기운이 강하므로 ${actionAdvice[element]}`,
      `별자리는 ${star}로, ${toneDetails[starTone]} 이 성향은 관계와 선택의 순간에 크게 드러납니다.`,
      `수비학으로 보면 '${lifeTheme[0]}'의 성향입니다. 같은 문제가 반복될 때는 ${lifeTheme[2]}을 기억하면 훨씬 가볍게 풀립니다.`
    ]),
    total: paragraphList([
      `${data.name}님의 총운은 당장 모든 것을 바꾸는 운보다, 흩어져 있던 것들을 하나씩 제자리로 돌려놓는 운에 가깝습니다. 그동안 생각만 하고 미뤄둔 일, 애매하게 이어오던 관계, 정리되지 않은 계획이 있다면 지금은 그것을 분명하게 이름 붙이고 정돈할 때입니다.`,
      `좋은 기회는 갑자기 낯선 곳에서만 오지 않습니다. 이미 알고 있던 사람의 제안, 예전에 배워둔 기술, 한동안 멈춰 있던 계획이 다시 살아나는 식으로 들어올 가능성이 큽니다. 그래서 새로운 것을 찾기 전에 먼저 주변을 살펴보는 것이 좋습니다.`,
      `이 시기에는 마음이 먼저 움직이고 현실이 뒤따라오는 흐름이 강합니다. 하고 싶은 마음은 있는데 시작이 늦어지거나, 반대로 순간적으로 마음이 앞서 서두르는 일이 생길 수 있습니다. 중요한 결정은 바로 결론내기보다 하루 정도 시간을 두고, 그래도 마음이 남아 있는 일부터 실행하는 편이 좋습니다.`,
      `총운의 핵심은 '정리한 뒤 움직이기'입니다. 무리하게 큰 결심을 하기보다 작은 약속을 지키고, 일정을 정하고, 말로 꺼낸 것을 실제 행동으로 옮기는 것이 운을 여는 방식입니다. 그렇게 하면 자신감도 함께 올라오고, 사람들에게 보이는 인상도 훨씬 안정됩니다.`
    ]),
    money: paragraphList([
      `금전운은 큰돈이 한 번에 들어오는 흐름보다는, 들어오고 나가는 돈의 구조를 다시 잡을 때 좋아지는 흐름입니다. 지금은 수입을 늘리는 것만큼 지출이 새는 곳을 찾는 것이 중요합니다. 정기 결제, 충동 구매, 애매한 약속 비용처럼 작게 빠져나가는 돈을 먼저 정리하면 금전운이 훨씬 안정됩니다.`,
      `${data.name}님은 ${moneyStyle}이라서 돈이 움직일 때 사람과 상황의 영향을 많이 받습니다. ${lifePath % 2 === 0 ? "혼자 모든 것을 해결하려 하기보다 믿을 수 있는 사람과 역할을 나누면 기회가 커집니다." : "다른 사람의 기준에 맞추기보다 본인이 가진 기술과 장점을 분명히 보여줄 때 돈길이 열립니다."}`,
      `지금 돈과 관련해 가장 좋은 행동은 기록입니다. 머릿속으로만 계산하면 실제 흐름을 놓치기 쉽습니다. 이번 달에 반드시 지켜야 할 돈, 써도 되는 돈, 미래를 위해 묶어둘 돈을 나누어두면 불안이 줄고 판단이 선명해집니다.`,
      `좋은 제안이 들어와도 바로 움직이기보다 조건을 확인하는 편이 좋습니다. 금액, 기간, 역할, 책임 범위를 분명히 해두면 돈 때문에 사람과 마음이 상하는 일을 줄일 수 있습니다. 재물운을 키우는 핵심은 많이 버는 것만이 아니라, 들어온 돈이 오래 머물 수 있는 생활 구조를 만드는 것입니다.`
    ]),
    health: paragraphList([
      `건강운은 몸보다 마음의 긴장이 먼저 쌓이고, 그 긴장이 컨디션으로 드러나는 흐름입니다. 이유 없이 피곤하거나 집중이 흐려지는 때에는 단순히 의지가 약한 것이 아니라, 쉬어야 할 신호를 오래 미뤄둔 상태일 수 있습니다.`,
      `${element === "목" ? "오래 앉아 있으면 몸이 무겁고 답답해지기 쉬우니 짧은 산책과 스트레칭이 잘 맞습니다." : element === "화" ? "생각과 감정이 위로 몰리기 쉬우니 수면, 호흡, 카페인 조절이 중요합니다." : element === "토" ? "컨디션은 식사와 생활 리듬의 영향을 크게 받습니다. 끼니와 휴식 시간을 일정하게 두는 것이 좋습니다." : element === "금" ? "긴장이 목, 어깨, 호흡 쪽으로 쌓이기 쉬우니 자주 풀어주는 습관이 필요합니다." : "생각이 깊어질수록 몸이 차거나 무거워질 수 있어 따뜻한 음식과 규칙적인 움직임이 좋습니다."}`,
      `건강운을 좋게 만드는 방법은 한 번에 크게 바꾸는 것이 아닙니다. 잠자는 시간, 물 마시는 습관, 가벼운 운동, 식사 시간을 조금씩 고정하는 편이 훨씬 효과적입니다. 몸의 리듬이 안정되면 판단도 안정되고, 판단이 안정되면 일과 돈 문제에서도 실수가 줄어듭니다.`,
      `걱정이 많아질 때는 생각으로만 해결하려 하지 말고 몸을 먼저 움직이는 것이 좋습니다. 주변 정리, 짧은 산책, 따뜻한 샤워처럼 감각을 바꾸는 행동이 잘 맞습니다. 작은 회복을 자주 해두면 큰 피로로 무너지는 일을 막을 수 있습니다.`
    ]),
    ages: [
      `10대~20대: ${pick(["배움과 실험", "친구와 네트워크", "자기표현", "전공과 기술"], seed)}에서 방향이 잡힙니다. 이 시기에는 남들이 정한 정답을 빨리 따라가기보다, 여러 경험을 통해 자신이 오래 버틸 수 있는 환경을 찾는 것이 좋습니다.`,
      `${turningAge}세 전후: ${firstFocus}와 관련해 방향을 다시 정해야 하는 일이 생길 수 있습니다. 익숙한 방식이 예전만큼 잘 통하지 않는다면 억지로 버티기보다, 지금의 생활에 맞게 기준을 새로 세우는 것이 좋습니다.`,
      `30대~40대: ${pick(["직업 기반", "재산의 틀", "가족과 독립", "브랜드와 평판"], seed, 4)}을 세우는 시기입니다. 젊은 시절에 흩어져 있던 재능이 현실적인 역할로 묶이기 시작하므로, 이때는 하고 싶은 일과 책임져야 할 일을 함께 관리하는 힘이 중요합니다.`,
      `${secondTurningAge}세 전후: ${secondFocus} 때문에 선택의 무게가 커질 수 있습니다. 이 시기에는 감정적으로 결론내기보다, 무엇을 계속 가져갈지와 무엇을 내려놓을지를 구분하는 것이 좋습니다.`,
      `${oldLuck}세 이후: ${pick(["가르침", "자산 재정비", "지역과 공동체", "취미가 일이 되는 흐름"], seed, 8)}이 복으로 돌아옵니다. 그동안 쌓은 경험을 혼자만 갖고 있기보다 나누고 정리할수록 마음이 편안해지고 운도 부드러워집니다.`
    ],
    cautions: [
      `${caution}. 이 조심점은 단순한 경고라기보다, ${data.name}님의 좋은 운이 새지 않게 잡아주는 문고리입니다.`,
      `${element} 기운이 과해질 때는 장점이 단점처럼 보일 수 있습니다. ${element === "목" ? "성장 욕심이 조급함으로 바뀌지 않게 해야 합니다." : element === "화" ? "표현력이 감정 폭발로 보이지 않게 속도를 낮춰야 합니다." : element === "토" ? "안정 욕구가 고집이나 미련으로 굳지 않게 해야 합니다." : element === "금" ? "판단력이 차가운 단정으로 흐르지 않게 여지를 남겨야 합니다." : "직관이 걱정과 의심으로 변하지 않게 현실 확인을 곁들여야 합니다."}`,
      `좋은 제안일수록 날짜, 금액, 역할을 다시 확인해야 합니다. ${star} 특유의 ${starTone}과 ${lifeTheme[0]}의 성향이 만나면 사람을 믿고 움직이는 장면이 생기는데, 믿음은 좋지만 기록이 없으면 나중에 마음고생으로 돌아올 수 있습니다.`,
      `가장 조심해야 할 것은 자기 운을 남의 속도에 맞춰 판단하는 일입니다. ${data.name}님의 운은 빠르게 남을 따라잡는 운보다, 자기 리듬을 이해한 뒤 오래 가는 형태로 강해집니다. 그러니 느린 시기도 실패로 보지 말고, 다음 운을 받기 위해 그릇을 넓히는 시간으로 보는 것이 좋습니다.`
    ]
  };
}

function renderReading(reading) {
  result.classList.remove("empty");
  result.innerHTML = `
    <header class="reading-header">
      <div>
        <h2>${reading.name}님의 운명 해석</h2>
        <p>${reading.summary}</p>
      </div>
      <div class="score" aria-label="운세 점수">${reading.score}</div>
    </header>
    <ul class="signals">
      ${reading.signals.map((signal) => `<li>${signal}</li>`).join("")}
    </ul>
    <div class="reading-grid">
      <article class="fortune-card wide integrated">
        <h3>통합 운명 해석</h3>
        ${reading.overview.map((item) => `<p>${item}</p>`).join("")}
      </article>
      <article class="fortune-card wide">
        <h3>1. 총운</h3>
        ${reading.total.map((item) => `<p>${item}</p>`).join("")}
      </article>
      <article class="fortune-card">
        <h3>2. 금전운</h3>
        ${reading.money.map((item) => `<p>${item}</p>`).join("")}
      </article>
      <article class="fortune-card">
        <h3>3. 건강운</h3>
        ${reading.health.map((item) => `<p>${item}</p>`).join("")}
      </article>
      <article class="fortune-card">
        <h3>4. 나이대별운</h3>
        <ul>${reading.ages.map((item) => `<li>${item}</li>`).join("")}</ul>
      </article>
      <article class="fortune-card">
        <h3>5. 조심해야할것</h3>
        <ul>${reading.cautions.map((item) => `<li>${item}</li>`).join("")}</ul>
      </article>
    </div>
  `;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  const reading = makeReading(Object.fromEntries(formData.entries()));
  renderReading(reading);
});
