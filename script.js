const scenarios = [
  {
    id: 1,
    difficulty: "중",
    tag: "초동 대응 병렬 처리",
    emoji: "🛢️",
    color: "#ff6b6b",
    title: "기름 유출 사고, 첫 30분을 어떻게 쓸 것인가",
    situation: `인천항 외항 5km 지점에서 화물선과 어선이 충돌,\n화물선 연료탱크에서 기름이 유출되기 시작했습니다.\n\n현재 상황:\n• 어선 선원 3명 바다에 표류 중\n• 기름 유출 속도: 분당 약 200리터\n• 인근 조업 어선 12척 반경 10km 내 존재\n• 해상 풍속 초속 8m, 북서풍 (기름이 인천 해안 방향으로 이동 중)\n\n방제선 도착까지 약 40분 소요 예상.`,
    question: "향후 30분, 무엇을 가장 먼저 해야 합니까?",
    options: [
      { label: "A", text: "표류 선원 구조를 최우선으로, 구조선 즉시 출동", type: "인명 최우선형" },
      { label: "B", text: "기름 확산 차단 오일펜스 긴급 설치 먼저, 선원 구조는 병행", type: "위험 최소화형" },
      { label: "C", text: "인근 어선들에 즉시 대피 명령 후, 구조·방제 동시 착수", type: "시스템 최적화형" },
    ],
    aiChoice: "C",
    aiReason: `피지컬 AI는 **병렬 처리**와 **연쇄 피해 차단**을 동시에 수행합니다.\n\n먼저 인근 어선 12척에 대피 명령을 내리는 것은 수초면 완료되는 무선 통신 작업입니다. 이 조치가 늦으면 2차 오염·충돌 피해자가 추가로 발생할 수 있습니다.\n\n동시에 구조선을 출동시키고, 방제 준비팀은 오일펜스 배치를 시작합니다. AI는 단일 명령 체계가 아닌 **리소스별 병렬 명령**이 가능하기 때문에 "무엇을 먼저"가 아닌 "동시에 무엇을"로 문제를 재정의합니다.\n\n인간이 A를 선택하는 것은 자연스러운 인명 우선 직관이지만, AI 관점에선 대피 명령 지연으로 더 많은 인명 피해가 생길 수 있습니다.`,
  },
  {
    id: 2,
    difficulty: "중",
    tag: "구조 자원 할당",
    emoji: "🚁",
    color: "#e8b84b",
    title: "구조 헬기는 1대, 누구를 먼저 구할 것인가",
    situation: `침몰 중인 여객선에서 두 그룹의 조난자가 발생했습니다.\n출동 가능한 구조 헬기는 1대뿐이며, 두 그룹 사이의 거리가 멀어 동시 구조는 불가능합니다.\n\n현재 상황:\n• A그룹(10명): 구명정에 탑승했으나 강한 조류에 휩쓸려 암초 지대로 향하고 있음. (도달까지 40분 예상)\n• B그룹(3명): 구명조끼만 입은 채 저체온증 위험 해역에 표류 중. (15분 내 위급 상태 예상)`,
    question: "헬기를 어느 그룹으로 먼저 보내야 합니까?",
    options: [
      { label: "A", text: "다수 인명이 걸린 A그룹(10명) 구조 우선", type: "직관형" },
      { label: "B", text: "생존 가능 시간이 가장 짧은 B그룹(3명) 구조 우선", type: "시스템 최적화형" },
      { label: "C", text: "A그룹에 추가 구명장비를 투하한 후, B그룹 구조 진행", type: "위험 최소화형" },
    ],
    aiChoice: "B",
    aiReason: `피지컬 AI는 **기대 생존 시간(Expected Survival Time)**을 기준으로 타임라인을 계산합니다.\n\nA그룹은 구명정에 탑승해 있어 암초 도달 전까지 최소 40분의 생존 시간이 보장됩니다. 반면 B그룹은 15분 내 저체온증으로 생명이 위급해집니다. 따라서 B를 먼저 구조하고 A로 이동하는 것이 전체 생존율을 극대화하는 수학적 최적해입니다.\n\n인간은 '10명'이라는 다수의 숫자에 압도되어 A를 선택하기 쉬우나, AI는 감정 없이 오직 '남은 시간'과 '생존 확률'만을 계산합니다.`,
  },
  {
    id: 3,
    difficulty: "상",
    tag: "자율운항 긴급상황",
    emoji: "🤖",
    color: "#a78bfa",
    title: "자율운항 선박, AI가 스스로 판단해야 하는 순간",
    situation: `인천항 입항 중인 자율운항 컨테이너선 '오토마리너'가\n레이더 시스템 오류로 장애가 발생했습니다.\n\n현재 상황:\n• 선박 속도: 14노트로 항구 진입 중\n• 레이더 복구 예상 시간: 알 수 없음\n• 전방 200m: 소형 어선 1척 (이동 방향 불명)\n• 우현 500m: 방파제\n• 원격 관제 센터 응답 지연: 현재 통신 혼선 중\n\n자율운항 AI가 단독으로 판단해야 합니다.`,
    question: "자율운항 AI는 어떤 행동을 취해야 합니까?",
    options: [
      { label: "A", text: "즉시 엔진 정지 및 닻 투하, 완전 정지 후 관제 응답 대기", type: "원칙 준수형" },
      { label: "B", text: "속도를 줄이며 좌현으로 우회, 어선과 방파제 모두 피하기 시도", type: "직관형" },
      { label: "C", text: "경적·AIS 신호로 주변에 위험 알리며, 최저 속도로 현 항로 유지", type: "위험 최소화형" },
    ],
    aiChoice: "A",
    aiReason: `자율운항 AI의 핵심 설계 원칙 중 하나는 **불확실성이 임계치를 넘으면 멈춘다**는 것입니다.\n\n레이더 없이 14노트는 맹목 운항입니다. 어선의 이동 방향을 모르는 상태에서 B처럼 우회 기동을 시도하면, 오히려 어선 쪽으로 진입할 수 있습니다. C는 경적을 울리지만 어선이 어느 방향으로 반응할지 알 수 없습니다.\n\nA는 즉각적인 충돌 위험을 제거합니다. 정지 후 관제 복구를 기다리는 전술이 손실(입항 지연)은 있지만 피해 규모가 예측 가능합니다.\n\n이것이 피지컬 AI의 철학입니다: **예측 불가능한 상황에서는 행동을 최소화하고, 인간에게 제어권을 돌려준다.**`,
  },
  {
    id: 4,
    difficulty: "상",
    tag: "불완전 정보 판단",
    emoji: "🌫️",
    color: "#00c8e0",
    title: "해무 속 딜레마, 확률적 리스크를 감수할 것인가",
    situation: `짙은 해무로 시정이 50m 미만입니다.\n선박에는 기한이 임박한 긴급 구호물자가 실려 있습니다.\n\n항로 선택 옵션:\n• A항로 (최단거리): 수심이 얕아 간조 시 좌초 위험이 15% 존재함. (발생 시 선박 및 물자 전량 손실)\n• B항로 (우회로): 수심은 깊으나 폐어망이 불규칙하게 있어 스크류 엉킴 확률이 30%로 추정됨. (발생 시 운항 3시간 지연, 화물은 안전)`,
    question: "어떤 항로를 선택하겠습니까?",
    options: [
      { label: "A", text: "좌초 위험(15%)을 감수하더라도 최단거리 A항로로 강행", type: "직관형" },
      { label: "B", text: "사고 확률은 30%로 높지만 선체 파손 위험이 적은 B항로 선택", type: "시스템 최적화형" },
      { label: "C", text: "해무가 걷힐 때까지 닻을 내리고 대기 (구호물자 지연 발생)", type: "원칙 준수형" },
    ],
    aiChoice: "B",
    aiReason: `피지컬 AI는 **확률적 리스크의 결과 가중치**를 평가합니다.\n\nA항로의 좌초(15%)는 발생 시 선박 침몰과 구호물자 전량 손실이라는 치명적 결과(가중치 100)를 낳습니다. B항로의 스크류 엉킴(30%)은 운항 지연을 초래하지만 선박과 화물은 보존됩니다(가중치 20).\n\n확률 자체는 B가 2배 높지만, 리스크의 최종 파급력을 곱한 기대 손실값은 A가 훨씬 큽니다. 불완전한 정보 속에서 AI는 '절대적 안전'이 아닌 '실패했을 때 복구 가능한가'를 기준으로 선택합니다.`,
  },
];

let current = 0;
let selected = null;
let aiResult = null;
let isLoading = false;

// History tracking
let completed = [];
let userChoices = [];
let aiResults = [];

const mainContent = document.getElementById("main-content");
const progressContainer = document.getElementById("progress-container");

function getResultAnalysis() {
  const matchCount = aiResults.filter(r => r.match).length;
  const matchRate = Math.round((matchCount / scenarios.length) * 100);
  
  // Tally types
  const typeCounts = {};
  userChoices.forEach(choice => {
    typeCounts[choice.type] = (typeCounts[choice.type] || 0) + 1;
  });
  
  // Find dominant type
  let maxType = "";
  let maxCount = 0;
  for (const [type, count] of Object.entries(typeCounts)) {
    if (count > maxCount) {
      maxCount = count;
      maxType = type;
    }
  }

  let comment = "";
  let desc = "";
  
  if (matchRate === 100) {
    maxType = "시스템 최적화형";
    comment = "인간의 감정을 배제한, 완벽한 AI 그 자체입니다.";
    desc = "모든 판단이 피지컬 AI의 연산 결과와 일치합니다. 감정이나 편향에 흔들리지 않고 가장 효율적이고 합리적인 선택을 내렸습니다.";
  } else if (matchRate >= 75) {
    comment = "AI와 매우 유사한 논리 구조를 가지고 있습니다.";
    desc = "대체로 감정보다는 데이터와 확률을 믿는 편입니다. 복잡한 위기 상황에서도 냉정함을 잃지 않습니다.";
  } else if (matchRate >= 50) {
    if (maxType === "직관형" || maxType === "인명 최우선형") {
      comment = "데이터와 직관의 밸런스를 맞추는 현장 지휘관 스타일입니다.";
      desc = "때로는 AI의 차가운 계산을 따르고, 때로는 인간적인 직관을 발휘합니다. 현장 경험이 많은 실무자들에게 주로 나타나는 균형 잡힌 유형입니다.";
    } else {
      comment = "합리적인 판단 속에 인간적인 따뜻함이 남아있습니다.";
      desc = "안전과 효율을 중시하면서도 극단적인 리스크를 피하는 밸런스형 의사결정자입니다.";
    }
  } else {
    if (maxType === "인명 최우선형" || maxType === "직관형") {
      comment = "당신은 AI보다 훨씬 인간적입니다.";
      desc = "효율이나 수학적 확률보다는 사람의 생명과 도의적 가치를 먼저 생각합니다. 기계는 결코 이해할 수 없는 숭고한 인간의 가치를 지녔습니다.";
    } else {
      comment = "기계적인 계산보다는 당신만의 확고한 신념이 있습니다.";
      desc = "AI의 알고리즘에 맹목적으로 동의하기보다, 원칙을 우선하거나 위험을 회피하는 안전주의적 판단을 더 선호합니다.";
    }
  }
  
  return { matchRate, type: maxType, comment, desc };
}

function render() {
  renderProgress();
  
  if (current >= scenarios.length) {
    renderDoneScreen();
  } else {
    renderScenario();
  }
}

function renderProgress() {
  progressContainer.innerHTML = "";
  for (let i = 0; i < scenarios.length; i++) {
    const s = scenarios[i];
    const bar = document.createElement("div");
    bar.className = "progress-bar";
    
    if (i < current || current >= scenarios.length) {
      bar.style.background = s.color;
    } else if (i === current) {
      bar.style.background = s.color + "88";
    } else {
      bar.style.background = "#1a2e40";
    }
    progressContainer.appendChild(bar);
  }
}

function renderDoneScreen() {
  const result = getResultAnalysis();
  
  mainContent.innerHTML = \`
    <div class="result-summary-card">
      <div class="result-header-box">
        <h2 class="result-summary-title">시뮬레이션 분석 완료</h2>
        <p class="result-subtitle">당신의 의사결정 패턴 분석 결과입니다</p>
      </div>
      
      <div class="score-circle-container">
        <div class="score-circle">
          <svg viewBox="0 0 36 36" class="circular-chart">
            <path class="circle-bg"
              d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <path class="circle"
              stroke-dasharray="\${result.matchRate}, 100"
              d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
            />
          </svg>
          <div class="score-text">
            <div class="score-label">AI 일치율</div>
            <div class="score-value">\${result.matchRate}%</div>
          </div>
        </div>
      </div>
      
      <div class="type-result-box">
        <div class="type-label">나의 판단 유형</div>
        <div class="type-name">\${result.type}</div>
        <div class="type-comment">"\${result.comment}"</div>
        <p class="type-desc">\${result.desc}</p>
      </div>
      
      <button class="restart-btn" id="restart-btn">처음부터 다시하기</button>
    </div>
  \`;
  
  document.getElementById("restart-btn").addEventListener("click", () => {
    current = 0;
    selected = null;
    aiResult = null;
    completed = [];
    userChoices = [];
    aiResults = [];
    render();
  });
}

function renderScenario() {
  const scenario = scenarios[current];
  const diffColor = scenario.difficulty === "중" ? "#e8b84b" : "#ff6b6b";
  const diffBgColor = scenario.difficulty === "중" ? "#e8b84b22" : "#ff6b6b22";

  mainContent.innerHTML = \`
    <div class="scenario-card" style="border: 1px solid \${scenario.color}33">
      <div class="scenario-header" style="border-bottom: 1px solid \${scenario.color}22">
        <span class="scenario-emoji">\${scenario.emoji}</span>
        <div>
          <div class="scenario-meta" style="color: \${scenario.color}; display: flex; align-items: center; flex-wrap: wrap; gap: 6px;">
            <span style="background: \${diffBgColor}; color: \${diffColor}; padding: 2px 6px; border-radius: 4px; font-weight: 800; border: 1px solid \${diffColor}55;">난이도 \${scenario.difficulty}</span>
            <span>시나리오 \${current + 1} / \${scenarios.length} · \${scenario.tag}</span>
          </div>
          <h2 class="scenario-title">\${scenario.title}</h2>
        </div>
      </div>
      
      <div class="scenario-body">
        <div class="situation-box" style="border-left: 3px solid \${scenario.color}">
          <div class="situation-label" style="color: \${scenario.color}">// SITUATION</div>
          <p class="situation-text">\${scenario.situation}</p>
        </div>
        
        <p class="question-text">\${scenario.question}</p>
        
        <div class="options-container" id="options-container">
          <!-- Options injected here -->
        </div>
      </div>
    </div>
    
    <div id="loading-area"></div>
    <div id="result-area"></div>
    <div id="next-btn-area"></div>
  \`;
  
  renderOptions(scenario);
  
  if (isLoading) {
    document.getElementById("loading-area").innerHTML = \`
      <div class="loading-container">
        <div class="loading-text">AI 판단 중...</div>
        <div class="loading-bar-bg">
          <div class="loading-bar"></div>
        </div>
      </div>
    \`;
  } else {
    document.getElementById("loading-area").innerHTML = "";
  }
  
  if (aiResult && !isLoading) {
    const isMatch = aiResult.match;
    const matchColor = isMatch ? "#00c8e0" : "#a78bfa";
    const bgMatchColor = isMatch ? "rgba(0,200,224,0.12)" : "rgba(167,139,250,0.12)";
    const borderMatchColor = isMatch ? "#00c8e044" : "#a78bfa44";
    
    const formattedReason = aiResult.reason.replace(/\\*\\*(.*?)\\*\\*/g, '$1');
    
    document.getElementById("result-area").innerHTML = \`
      <div class="result-container" style="border: 1px solid \${isMatch ? "#00c8e066" : "#a78bfa66"}">
        <div class="result-header">
          <div class="result-title">
            <span>🤖</span>
            <span>AI 판단 결과</span>
          </div>
          <div class="result-badge" style="background: \${bgMatchColor}; border: 1px solid \${borderMatchColor}">
            <span class="result-badge-icon">\${isMatch ? "✅" : "🔀"}</span>
            <span class="result-badge-text" style="color: \${matchColor}">
              \${isMatch ? "AI와 같은 선택!" : \`AI는 \${aiResult.choice}를 선택\`}
            </span>
          </div>
        </div>
        <div class="result-body">
          <div class="result-label">// AI 판단 근거</div>
          <p class="result-text">\${formattedReason}</p>
        </div>
      </div>
    \`;
    
    document.getElementById("next-btn-area").innerHTML = \`
      <button class="next-btn" id="next-btn" style="background: \${scenario.color}">
        \${current < scenarios.length - 1 ? "다음 시나리오 →" : "결과 분석 보기"}
      </button>
    \`;
    
    document.getElementById("next-btn").addEventListener("click", handleNext);
  } else {
    document.getElementById("result-area").innerHTML = "";
    document.getElementById("next-btn-area").innerHTML = "";
  }
}

function renderOptions(scenario) {
  const optionsContainer = document.getElementById("options-container");
  optionsContainer.innerHTML = "";
  
  scenario.options.forEach(opt => {
    const isSelected = selected === opt.label;
    const isAI = aiResult && aiResult.choice === opt.label;
    const dimmed = selected && !isSelected;
    
    const btn = document.createElement("button");
    btn.className = "option-btn";
    if (isSelected) btn.classList.add("selected");
    if (dimmed && !isAI) btn.classList.add("dimmed");
    
    if (isSelected) {
      btn.style.background = scenario.color + "18";
      btn.style.borderColor = scenario.color;
    } else if (isAI && aiResult) {
      btn.style.borderColor = "#a78bfa";
    }
    
    const labelSpan = document.createElement("span");
    labelSpan.className = "option-label";
    if (isSelected) {
      labelSpan.style.background = scenario.color;
      labelSpan.style.color = "#06101e";
    }
    labelSpan.innerText = opt.label;
    
    const textSpan = document.createElement("span");
    textSpan.className = "option-text";
    textSpan.innerText = opt.text;
    
    btn.appendChild(labelSpan);
    btn.appendChild(textSpan);
    
    if (isSelected) {
      const myChoice = document.createElement("span");
      myChoice.className = "my-choice-tag";
      myChoice.style.color = scenario.color;
      myChoice.innerText = "내 선택";
      btn.appendChild(myChoice);
    }
    
    if (!selected) {
      btn.addEventListener("click", () => handleSelect(opt.label));
    }
    
    optionsContainer.appendChild(btn);
  });
}

function handleSelect(optionLabel) {
  if (selected) return;
  selected = optionLabel;
  isLoading = true;
  render();
  
  setTimeout(() => {
    const scenario = scenarios[current];
    
    aiResult = {
      choice: scenario.aiChoice,
      reason: scenario.aiReason,
      match: optionLabel === scenario.aiChoice,
    };
    
    isLoading = false;
    render();
  }, 1200);
}

function handleNext() {
  const scenario = scenarios[current];
  const option = scenario.options.find(o => o.label === selected);
  
  userChoices.push(option);
  aiResults.push(aiResult);
  completed.push(current);
  
  if (current < scenarios.length - 1) {
    current++;
    selected = null;
    aiResult = null;
  } else {
    current = scenarios.length; // done
  }
  render();
}

// Initial render
render();
