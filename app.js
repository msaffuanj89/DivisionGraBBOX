const dividendInput = document.querySelector("#dividendInput");
const divisorInput = document.querySelector("#divisorInput");
const startButton = document.querySelector("#startButton");
const resetButton = document.querySelector("#resetButton");
const newQuestionButton = document.querySelector("#newQuestionButton");
const magnifierButton = document.querySelector("#magnifierButton");
const languageToggleButton = document.querySelector("#languageToggleButton");
const questionText = document.querySelector("#questionText");
const phaseText = document.querySelector("#phaseText");
const errorText = document.querySelector("#errorText");
const tensPool = document.querySelector("#tensPool");
const onesPool = document.querySelector("#onesPool");
const regroupButton = document.querySelector("#regroupButton");
const hintText = document.querySelector("#hintText");
const distributedText = document.querySelector("#distributedText");
const remainderText = document.querySelector("#remainderText");
const answerText = document.querySelector("#answerText");
const tensGroupText = document.querySelector("#tensGroupText");
const onesGroupText = document.querySelector("#onesGroupText");
const currentGroup = document.querySelector("#currentGroup");
const placePanel = document.querySelector(".place-panel");
const loadingScreen = document.querySelector("#loadingScreen");
const appShell = document.querySelector("#appShell");
const authScreen = document.querySelector("#authScreen");
const authShell = document.querySelector(".auth-shell");
const authCard = document.querySelector(".auth-card");
const authTabButtons = Array.from(document.querySelectorAll("[data-auth-tab]"));
const authPanels = Array.from(document.querySelectorAll("[data-auth-panel]"));
const registerForm = document.querySelector("#registerPanel");
const registerName = document.querySelector("#registerName");
const registerInstitution = document.querySelector("#registerInstitution");
const registerEmail = document.querySelector("#registerEmail");
const registerPassword = document.querySelector("#registerPassword");
const registerConfirmPassword = document.querySelector("#registerConfirmPassword");
const registerMessage = document.querySelector("#registerMessage");
const userLoginPanel = document.querySelector("#userLoginPanel");
const userEmail = document.querySelector("#userEmail");
const userPassword = document.querySelector("#userPassword");
const userLoginMessage = document.querySelector("#userLoginMessage");
const adminLoginForm = document.querySelector("#adminLoginForm");
const adminEmail = document.querySelector("#adminEmail");
const adminPassword = document.querySelector("#adminPassword");
const adminLoginMessage = document.querySelector("#adminLoginMessage");
const adminDashboard = document.querySelector("#adminDashboard");
const adminBackButton = document.querySelector("#adminBackButton");
const adminLogoutButton = document.querySelector("#adminLogoutButton");
const adminSearch = document.querySelector("#adminSearch");
const adminUsersList = document.querySelector("#adminUsersList");
const adminTotalUsers = document.querySelector("#adminTotalUsers");
const adminPendingUsers = document.querySelector("#adminPendingUsers");
const adminVerifiedUsers = document.querySelector("#adminVerifiedUsers");
const logoutButton = document.querySelector("#logoutButton");
const sessionUserText = document.querySelector("#sessionUserText");
const staticText = {
  appName: document.querySelector("#appName"),
  questionPanel: document.querySelector("#questionPanel"),
  dividendLabel: document.querySelector("#dividendLabel"),
  divisorLabel: document.querySelector("#divisorLabel"),
  workspacePanel: document.querySelector("#workspacePanel"),
  visualPanel: document.querySelector("#visualPanel"),
  placePanel: document.querySelector("#placePanel"),
  tensHeading: document.querySelector("#tensHeading"),
  onesHeading: document.querySelector("#onesHeading"),
  groupsPanel: document.querySelector("#groupsPanel"),
  tensGroupLabel: document.querySelector("#tensGroupLabel"),
  onesGroupLabel: document.querySelector("#onesGroupLabel"),
  algorithmPanel: document.querySelector("#algorithmPanel"),
  algorithmTitle: document.querySelector("#algorithmTitle"),
  statusPanel: document.querySelector("#statusPanel"),
  distributedLabel: document.querySelector("#distributedLabel"),
  remainderLabel: document.querySelector("#remainderLabel"),
  answerLabel: document.querySelector("#answerLabel"),
};
const REGROUP_SLIDE_MS = 3300;
const REGROUP_BLUE_START_MS = 3300;
const REGROUP_ANCHOR_VISIBLE_MS = 3755;
const ALGO_COLOR_CLASSES = ["algo-red", "algo-blue"];
const MAGNIFIER_SCALE = 1.4;
const APP_NAME = "Division GraBBOX";
const ADMIN_PASSWORD = "admin123";
const USERS_STORAGE_KEY = "division-grabbox-users";
const SESSION_STORAGE_KEY = "division-grabbox-session";
const VERIFY_USER_URL = "https://wa.link/e5d29x";
const REGISTRATION_VERIFY_URL = "https://wa.link/cbruz7";
const FIREBASE_CONFIG = window.DivisionGraBBOXFirebaseConfig || {};
const FIREBASE_READY = Boolean(
  window.firebase
  && FIREBASE_CONFIG.apiKey
  && FIREBASE_CONFIG.projectId
  && FIREBASE_CONFIG.appId
);
let firebaseAuth = null;
let firebaseDb = null;
let firebaseAuthReady = Promise.resolve(null);
let currentFirebaseUser = null;
let regroupDrag = null;
let suppressNextRegroupClick = false;
let magnifierLens = null;
let magnifierContent = null;
const loadingStartedAt = Date.now();

if (FIREBASE_READY) {
  window.firebase.initializeApp(FIREBASE_CONFIG);
  firebaseAuth = window.firebase.auth();
  firebaseDb = window.firebase.firestore();
  firebaseAuthReady = new Promise((resolve) => {
    firebaseAuth.onAuthStateChanged((user) => {
      currentFirebaseUser = user;
      resolve(user);
    });
  });
}

const TEXT = {
  bm: {
    docTitle: "Division GraBBOX",
    appName: "Division GraBBOX",
    questionPanelAria: "Masukkan soalan bahagi",
    dividendLabel: "Nombor dibahagi",
    divisorLabel: "Pembahagi",
    startButton: "Mula",
    resetButton: "Set Semula",
    newQuestionButton: "Soalan Baru",
    magnifierButtonTitle: "Kanta pembesar 40%",
    languageButtonTitle: "Tukar bahasa",
    workspaceAria: "Ruang aktiviti bahagi",
    visualAria: "Perwakilan visual",
    placeAria: "Perwakilan nilai tempat",
    tensHeading: "Puluh",
    onesHeading: "Sa",
    tensPoolAria: "Bulatan puluh",
    onesPoolAria: "Bulatan sa",
    regroupButton: "Tukar Puluh ke Sa",
    groupsAria: "Kumpulan yang siap",
    tensGroupLabel: "Kumpulan puluh",
    onesGroupLabel: "Kumpulan sa",
    currentGroupAria: "Kumpulan semasa",
    algorithmAria: "Pengiraan",
    algorithmTitle: "Pengiraan",
    statusAria: "Status semasa",
    distributedLabel: "Sudah diagih",
    remainderLabel: "Baki",
    answerLabel: "Jawapan",
    bakiLabel: "Baki",
    needInputs: "Masukkan nombor dibahagi dan pembahagi dahulu.",
    wholeNumbersOnly: "Gunakan nombor bulat sahaja.",
    dividendRange: "Nombor dibahagi mesti antara 1 hingga 99.",
    divisorRange: "Pembahagi mesti antara 1 hingga 9.",
    collectDotTitleTen: "Klik untuk kumpul puluh",
    collectDotTitleOne: "Klik untuk kumpul sa",
    regroupedOneTitle: "Sa baru daripada 1 puluh",
    doneDotMessage: "Bulatan ini sudah lengkap dalam kumpulan {{group}}.",
    draggableTenTitle: "Seret ke rumah Sa untuk tukar 1 puluh kepada 10 sa",
    draggableTenHint: "Seret bulatan merah ini ke rumah Sa, atau tekan butang tukar Puluh ke Sa.",
    groupTitle: "Kumpulan {{group}}: {{count}} bulatan lengkap.",
    completeGroupHint: "Kumpulan {{group}} sudah lengkap dengan {{divisor}} bulatan.",
    done: "Selesai",
    currentGroup: "Kumpulan semasa: {{selected}}/{{divisor}}.",
    regroupPhase: "Tukar baki puluh kepada sa.",
    regroupHint: "{{count}} puluh tinggal. Seret ke Sa atau tekan butang tukar.",
    collectOnesPhase: "Klik {{divisor}} bulatan biru untuk bina 1 kumpulan sa.",
    donePhaseExact: "Selesai. Jawapan ialah {{quotient}}.",
    donePhaseRemainder: "Selesai. Jawapan ialah {{quotient}} baki {{remainder}}.",
    doneHintExact: "Semua bulatan dapat dikumpulkan sama rata.",
    doneHintRemainder: "Baki {{remainder}} tidak cukup untuk membina satu lagi kumpulan.",
    answerRemainder: "{{quotient}} baki {{remainder}}",
    wrongPhaseTensFirst: "Bahagi puluh dahulu. Selepas itu baru sa.",
    wrongPhaseRegroup: "Tukar puluh dahulu atau teruskan kumpul bulatan biru.",
    wrongPhaseDone: "Soalan sudah selesai. Tekan Set Semula atau Soalan Baru.",
    dragDropSuccess: "1 puluh sudah ditukar automatik menjadi 10 sa biru.",
    dragDropMiss: "Lepaskan bulatan merah di dalam rumah Sa untuk tukar kepada 10 sa.",
  },
  en: {
    docTitle: "Division GraBBOX",
    appName: "Division GraBBOX",
    questionPanelAria: "Enter division question",
    dividendLabel: "Dividend",
    divisorLabel: "Divisor",
    startButton: "Start",
    resetButton: "Reset",
    newQuestionButton: "New Question",
    magnifierButtonTitle: "40% magnifier",
    languageButtonTitle: "Switch language",
    workspaceAria: "Division activity area",
    visualAria: "Visual representation",
    placeAria: "Place value representation",
    tensHeading: "Tens",
    onesHeading: "Ones",
    tensPoolAria: "Tens circles",
    onesPoolAria: "Ones circles",
    regroupButton: "Regroup Tens to Ones",
    groupsAria: "Completed groups",
    tensGroupLabel: "Tens groups",
    onesGroupLabel: "Ones groups",
    currentGroupAria: "Current group",
    algorithmAria: "Calculation",
    algorithmTitle: "Calculation",
    statusAria: "Current status",
    distributedLabel: "Distributed",
    remainderLabel: "Current remainder",
    answerLabel: "Answer",
    bakiLabel: "Remainder",
    needInputs: "Enter the dividend and divisor first.",
    wholeNumbersOnly: "Use whole numbers only.",
    dividendRange: "Dividend must be from 1 to 99.",
    divisorRange: "Divisor must be from 1 to 9.",
    collectDotTitleTen: "Click to collect tens",
    collectDotTitleOne: "Click to collect ones",
    regroupedOneTitle: "New ones from 1 ten",
    doneDotMessage: "This circle is already complete in group {{group}}.",
    draggableTenTitle: "Drag to Ones to change 1 ten into 10 ones",
    draggableTenHint: "Drag this red circle to Ones, or press the Regroup Tens to Ones button.",
    groupTitle: "Group {{group}}: {{count}} circles complete.",
    completeGroupHint: "Group {{group}} is complete with {{divisor}} circles.",
    done: "Done",
    currentGroup: "Current group: {{selected}}/{{divisor}}.",
    regroupPhase: "Regroup remaining tens to ones.",
    regroupHint: "{{count}} tens left. Drag to Ones or press the regroup button.",
    collectOnesPhase: "Click {{divisor}} blue circles to build 1 ones group.",
    donePhaseExact: "Done. The answer is {{quotient}}.",
    donePhaseRemainder: "Done. The answer is {{quotient}} R {{remainder}}.",
    doneHintExact: "All circles can be grouped equally.",
    doneHintRemainder: "Remainder {{remainder}} is not enough to build one more group.",
    answerRemainder: "{{quotient}} R {{remainder}}",
    wrongPhaseTensFirst: "Divide tens first. Then divide ones.",
    wrongPhaseRegroup: "Regroup first or continue collecting blue circles.",
    wrongPhaseDone: "The question is complete. Press Reset or New Question.",
    dragDropSuccess: "1 ten was automatically changed into 10 blue ones.",
    dragDropMiss: "Drop the red circle inside Ones to change it into 10 ones.",
  },
};

const algo = {
  quotientTens: document.querySelector("#quotientTensBox"),
  quotientOnes: document.querySelector("#quotientOnesBox"),
  divisor: document.querySelector("#algoDivisor"),
  dividendTens: document.querySelector("#algoDividendTens"),
  dividendOnes: document.querySelector("#algoDividendOnes"),
  tensProduct: document.querySelector("#tensProductBox"),
  tensRemainder: document.querySelector("#tensRemainderBox"),
  broughtOnes: document.querySelector("#broughtOnesBox"),
  onesProduct: document.querySelector("#onesProductBox"),
  finalRemainder: document.querySelector("#finalRemainderBox"),
  bringDownArrow: document.querySelector("#bringDownArrow"),
  bakiLabel: document.querySelector("#bakiLabel"),
};

const state = {
  language: "bm",
  dividend: 42,
  divisor: 3,
  phase: "tens",
  tensDots: [],
  onesDots: [],
  tensSelected: 0,
  onesSelected: 0,
  tensGroups: 0,
  onesGroups: 0,
  regrouped: false,
  newOnes: 0,
  regroupSlides: [],
  animateGroup: null,
  magnifierActive: false,
  animationToken: 0,
  questionToken: 0,
};

function t(key, values = {}) {
  const text = TEXT[state.language]?.[key] || TEXT.bm[key] || key;
  return Object.entries(values).reduce(
    (result, [name, value]) => result.replaceAll(`{{${name}}}`, String(value)),
    text
  );
}

function updateStaticText() {
  document.documentElement.lang = state.language === "bm" ? "ms" : "en";
  document.title = t("docTitle");
  staticText.appName.textContent = "";
  staticText.questionPanel.setAttribute("aria-label", t("questionPanelAria"));
  staticText.dividendLabel.textContent = t("dividendLabel");
  staticText.divisorLabel.textContent = t("divisorLabel");
  startButton.textContent = t("startButton");
  resetButton.textContent = t("resetButton");
  newQuestionButton.textContent = t("newQuestionButton");
  magnifierButton.title = t("magnifierButtonTitle");
  magnifierButton.setAttribute("aria-label", t("magnifierButtonTitle"));
  languageToggleButton.textContent = "BM/EN";
  languageToggleButton.title = t("languageButtonTitle");
  staticText.workspacePanel.setAttribute("aria-label", t("workspaceAria"));
  staticText.visualPanel.setAttribute("aria-label", t("visualAria"));
  staticText.placePanel.setAttribute("aria-label", t("placeAria"));
  staticText.tensHeading.textContent = t("tensHeading");
  staticText.onesHeading.textContent = t("onesHeading");
  tensPool.setAttribute("aria-label", t("tensPoolAria"));
  onesPool.setAttribute("aria-label", t("onesPoolAria"));
  regroupButton.textContent = t("regroupButton");
  staticText.groupsPanel.setAttribute("aria-label", t("groupsAria"));
  staticText.tensGroupLabel.textContent = t("tensGroupLabel");
  staticText.onesGroupLabel.textContent = t("onesGroupLabel");
  currentGroup.setAttribute("aria-label", t("currentGroupAria"));
  staticText.algorithmPanel.setAttribute("aria-label", t("algorithmAria"));
  staticText.algorithmTitle.textContent = t("algorithmTitle");
  algo.bakiLabel.textContent = t("bakiLabel");
  staticText.statusPanel.setAttribute("aria-label", t("statusAria"));
  staticText.distributedLabel.textContent = t("distributedLabel");
  staticText.remainderLabel.textContent = t("remainderLabel");
  staticText.answerLabel.textContent = t("answerLabel");
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function cleanNumericInput(event) {
  event.target.value = event.target.value.replace(/\D/g, "").slice(0, event.target.maxLength);
}

function readQuestion() {
  const dividend = Number.parseInt(dividendInput.value, 10);
  const divisor = Number.parseInt(divisorInput.value, 10);

  if (!Number.isInteger(dividend) || !Number.isInteger(divisor)) {
    return { error: t("needInputs") };
  }

  if (String(dividend) !== dividendInput.value || String(divisor) !== divisorInput.value) {
    return { error: t("wholeNumbersOnly") };
  }

  if (dividend < 1 || dividend > 99) {
    return { error: t("dividendRange") };
  }

  if (divisor < 1 || divisor > 9) {
    return { error: t("divisorRange") };
  }

  return { dividend, divisor };
}

function startFromInputs() {
  const result = readQuestion();

  if (result.error) {
    errorText.textContent = result.error;
    return;
  }

  errorText.textContent = "";
  setupQuestion(result.dividend, result.divisor);
}

function setupQuestion(dividend, divisor) {
  state.dividend = dividend;
  state.divisor = divisor;
  resetState();
}

function resetState() {
  state.questionToken += 1;
  state.phase = "tens";
  state.tensDots = makeDots(tensDigit());
  state.onesDots = makeDots(onesDigit());
  state.tensSelected = 0;
  state.onesSelected = 0;
  state.tensGroups = 0;
  state.onesGroups = 0;
  state.regrouped = false;
  state.newOnes = 0;
  state.regroupSlides = [];
  state.animateGroup = null;
  render();
}

function makeDots(count) {
  return Array.from({ length: count }, (_, id) => ({ id, status: "idle", group: 0 }));
}

function tensDigit() {
  return Math.floor(state.dividend / 10);
}

function onesDigit() {
  return state.dividend % 10;
}

function tensTarget() {
  return Math.floor(tensDigit() / state.divisor);
}

function tensRemainderValue() {
  return tensDigit() - tensTarget() * state.divisor;
}

function onesAvailableForDivision() {
  return onesDigit() + tensRemainderValue() * 10;
}

function onesTarget() {
  return Math.floor(onesAvailableForDivision() / state.divisor);
}

function finalQuotient() {
  return Math.floor(state.dividend / state.divisor);
}

function finalRemainder() {
  return state.dividend % state.divisor;
}

function distributedValue() {
  return state.tensGroups * state.divisor * 10 + state.onesGroups * state.divisor;
}

function render() {
  updateStaticText();
  questionText.textContent = `${state.dividend} ÷ ${state.divisor} = ?`;
  updateDotScale();
  renderPools();
  renderGroups();
  updateStatus();
  renderAlgorithm();
  clearNewGroupMarker();
}

function updateDotScale() {
  document.documentElement.style.setProperty("--dot-size", "28px");
  document.documentElement.style.setProperty("--cell-size", "38px");
}

function renderPools() {
  tensPool.innerHTML = "";
  onesPool.innerHTML = "";
  placePanel.querySelectorAll(".regroup-slide").forEach((slide) => slide.remove());
  onesPool.classList.remove("regroup-flash");
  onesPool.classList.toggle("ones-many", state.onesDots.length > 20);

  renderDotPool(tensPool, "ten", state.tensDots);
  renderDotPool(onesPool, "one", state.onesDots);
  renderRegroupSlides();

  if (state.regrouped) {
    onesPool.classList.add("regroup-flash");
  }
}

function renderRegroupSlides() {
  state.regroupSlides.forEach((slideData, index) => {
    const slide = document.createElement("span");
    slide.className = "regroup-slide dot ten";
    slide.style.setProperty("--slide-delay", `${index * 120}ms`);
    slide.style.setProperty("--slide-start-x", `${slideData.startX}px`);
    slide.style.setProperty("--slide-start-y", `${slideData.startY}px`);
    slide.style.setProperty("--slide-end-x", `${slideData.endX}px`);
    slide.style.setProperty("--slide-end-y", `${slideData.endY}px`);
    slide.style.setProperty("--slide-lane-y", `${slideData.laneY}px`);
    slide.style.setProperty("--slide-hide-delay", `${REGROUP_BLUE_START_MS + 450 + index * 120}ms`);
    placePanel.append(slide);
  });
}

function renderDotPool(pool, kind, dots) {
  const renderedGroups = new Set();
  const columnCount = groupAreaColumnCount(kind, dots.length);
  const metrics = getPoolMetrics(pool, columnCount, dots.length);

  dots.forEach((dot, index) => {
    let element;

    if (dot.status === "done" || dot.status === "regrouped") {
      element = makeDotPlaceholder(kind, dot, index);
    } else {
      element = makeDot(kind, dot, index);
    }

    positionPoolItem(element, index, metrics);
    pool.append(element);
  });

  dots.forEach((dot) => {
    if (dot.status !== "done" || renderedGroups.has(dot.group)) return;

    const groupDots = dots
      .filter((item) => item.status === "done" && item.group === dot.group)
      .sort((first, second) => first.groupOrder - second.groupOrder);
    pool.append(makeDotGroup(kind, dot.group, groupDots, metrics));
    renderedGroups.add(dot.group);
  });
}

function positionPoolItem(element, index, metrics) {
  const column = index % metrics.columnCount;
  const row = Math.floor(index / metrics.columnCount);
  const gridLeft = gridStartLeft(metrics);
  const left = gridLeft
    + column * (metrics.cellSize + metrics.gridGap)
    + (metrics.cellSize - metrics.dotSize) / 2;
  const top = metrics.gridPadding
    + row * (metrics.cellSize + metrics.gridGap)
    + (metrics.cellSize - metrics.dotSize) / 2;

  element.style.left = `${Math.round(left)}px`;
  element.style.top = `${Math.round(top)}px`;
}

function gridStartLeft(metrics) {
  const gridWidth = metrics.columnCount * metrics.cellSize + (metrics.columnCount - 1) * metrics.gridGap;
  const centered = Math.max(0, (metrics.poolWidth - gridWidth) / 2);
  const step = metrics.cellSize + metrics.gridGap;
  return Math.max(0, Math.round(centered / step) * step);
}

function groupAreaColumnCount(kind, dotCount) {
  if (kind === "one") return 9;
  return Math.max(1, Math.min(dotCount || 1, 9));
}

function cssNumber(name, fallback) {
  const value = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name));
  return Number.isFinite(value) ? value : fallback;
}

function getPoolMetrics(pool, columnCount, dotCount = 0) {
  const isCompactOnes = pool === onesPool && dotCount > 20;
  const gridGap = 0;
  const poolWidth = pool.clientWidth || 360;
  const gridPadding = 0;
  const cellSize = cssNumber("--cell-size", 33);
  const dotSize = cssNumber("--dot-size", 28);
  const usableWidth = Math.max(cellSize, poolWidth - gridPadding * 2);
  const maxColumnsThatFit = Math.max(1, Math.floor((usableWidth + gridGap) / (cellSize + gridGap)));
  const fittedColumnCount = Math.max(1, Math.min(columnCount, maxColumnsThatFit));

  return {
    columnCount: fittedColumnCount,
    poolWidth,
    poolHeight: pool.clientHeight || 360,
    gridGap,
    gridPadding,
    cellSize,
    dotSize,
    groupGap: 1,
    groupInset: 4,
    groupBottom: 8,
    groupRowGap: 36,
  };
}

function makeDotPlaceholder(kind, dot, index) {
  const placeholder = document.createElement("span");
  placeholder.className = `dot-placeholder ${kind}`;
  placeholder.dataset.index = String(index);
  placeholder.dataset.group = String(dot.group);
  return placeholder;
}

function makeDotGroup(kind, group, dots, metrics) {
  const groupElement = document.createElement("div");
  const columns = groupColumnCount(dots.length);
  groupElement.className = `dot-group ${kind}`;
  groupElement.dataset.group = String(group);
  groupElement.style.setProperty("--group-cols", String(columns));
  positionDoneGroup(groupElement, group, dots.length, metrics);
  groupElement.title = t("groupTitle", { group, count: dots.length });

  if (isNewGroup(kind, group)) {
    groupElement.classList.add("is-new-group");
  }

  const label = document.createElement("span");
  label.className = "group-label";
  label.textContent = String(group);
  groupElement.append(label);

  dots.forEach((dotItem, index) => {
    const dot = document.createElement("span");
    dot.className = `dot group-member ${kind}`;
    if (kind === "one" && dotItem.fromRegroup) {
      dot.classList.add("from-regroup");
    }
    dot.textContent = String((group - 1) * state.divisor + index + 1);
    if (index === dots.length - 1) {
      dot.classList.add("is-multiple");
    }
    dot.style.setProperty("--member-index", String(index));
    const startX = memberStartX(dotItem.sourceIndex, index, dots.length, metrics);
    const startY = memberStartY(dotItem.sourceIndex, index, dots.length, group, metrics);
    dot.style.setProperty("--start-x", `${startX}px`);
    dot.style.setProperty("--start-y", `${startY}px`);
    dot.style.setProperty("--mid-x", `${Math.round(startX * 0.35)}px`);
    dot.style.setProperty("--mid-y", `${Math.round(startY * 0.55)}px`);
    dot.style.setProperty("--near-x", `${Math.round(startX * -0.12)}px`);
    groupElement.append(dot);
  });

  groupElement.addEventListener("click", () => {
    hintText.textContent = t("completeGroupHint", { group, divisor: state.divisor });
  });

  return groupElement;
}

function positionDoneGroup(groupElement, group, count, metrics) {
  const gridLeft = gridStartLeft(metrics);
  const groupWidth = count * metrics.dotSize + (count - 1) * metrics.groupGap + metrics.groupInset * 2;
  const groupHeight = metrics.dotSize + metrics.groupInset * 2;
  const slotWidth = count * metrics.cellSize;
  const groupLeft = gridLeft + Math.max(0, (slotWidth - groupWidth) / 2);
  const bottomRowOffset = 1;
  const groupTop = metrics.poolHeight
    - (bottomRowOffset + 1) * metrics.cellSize
    - (group - 1) * metrics.cellSize
    + (metrics.cellSize - groupHeight) / 2;

  groupElement.style.left = `${Math.round(groupLeft)}px`;
  groupElement.style.top = `${Math.round(groupTop)}px`;
}

function groupColumnCount(count) {
  return count;
}

function memberStartX(sourceIndex, memberIndex, count, metrics) {
  const originalColumn = sourceIndex % metrics.columnCount;
  const gridLeft = gridStartLeft(metrics);
  const originalCenterX = gridLeft
    + originalColumn * (metrics.cellSize + metrics.gridGap)
    + metrics.cellSize / 2;

  const groupWidth = count * metrics.dotSize + (count - 1) * metrics.groupGap + metrics.groupInset * 2;
  const slotWidth = count * metrics.cellSize;
  const groupLeft = gridLeft + Math.max(0, (slotWidth - groupWidth) / 2);
  const finalCenterX = groupLeft
    + metrics.groupInset
    + memberIndex * (metrics.dotSize + metrics.groupGap)
    + metrics.dotSize / 2;

  return Math.round(originalCenterX - finalCenterX);
}

function memberStartY(sourceIndex, memberIndex, count, group, metrics) {
  const originalRow = Math.floor(sourceIndex / metrics.columnCount);
  const originalCenterY = metrics.gridPadding
    + originalRow * (metrics.cellSize + metrics.gridGap)
    + metrics.cellSize / 2;

  const groupHeight = metrics.dotSize + metrics.groupInset * 2;
  const bottomRowOffset = 1;
  const groupTop = metrics.poolHeight
    - (bottomRowOffset + 1) * metrics.cellSize
    - (group - 1) * metrics.cellSize
    + (metrics.cellSize - groupHeight) / 2;
  const finalCenterY = groupTop + metrics.groupInset + metrics.dotSize / 2;

  return Math.round(originalCenterY - finalCenterY);
}

function isNewGroup(kind, group) {
  return state.animateGroup?.kind === kind && state.animateGroup?.group === group;
}

function markNewGroup(kind, group) {
  state.animationToken += 1;
  state.animateGroup = { kind, group, token: state.animationToken };
}

function clearNewGroupMarker() {
  if (!state.animateGroup) return;

  const token = state.animateGroup.token;
  window.setTimeout(() => {
    if (state.animateGroup?.token === token) {
      state.animateGroup = null;
    }
  }, 0);
}

function makeDot(kind, dot, index) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `dot ${kind} ${dot.status}`;
  button.dataset.kind = kind;
  button.dataset.index = String(index);
  button.dataset.dotId = String(dot.id);
  button.dataset.group = String(dot.group);
  button.title = kind === "ten" ? t("collectDotTitleTen") : t("collectDotTitleOne");

  if (kind === "one" && dot.fromRegroup) {
    button.classList.add("from-regroup");
    button.title = t("regroupedOneTitle");
  }

  if (dot.status === "done") {
    button.addEventListener("click", () => {
      hintText.textContent = t("doneDotMessage", { group: dot.group });
    });
  } else if (isRegroupableTenDot(kind, dot)) {
    button.classList.add("is-draggable");
    button.title = t("draggableTenTitle");
    button.addEventListener("pointerdown", (event) => startRegroupPointerDrag(event, button, dot.id));
    button.addEventListener("click", (event) => {
      if (suppressNextRegroupClick) {
        event.preventDefault();
        suppressNextRegroupClick = false;
        return;
      }
      hintText.textContent = t("draggableTenHint");
    });
  } else if ((kind === "ten" && state.phase !== "tens") || (kind === "one" && state.phase !== "ones")) {
    button.classList.add("is-inactive");
    button.addEventListener("click", () => showWrongPhaseMessage(kind));
  } else {
    button.addEventListener("click", () => collectDot(kind, dot.id));
  }

  if (kind === "one" && dot.isNew && state.regrouped) {
    button.classList.add("is-new");
    if (dot.splitIndex === 0) {
      button.classList.add("is-anchor-blue");
    }
    button.style.setProperty("--split-index", String(dot.splitIndex || 0));
    button.style.setProperty("--source-ten", String(dot.sourceTen || 0));
    button.style.setProperty("--split-x", `${dot.splitX || 0}px`);
    button.style.setProperty("--split-y", `${dot.splitY || 0}px`);
    button.style.setProperty(
      "--regroup-delay",
      `${regroupDotDelay(dot)}ms`
    );
  }

  return button;
}

function isRegroupableTenDot(kind, dot) {
  return kind === "ten"
    && dot.status === "idle"
    && state.phase === "tens"
    && state.tensGroups >= tensTarget()
    && tensRemainderValue() > 0;
}

function regroupDotDelay(dot) {
  const sourceOffset = (dot.sourceTen || 0) * 120;
  if ((dot.splitIndex || 0) === 0) {
    return REGROUP_ANCHOR_VISIBLE_MS + sourceOffset;
  }
  return REGROUP_BLUE_START_MS + sourceOffset + (dot.splitIndex || 0) * 35;
}

function renderGroups() {
  tensGroupText.textContent = state.tensGroups;
  onesGroupText.textContent = state.onesGroups;
  currentGroup.innerHTML = "";

  const kind = state.phase === "tens" ? "ten" : "one";
  const selected = state.phase === "tens" ? state.tensSelected : state.onesSelected;

  if (state.phase === "done") {
    currentGroup.textContent = t("done");
    return;
  }

  for (let index = 0; index < selected; index += 1) {
    const dot = document.createElement("span");
    dot.className = `group-dot ${kind}`;
    currentGroup.append(dot);
  }
}

function updateStatus() {
  regroupButton.classList.remove("is-visible");

  if (state.phase === "tens") {
    if (tensTarget() > 0 && state.tensGroups < tensTarget()) {
      phaseText.textContent = "";
      hintText.textContent = t("currentGroup", {
        selected: state.tensSelected,
        divisor: state.divisor,
      });
    } else if (remainingRegroupableTens() > 0 && tensRemainderValue() > 0) {
      phaseText.textContent = t("regroupPhase");
      hintText.textContent = t("regroupHint", { count: remainingRegroupableTens() });
      regroupButton.classList.add("is-visible");
    } else {
      state.phase = "ones";
      render();
      return;
    }
  } else if (state.phase === "ones") {
    if (state.onesGroups < onesTarget()) {
      phaseText.textContent = t("collectOnesPhase", { divisor: state.divisor });
      hintText.textContent = t("currentGroup", {
        selected: state.onesSelected,
        divisor: state.divisor,
      });
    } else {
      state.phase = "done";
      render();
      return;
    }
  } else {
    phaseText.textContent = finalRemainder() === 0
      ? t("donePhaseExact", { quotient: finalQuotient() })
      : t("donePhaseRemainder", {
        quotient: finalQuotient(),
        remainder: finalRemainder(),
      });
    hintText.textContent = finalRemainder() === 0
      ? t("doneHintExact")
      : t("doneHintRemainder", { remainder: finalRemainder() });
  }

  distributedText.textContent = `${distributedValue()} / ${state.dividend}`;
  remainderText.textContent = String(state.dividend - distributedValue());
  answerText.textContent = state.phase === "done"
    ? (finalRemainder() === 0
      ? String(finalQuotient())
      : t("answerRemainder", {
        quotient: finalQuotient(),
        remainder: finalRemainder(),
      }))
    : "?";
}

function renderAlgorithm() {
  const visibleLevel = algorithmVisibleLevel();
  const qTens = state.tensGroups;
  const tensProduct = qTens * state.divisor;
  const tRemainder = tensDigit() - tensProduct;
  const availableOnes = onesAvailableForDivision();
  const qOnes = state.onesGroups;
  const onesProduct = qOnes * state.divisor;
  const oRemainder = availableOnes - onesProduct;

  algo.divisor.textContent = state.divisor;
  algo.dividendTens.textContent = tensDigit();
  algo.dividendOnes.textContent = onesDigit();
  setAlgoColor(algo.dividendTens, "algo-red");
  setAlgoColor(algo.dividendOnes, "algo-blue");
  setAlgoColor(algo.quotientTens, "algo-red");
  setAlgoColor(algo.quotientOnes, "algo-blue");
  setAlgoColor(algo.tensProduct, "algo-red");
  setAlgoColor(algo.tensRemainder, "algo-blue");
  setAlgoColor(algo.broughtOnes, "algo-blue");
  setDelayedText(algo.quotientTens, qTens, visibleLevel >= 1, 0);
  setDelayedText(algo.tensProduct, tensProduct, visibleLevel >= 1, 700);
  setDelayedText(algo.tensRemainder, tRemainder, visibleLevel >= 1, 1400);
  setDelayedText(algo.broughtOnes, onesDigit(), visibleLevel >= 2, 2200);
  setDelayedText(algo.quotientOnes, qOnes, visibleLevel >= 3 || state.phase === "done", 0);
  renderNumberBoxes(algo.onesProduct, onesProduct, visibleLevel >= 3, {
    padToTwo: availableOnes >= 10,
    placeholderDigits: availableOnes >= 10 ? 2 : 1,
    showBoxesWhenEmpty: true,
    digitClass: "algo-blue",
    delay: 700,
  });
  renderNumberBoxes(algo.finalRemainder, oRemainder, visibleLevel >= 3, {
    padToTwo: true,
    placeholderDigits: 2,
    showBoxesWhenEmpty: true,
    digitClass: "algo-blue",
    delay: 1400,
  });
  algo.bringDownArrow.style.visibility = visibleLevel >= 2 ? "visible" : "hidden";
  algo.bakiLabel.style.visibility = visibleLevel >= 4 && oRemainder > 0 ? "visible" : "hidden";
}

function setAlgoColor(element, colorClass) {
  element.classList.remove(...ALGO_COLOR_CLASSES);
  if (colorClass) {
    element.classList.add(colorClass);
  }
}

function setDelayedText(element, value, isVisible, delay) {
  const text = isVisible ? String(value) : "";
  if (element.dataset.targetText === text) return;

  element.dataset.targetText = text;
  if (!text) {
    element.textContent = "";
    return;
  }

  element.textContent = "";
  window.setTimeout(() => {
    if (element.dataset.targetText === text) {
      element.textContent = text;
    }
  }, delay);
}

function renderNumberBoxes(element, value, isVisible, options = {}) {
  const targetDigits = isVisible ? getDigitBoxes(value, options) : makeEmptyDigits(options.placeholderDigits || 1);
  const targetKey = `${isVisible ? "show" : "empty"}:${targetDigits.join("|")}:${options.digitClass || ""}`;
  if (element.dataset.targetDigits === targetKey) return;

  element.dataset.targetDigits = targetKey;
  element.innerHTML = "";
  const shouldShowBoxes = isVisible || options.showBoxesWhenEmpty;
  const digits = isVisible ? makeEmptyDigits(targetDigits.length) : targetDigits;
  element.classList.toggle("is-empty", !shouldShowBoxes);
  element.classList.toggle("is-two-digit", shouldShowBoxes && targetDigits.length >= 2);

  if (!shouldShowBoxes) {
    return;
  }

  digits.forEach((digit) => {
    const box = document.createElement("span");
    box.className = "algo-box small-box digit-box";
    if (options.digitClass) {
      box.classList.add(options.digitClass);
    }
    box.textContent = digit;
    element.append(box);
  });

  if (isVisible) {
    window.setTimeout(() => {
      if (element.dataset.targetDigits !== targetKey) return;

      Array.from(element.children).forEach((box, index) => {
        box.textContent = targetDigits[index] || "";
      });
    }, options.delay || 0);
  }
}

function makeEmptyDigits(count) {
  return Array.from({ length: count }, () => "");
}

function getDigitBoxes(value, options = {}) {
  const digits = String(Math.max(0, value)).split("");
  if (options.padToTwo && digits.length === 1) {
    return ["0", digits[0]];
  }

  return digits;
}

function algorithmVisibleLevel() {
  const hasRegroupedTens = state.tensDots.some((dot) => dot.status === "regrouped");
  const hasTensStep = state.tensGroups > 0 || hasRegroupedTens;
  const tensStepCanBringDown = state.tensGroups > 0
    && tensRemainderValue() === 0
    && state.phase !== "tens";
  const regroupStepCanBringDown = hasRegroupedTens && state.phase === "ones";

  if (state.phase === "done") return 4;
  if (state.onesGroups > 0) return 3;
  if (tensStepCanBringDown || regroupStepCanBringDown || state.regrouped) return 2;
  if (hasTensStep) return 1;
  return 0;
}

function collectDot(kind, id) {
  if (kind === "ten") collectTen(id);
  else collectOne(id);
}

function collectTen(id) {
  if (state.phase !== "tens" || state.tensGroups >= tensTarget()) return;
  const dot = state.tensDots.find((item) => item.id === id);
  if (!dot || dot.status !== "idle") return;

  dot.status = "selected";
  state.tensSelected += 1;

  if (state.tensSelected === state.divisor) {
    state.tensGroups += 1;
    markNewGroup("ten", state.tensGroups);
    completeSelectedDots(state.tensDots, state.tensGroups);
    state.tensSelected = 0;
  }

  render();
}

function collectOne(id) {
  if (state.phase !== "ones" || state.onesGroups >= onesTarget()) return;
  const dot = state.onesDots.find((item) => item.id === id);
  if (!dot || dot.status !== "idle") return;

  dot.status = "selected";
  state.onesSelected += 1;

  if (state.onesSelected === state.divisor) {
    state.onesGroups += 1;
    markNewGroup("one", state.onesGroups);
    completeSelectedDots(state.onesDots, state.onesGroups);
    state.onesSelected = 0;
  }

  render();
}

function completeSelectedDots(dots, group) {
  let groupOrder = 0;

  dots.forEach((dot, index) => {
    if (dot.status === "selected") {
      dot.status = "done";
      dot.group = group;
      dot.sourceIndex = index;
      dot.groupOrder = groupOrder;
      groupOrder += 1;
    }
  });
}

function regroupTens(dotId = null, dropStart = null) {
  if (state.phase !== "tens" || state.tensGroups < tensTarget() || tensRemainderValue() === 0) return;

  const parsedDotId = typeof dotId === "string" ? Number.parseInt(dotId, 10) : dotId;
  const regroupableDots = state.tensDots.filter((dot) => dot.status === "idle");
  const selectedDots = Number.isInteger(parsedDotId)
    ? regroupableDots.filter((dot) => dot.id === parsedDotId)
    : regroupableDots;

  if (selectedDots.length === 0) return;

  const regroupLayout = getRegroupLayout(selectedDots, dropStart);
  const startId = state.onesDots.length;
  const newDots = Array.from({ length: selectedDots.length * 10 }, (_, index) => {
    const split = regroupLayout.splits[index] || { x: 0, y: 0 };
    return {
      id: startId + index,
      status: "idle",
      group: 0,
      fromRegroup: true,
      isNew: true,
      sourceTen: Math.floor(index / 10),
      splitIndex: index % 10,
      splitX: split.x,
      splitY: split.y,
    };
  });
  state.newOnes = newDots.length;
  state.regroupSlides = regroupLayout.slides;
  state.onesDots = [...state.onesDots, ...newDots];
  selectedDots.forEach((dot) => {
    dot.status = "regrouped";
  });
  state.tensSelected = 0;
  state.phase = remainingRegroupableTens() === 0 ? "ones" : "tens";
  state.regrouped = true;
  render();
  state.newOnes = 0;
  state.regrouped = false;
  state.regroupSlides = [];
}

function regroupDraggedTenNow(dotId) {
  if (!canDropRegroupTen()) return false;

  const parsedDotId = typeof dotId === "string" ? Number.parseInt(dotId, 10) : dotId;
  if (!Number.isInteger(parsedDotId)) return false;

  const dot = state.tensDots.find((item) => item.id === parsedDotId && item.status === "idle");
  if (!dot) return false;

  const startId = state.onesDots.length;
  const newDots = Array.from({ length: 10 }, (_, index) => ({
    id: startId + index,
    status: "idle",
    group: 0,
    fromRegroup: true,
  }));

  dot.status = "regrouped";
  state.onesDots = [...state.onesDots, ...newDots];
  state.tensSelected = 0;
  state.newOnes = 0;
  state.regrouped = false;
  state.regroupSlides = [];
  state.phase = remainingRegroupableTens() === 0 ? "ones" : "tens";
  render();

  return true;
}

function remainingRegroupableTens() {
  return state.tensDots.filter((dot) => dot.status === "idle").length;
}

function getRegroupLayout(regroupDots, dropStart = null) {
  const count = regroupDots.length;
  const panelRect = placePanel.getBoundingClientRect();
  const tensDotElements = regroupDots.map((dot) => (
    tensPool.querySelector(`.dot.ten[data-dot-id="${dot.id}"]`)
  ));
  const futureOnesCount = state.onesDots.length + count * 10;
  const onesMetrics = getPoolMetrics(onesPool, groupAreaColumnCount("one", futureOnesCount), futureOnesCount);
  const onesRect = onesPool.getBoundingClientRect();
  const startIndex = state.onesDots.length;
  const gridLeft = gridStartLeft(onesMetrics);

  const slides = Array.from({ length: count }, (_, index) => {
    const source = tensDotElements[index];
    const sourceRect = source?.getBoundingClientRect();
    const manualStart = index === 0 ? dropStart : null;
    const anchorIndex = startIndex + index * 10;
    const targetColumn = anchorIndex % onesMetrics.columnCount;
    const targetRow = Math.floor(anchorIndex / onesMetrics.columnCount);
    const laneRow = Math.min(targetRow + 1, Math.max(targetRow, Math.floor(
      (onesMetrics.poolHeight - onesMetrics.gridPadding * 2) / (onesMetrics.cellSize + onesMetrics.gridGap)
    ) - 1));
    const targetX = onesRect.left - panelRect.left
      + gridLeft
      + targetColumn * (onesMetrics.cellSize + onesMetrics.gridGap)
      + (onesMetrics.cellSize - onesMetrics.dotSize) / 2;
    const targetY = onesRect.top - panelRect.top
      + onesMetrics.gridPadding
      + targetRow * (onesMetrics.cellSize + onesMetrics.gridGap)
      + (onesMetrics.cellSize - onesMetrics.dotSize) / 2;
    const laneY = onesRect.top - panelRect.top
      + onesMetrics.gridPadding
      + laneRow * (onesMetrics.cellSize + onesMetrics.gridGap)
      + (onesMetrics.cellSize - onesMetrics.dotSize) / 2;

    return {
      startX: manualStart ? manualStart.x : (sourceRect ? sourceRect.left - panelRect.left : 0),
      startY: manualStart ? manualStart.y : (sourceRect ? sourceRect.top - panelRect.top : 0),
      endX: Math.round(targetX),
      endY: Math.round(targetY),
      laneY: Math.round(laneY),
    };
  });

  const splits = Array.from({ length: count * 10 }, (_, index) => {
    const sourceTen = Math.floor(index / 10);
    const finalIndex = startIndex + index;
    const finalColumn = finalIndex % onesMetrics.columnCount;
    const finalRow = Math.floor(finalIndex / onesMetrics.columnCount);
    const finalX = onesRect.left - panelRect.left
      + gridLeft
      + finalColumn * (onesMetrics.cellSize + onesMetrics.gridGap)
      + (onesMetrics.cellSize - onesMetrics.dotSize) / 2;
    const finalY = onesRect.top - panelRect.top
      + onesMetrics.gridPadding
      + finalRow * (onesMetrics.cellSize + onesMetrics.gridGap)
      + (onesMetrics.cellSize - onesMetrics.dotSize) / 2;
    const slide = slides[sourceTen] || { endX: finalX, endY: finalY };

    return {
      x: Math.round(slide.endX - finalX),
      y: Math.round(slide.endY - finalY),
    };
  });

  return { slides, splits };
}

function showWrongPhaseMessage(kind) {
  if (state.phase === "tens" && kind === "one") {
    hintText.textContent = t("wrongPhaseTensFirst");
  } else if (state.phase === "ones" && kind === "ten") {
    hintText.textContent = t("wrongPhaseRegroup");
  } else if (state.phase === "done") {
    hintText.textContent = t("wrongPhaseDone");
  }
}

function setupRegroupDropTarget() {
  onesPool.addEventListener("dragover", (event) => {
    if (!canDropRegroupTen()) return;

    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    onesPool.classList.add("is-drop-target");
  });

  onesPool.addEventListener("dragleave", () => {
    onesPool.classList.remove("is-drop-target");
  });

  onesPool.addEventListener("drop", (event) => {
    if (!canDropRegroupTen()) return;

    event.preventDefault();
    onesPool.classList.remove("is-drop-target");
    const dotId = Number.parseInt(event.dataTransfer.getData("text/plain"), 10);

    if (Number.isInteger(dotId)) {
      regroupTens(dotId);
    }
  });
}

function startRegroupPointerDrag(event, sourceElement, dotId) {
  if (!canDropRegroupTen() || event.button > 0) return;

  event.preventDefault();
  const rect = sourceElement.getBoundingClientRect();
  const ghost = sourceElement.cloneNode(false);
  ghost.className = "drag-ghost dot ten";
  ghost.style.width = `${rect.width}px`;
  ghost.style.height = `${rect.height}px`;
  document.body.append(ghost);

  regroupDrag = {
    dotId,
    ghost,
    sourceElement,
    offsetX: event.clientX - rect.left,
    offsetY: event.clientY - rect.top,
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    didMove: false,
  };

  moveRegroupGhost(event.clientX, event.clientY);
  sourceElement.classList.add("is-drag-source");
  document.body.classList.add("is-regroup-dragging");
  window.addEventListener("pointermove", handleRegroupPointerMove);
  window.addEventListener("pointerup", handleRegroupPointerUp, { once: true });
  window.addEventListener("pointercancel", cancelRegroupPointerDrag, { once: true });
}

function handleRegroupPointerMove(event) {
  if (!regroupDrag || event.pointerId !== regroupDrag.pointerId) return;

  if (Math.hypot(event.clientX - regroupDrag.startX, event.clientY - regroupDrag.startY) > 3) {
    regroupDrag.didMove = true;
  }
  moveRegroupGhost(event.clientX, event.clientY);
  setDropTargetState(isRegroupDropHit(event.clientX, event.clientY));
  event.preventDefault();
}

function handleRegroupPointerUp(event) {
  if (!regroupDrag || event.pointerId !== regroupDrag.pointerId) return;

  const droppedOnOnes = isRegroupDropHit(event.clientX, event.clientY);
  const dotId = regroupDrag.dotId;
  const didMove = regroupDrag.didMove;
  finishRegroupPointerDrag();
  suppressNextRegroupClick = didMove;
  window.setTimeout(() => {
    suppressNextRegroupClick = false;
  }, 0);

  if (droppedOnOnes && regroupDraggedTenNow(dotId)) {
    hintText.textContent = t("dragDropSuccess");
  } else {
    hintText.textContent = t("dragDropMiss");
  }
}

function cancelRegroupPointerDrag() {
  finishRegroupPointerDrag();
}

function finishRegroupPointerDrag() {
  if (!regroupDrag) return;

  const { ghost, sourceElement } = regroupDrag;
  ghost.remove();
  sourceElement?.classList.remove("is-drag-source");
  regroupDrag = null;
  document.body.classList.remove("is-regroup-dragging");
  setDropTargetState(false);
  window.removeEventListener("pointermove", handleRegroupPointerMove);
  window.removeEventListener("pointerup", handleRegroupPointerUp);
  window.removeEventListener("pointercancel", cancelRegroupPointerDrag);
}

function moveRegroupGhost(clientX, clientY) {
  if (!regroupDrag) return;

  regroupDrag.ghost.style.left = `${clientX - regroupDrag.offsetX}px`;
  regroupDrag.ghost.style.top = `${clientY - regroupDrag.offsetY}px`;
}

function setDropTargetState(isActive) {
  onesPool.classList.toggle("is-drop-target", isActive);
}

function isRegroupDropHit(clientX, clientY) {
  if (isPointInside(clientX, clientY, onesPool)) return true;
  const onesColumn = onesPool.closest(".place-column");
  if (onesColumn && isPointInside(clientX, clientY, onesColumn)) return true;
  if (!regroupDrag?.ghost) return false;

  const ghostRect = regroupDrag.ghost.getBoundingClientRect();
  const onesRect = onesPool.getBoundingClientRect();

  return ghostRect.right >= onesRect.left
    && ghostRect.left <= onesRect.right
    && ghostRect.bottom >= onesRect.top
    && ghostRect.top <= onesRect.bottom;
}

function isPointInside(clientX, clientY, element) {
  const rect = element.getBoundingClientRect();
  return clientX >= rect.left
    && clientX <= rect.right
    && clientY >= rect.top
    && clientY <= rect.bottom;
}

function setupMagnifier() {
  magnifierLens = document.createElement("div");
  magnifierLens.className = "magnifier-lens";
  magnifierLens.setAttribute("aria-hidden", "true");
  magnifierContent = document.createElement("div");
  magnifierContent.className = "magnifier-content";
  magnifierLens.append(magnifierContent);
  document.body.append(magnifierLens);

  magnifierButton.addEventListener("click", () => {
    setMagnifierActive(!state.magnifierActive);
  });

  window.addEventListener("pointermove", handleMagnifierPointerMove);
  window.addEventListener("pointerleave", hideMagnifier);
  window.addEventListener("blur", hideMagnifier);
  window.addEventListener("scroll", hideMagnifier, true);
}

function setMagnifierActive(isActive) {
  state.magnifierActive = isActive;
  magnifierButton.classList.toggle("is-active", isActive);
  magnifierButton.setAttribute("aria-pressed", String(isActive));
  document.body.classList.toggle("magnifier-active", isActive);

  if (!isActive) {
    hideMagnifier();
  }
}

function hideMagnifier() {
  magnifierLens?.classList.remove("is-visible");
  if (magnifierContent) {
    magnifierContent.innerHTML = "";
  }
}

function handleMagnifierPointerMove(event) {
  if (!state.magnifierActive || regroupDrag) {
    hideMagnifier();
    return;
  }

  const pool = poolAtPoint(event.clientX, event.clientY);
  if (!pool) {
    hideMagnifier();
    return;
  }

  renderMagnifier(pool, event.clientX, event.clientY);
}

function poolAtPoint(clientX, clientY) {
  if (isPointInside(clientX, clientY, tensPool)) return tensPool;
  if (isPointInside(clientX, clientY, onesPool)) return onesPool;
  return null;
}

function renderMagnifier(pool, clientX, clientY) {
  if (!magnifierLens || !magnifierContent) return;

  const lensSize = magnifierLens.offsetWidth || 178;
  const radius = lensSize / 2;
  magnifierLens.style.left = `${Math.round(clientX - radius)}px`;
  magnifierLens.style.top = `${Math.round(clientY - radius)}px`;
  magnifierContent.innerHTML = "";

  const sourceRadius = radius / MAGNIFIER_SCALE + cssNumber("--dot-size", 28);
  const elements = pool.querySelectorAll(".dot:not(.dot-placeholder):not(.group-member), .dot-group");

  elements.forEach((element) => {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distance = Math.hypot(centerX - clientX, centerY - clientY);

    if (distance > sourceRadius + Math.max(rect.width, rect.height) / 2) return;

    const clone = element.cloneNode(true);
    clone.classList.add("magnifier-copy");
    clone.removeAttribute("id");
    clone.querySelectorAll("[id]").forEach((child) => child.removeAttribute("id"));
    clone.style.position = "absolute";
    clone.style.left = `${radius + (rect.left - clientX) * MAGNIFIER_SCALE}px`;
    clone.style.top = `${radius + (rect.top - clientY) * MAGNIFIER_SCALE}px`;
    clone.style.width = `${rect.width}px`;
    clone.style.height = `${rect.height}px`;
    clone.style.margin = "0";
    clone.style.transform = `scale(${MAGNIFIER_SCALE})`;
    clone.style.transformOrigin = "top left";
    magnifierContent.append(clone);
  });

  magnifierLens.classList.add("is-visible");
}

function setupAuth() {
  authTabButtons.forEach((button) => {
    button.addEventListener("click", () => switchAuthPanel(button.dataset.authTab));
  });

  registerForm.addEventListener("submit", registerUser);
  userLoginPanel.addEventListener("submit", loginUser);
  adminLoginForm.addEventListener("submit", loginAdmin);
  adminBackButton.addEventListener("click", () => switchAuthPanel("user"));
  adminLogoutButton.addEventListener("click", logoutAdmin);
  logoutButton.addEventListener("click", logoutUser);
  adminSearch.addEventListener("input", () => renderAdminDashboard());
  setupTextCasing();

  if (!FIREBASE_READY) {
    setAuthMessage(registerMessage, "Firebase belum dikonfigurasi. Data sementara disimpan dalam browser ini.");
  }

  restoreUserSession();
}

function setAdminDashboardMode(isDashboardMode) {
  authShell.classList.toggle("is-admin-view", isDashboardMode);
  authCard.classList.toggle("is-admin-view", isDashboardMode);
}

function switchAuthPanel(panelName) {
  authTabButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.authTab === panelName);
  });

  authPanels.forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.authPanel === panelName);
  });

  setAdminDashboardMode(false);

  if (panelName === "admin") {
    adminDashboard.hidden = true;
    adminLoginForm.hidden = false;
    adminSearch.value = "";
  }

  [registerMessage, userLoginMessage, adminLoginMessage].forEach((message) => {
    setAuthMessage(message, "");
  });
}

async function registerUser(event) {
  event.preventDefault();

  const fullName = normalizeUppercaseText(registerName.value);
  const institution = normalizeUppercaseText(registerInstitution.value);
  const email = normalizeEmail(registerEmail.value);
  const password = registerPassword.value;
  const confirmPassword = registerConfirmPassword.value;

  registerName.value = fullName;
  registerInstitution.value = institution;
  registerEmail.value = email;

  if (!fullName || !institution || !email || !password || !confirmPassword) {
    setAuthMessage(registerMessage, "Lengkapkan semua maklumat pendaftaran.");
    return;
  }

  if (!isValidEmail(email)) {
    setAuthMessage(registerMessage, "Alamat emel tidak sah.");
    return;
  }

  if (password.length < 6) {
    setAuthMessage(registerMessage, "Password mesti sekurang-kurangnya 6 aksara.");
    return;
  }

  if (password !== confirmPassword) {
    setAuthMessage(registerMessage, "Password dan sahkan password tidak sama.");
    return;
  }

  if (FIREBASE_READY) {
    try {
      setAuthMessage(registerMessage, "Mendaftar akaun...");
      const credential = await firebaseAuth.createUserWithEmailAndPassword(email, password);
      const nowIso = new Date().toISOString();

      await credential.user.updateProfile({ displayName: fullName }).catch(() => {});
      await firebaseDb.collection("users").doc(credential.user.uid).set({
        uid: credential.user.uid,
        fullName,
        institution,
        email,
        status: "pending",
        registeredAt: window.firebase.firestore.FieldValue.serverTimestamp(),
        registeredAtIso: nowIso,
        verifiedAt: null,
        verifiedAtIso: "",
        lastLoginAt: null,
        lastLoginAtIso: "",
        loginCount: 0,
      });
      await firebaseAuth.signOut();

      registerForm.reset();
      setAuthMessage(
        registerMessage,
        "Pendaftaran berjaya. Tunggu pentadbir sahkan akaun sebelum log in.",
        true
      );
      showRegistrationVerifyPopup();
      renderAdminDashboard();
    } catch (error) {
      setAuthMessage(registerMessage, getFirebaseErrorMessage(error));
    }
    return;
  }

  const users = loadUsers();
  if (users.some((user) => user.email === email)) {
    setAuthMessage(registerMessage, "Emel ini sudah didaftarkan. Sila log in.");
    return;
  }

  users.push({
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    fullName,
    institution,
    email,
    password,
    status: "pending",
    registeredAt: new Date().toISOString(),
    verifiedAt: "",
    lastLoginAt: "",
    loginCount: 0,
  });

  saveUsers(users);
  registerForm.reset();
  setAuthMessage(
    registerMessage,
    "Pendaftaran berjaya. Tunggu pentadbir sahkan akaun sebelum log in.",
    true
  );
  showRegistrationVerifyPopup();
  renderAdminDashboard();
}

async function loginUser(event) {
  event.preventDefault();

  const email = normalizeEmail(userEmail.value);
  const password = userPassword.value;
  userEmail.value = email;

  if (!email || !password) {
    setAuthMessage(userLoginMessage, "Masukkan emel dan password.");
    return;
  }

  if (FIREBASE_READY) {
    try {
      setAuthMessage(userLoginMessage, "Sedang log in...");
      const credential = await firebaseAuth.signInWithEmailAndPassword(email, password);
      const profile = await getFirebaseUserProfile(credential.user.uid);

      if (!profile) {
        await firebaseAuth.signOut();
        setAuthMessage(userLoginMessage, "Profil pengguna tidak dijumpai. Hubungi pentadbir.");
        return;
      }

      if (profile.status !== "verified") {
        await firebaseAuth.signOut();
        setAuthMessage(userLoginMessage, "Akaun belum disahkan oleh pentadbir.");
        return;
      }

      const nowIso = new Date().toISOString();
      await firebaseDb.collection("users").doc(credential.user.uid).update({
        lastLoginAt: window.firebase.firestore.FieldValue.serverTimestamp(),
        lastLoginAtIso: nowIso,
        loginCount: window.firebase.firestore.FieldValue.increment(1),
      });

      userLoginPanel.reset();
      setAuthMessage(userLoginMessage, "");
      showApp({
        ...profile,
        lastLoginAt: nowIso,
        loginCount: (profile.loginCount || 0) + 1,
      });
    } catch (error) {
      setAuthMessage(userLoginMessage, getFirebaseErrorMessage(error));
    }
    return;
  }

  const users = loadUsers();
  const userIndex = users.findIndex((user) => user.email === email && user.password === password);

  if (userIndex < 0) {
    setAuthMessage(userLoginMessage, "Emel atau password tidak tepat.");
    return;
  }

  if (users[userIndex].status !== "verified") {
    setAuthMessage(userLoginMessage, "Akaun belum disahkan oleh pentadbir.");
    return;
  }

  users[userIndex].lastLoginAt = new Date().toISOString();
  users[userIndex].loginCount = (users[userIndex].loginCount || 0) + 1;
  saveUsers(users);
  localStorage.setItem(SESSION_STORAGE_KEY, users[userIndex].email);
  userLoginPanel.reset();
  showApp(users[userIndex]);
}

async function loginAdmin(event) {
  event.preventDefault();

  const email = normalizeEmail(adminEmail.value);
  const password = adminPassword.value;
  adminEmail.value = email;

  if (!email || !password) {
    setAuthMessage(adminLoginMessage, "Masukkan emel dan password pentadbir.");
    return;
  }

  if (FIREBASE_READY) {
    try {
      setAuthMessage(adminLoginMessage, "Menyemak pentadbir...");
      const credential = await firebaseAuth.signInWithEmailAndPassword(email, password);
      const adminDoc = await firebaseDb.collection("admins").doc(credential.user.uid).get();

      if (!adminDoc.exists) {
        await firebaseAuth.signOut();
        setAuthMessage(adminLoginMessage, "Akaun ini belum ditetapkan sebagai pentadbir.");
        return;
      }

      setAuthMessage(adminLoginMessage, "");
      adminLoginForm.reset();
      adminLoginForm.hidden = true;
      adminDashboard.hidden = false;
      setAdminDashboardMode(true);
      renderAdminDashboard();
    } catch (error) {
      setAuthMessage(adminLoginMessage, getFirebaseErrorMessage(error));
    }
    return;
  }

  if (adminPassword.value !== ADMIN_PASSWORD) {
    setAuthMessage(adminLoginMessage, "Password pentadbir tidak tepat.");
    return;
  }

  setAuthMessage(adminLoginMessage, "");
  adminPassword.value = "";
  adminLoginForm.hidden = true;
  adminDashboard.hidden = false;
  setAdminDashboardMode(true);
  renderAdminDashboard();
}

async function logoutAdmin() {
  if (FIREBASE_READY && currentFirebaseUser) {
    await firebaseAuth.signOut().catch(() => {});
  }

  adminDashboard.hidden = true;
  adminLoginForm.hidden = false;
  adminSearch.value = "";
  setAdminDashboardMode(false);
  setAuthMessage(adminLoginMessage, "");
}

async function logoutUser() {
  localStorage.removeItem(SESSION_STORAGE_KEY);
  if (FIREBASE_READY && currentFirebaseUser) {
    await firebaseAuth.signOut().catch(() => {});
  }

  showAuth();
  switchAuthPanel("user");
}

async function restoreUserSession() {
  if (FIREBASE_READY) {
    const firebaseUser = await firebaseAuthReady;

    if (!firebaseUser) {
      showAuth();
      return;
    }

    const profile = await getFirebaseUserProfile(firebaseUser.uid).catch(() => null);
    if (profile && profile.status === "verified") {
      showApp(profile);
    } else {
      await firebaseAuth.signOut().catch(() => {});
      showAuth();
    }
    return;
  }

  const sessionEmail = localStorage.getItem(SESSION_STORAGE_KEY);
  const user = loadUsers().find((item) => item.email === sessionEmail && item.status === "verified");

  if (user) {
    showApp(user);
  } else {
    showAuth();
  }
}

function showApp(user) {
  authScreen.classList.add("is-hidden");
  appShell.classList.remove("is-hidden");
  sessionUserText.textContent = `${formatUppercaseDisplay(user.fullName)} • ${formatUppercaseDisplay(user.institution)}`;
  hideMagnifier();
  hideLoadingScreen();
}

function showAuth() {
  appShell.classList.add("is-hidden");
  authScreen.classList.remove("is-hidden");
  sessionUserText.textContent = "";
  setAdminDashboardMode(false);
  hideMagnifier();
  hideLoadingScreen();
}

function hideLoadingScreen() {
  if (!loadingScreen || loadingScreen.classList.contains("is-hidden")) return;

  const remainingTime = Math.max(0, 4000 - (Date.now() - loadingStartedAt));
  window.setTimeout(() => {
    loadingScreen.classList.add("is-hidden");
  }, remainingTime);
}

async function renderAdminDashboard() {
  if (adminDashboard.hidden) return;

  adminUsersList.innerHTML = "";
  const loading = document.createElement("p");
  loading.className = "admin-note";
  loading.textContent = "Memuatkan maklumat pengguna...";
  adminUsersList.append(loading);

  try {
    const users = FIREBASE_READY ? await loadFirebaseUsers() : loadUsers();
    const query = adminSearch.value.trim().toLowerCase();
    const filteredUsers = users.filter((user) => {
      const searchableText = [
        user.fullName,
        user.institution,
        user.email,
      ].join(" ").toLowerCase();

      return searchableText.includes(query);
    });
    const totalSessions = users.reduce((total, user) => total + Number(user.loginCount || 0), 0);
    const activeSevenDaysCount = users.filter((user) => isActiveWithinDays(user, 7)).length;

    adminTotalUsers.textContent = String(users.length);
    adminPendingUsers.textContent = String(totalSessions);
    adminVerifiedUsers.textContent = String(activeSevenDaysCount);
    adminUsersList.innerHTML = "";

    if (filteredUsers.length === 0) {
      const empty = document.createElement("p");
      empty.className = "admin-empty";
      empty.textContent = users.length === 0
        ? "Belum ada pendaftaran pengguna."
        : "Tiada pengguna sepadan dengan carian.";
      adminUsersList.append(empty);
      return;
    }

    const sortedUsers = filteredUsers
      .sort((first, second) => getDateTime(second.registeredAt) - getDateTime(first.registeredAt));

    adminUsersList.append(makeAdminUsersTable(sortedUsers));
  } catch (error) {
    adminUsersList.innerHTML = "";
    const errorTextElement = document.createElement("p");
    errorTextElement.className = "admin-empty";
    errorTextElement.textContent = getFirebaseErrorMessage(error);
    adminUsersList.append(errorTextElement);
  }
}

function makeAdminUsersTable(users) {
  const wrap = document.createElement("div");
  wrap.className = "admin-table-wrap";

  const table = document.createElement("table");
  table.className = "admin-table";

  const thead = document.createElement("thead");
  const headerRow = document.createElement("tr");
  [
    "Nama",
    "Institusi",
    "E-mel",
    "Kekerapan",
    "Penggunaan terakhir",
    "Soal selidik",
    "Status",
    "Tindakan",
  ].forEach((label) => {
    const th = document.createElement("th");
    th.scope = "col";
    th.textContent = label;
    headerRow.append(th);
  });
  thead.append(headerRow);

  const tbody = document.createElement("tbody");
  users.forEach((user) => tbody.append(makeAdminUserRow(user)));

  table.append(thead, tbody);
  wrap.append(table);
  return wrap;
}

function makeAdminUserRow(user) {
  const row = document.createElement("tr");

  const nameCell = document.createElement("td");
  const nameText = document.createElement("strong");
  nameText.className = "admin-name";
  nameText.textContent = formatUppercaseDisplay(user.fullName);
  nameCell.append(nameText);

  const institutionCell = document.createElement("td");
  institutionCell.className = "admin-muted";
  institutionCell.textContent = formatUppercaseDisplay(user.institution);

  const emailCell = document.createElement("td");
  emailCell.className = "admin-email";
  emailCell.textContent = formatEmailDisplay(user.email);

  const frequencyCell = document.createElement("td");
  const frequency = document.createElement("span");
  frequency.className = "admin-frequency";
  frequency.textContent = `${Number(user.loginCount || 0)} kali`;
  frequencyCell.append(frequency);

  const lastUsedCell = document.createElement("td");
  lastUsedCell.className = "admin-muted";
  lastUsedCell.textContent = user.lastLoginAt ? formatDate(user.lastLoginAt) : "Belum pernah";

  const surveyCell = document.createElement("td");
  const survey = document.createElement("span");
  survey.className = "admin-survey";
  survey.textContent = getSurveyLabel(user);
  surveyCell.append(survey);

  const statusCell = document.createElement("td");
  const status = document.createElement("span");
  status.className = `admin-status ${user.status === "verified" ? "is-verified" : "is-pending"}`;
  status.textContent = user.status === "verified" ? "Disahkan" : "Menunggu Pengesahan";
  statusCell.append(status);

  const actionCell = document.createElement("td");
  const actionButton = document.createElement("button");
  actionButton.type = "button";
  actionButton.className = `admin-action-button ${user.status === "verified" ? "is-danger" : "is-primary"}`;
  actionButton.textContent = user.status === "verified" ? "Nyahaktif" : "Sahkan";
  actionButton.addEventListener("click", () => toggleUserVerification(user.id));
  actionCell.append(actionButton);

  row.append(
    nameCell,
    institutionCell,
    emailCell,
    frequencyCell,
    lastUsedCell,
    surveyCell,
    statusCell,
    actionCell,
  );

  return row;
}

function getSurveyLabel(user) {
  const value = user.survey
    ?? user.surveyStatus
    ?? user.questionnaire
    ?? user.feedback
    ?? user.surveyCompleted
    ?? "";

  if (value === true) return "Selesai";
  if (value === false) return "Belum";

  return value ? String(value) : "-";
}

function isActiveWithinDays(user, days) {
  const lastLoginTime = getDateTime(user.lastLoginAt);
  if (!lastLoginTime) return false;

  return Date.now() - lastLoginTime <= days * 24 * 60 * 60 * 1000;
}

async function toggleUserVerification(userId) {
  if (FIREBASE_READY) {
    const userRef = firebaseDb.collection("users").doc(userId);
    const userDoc = await userRef.get();
    if (!userDoc.exists) return;

    const user = normalizeUserRecord(userDoc.id, userDoc.data());
    const nextStatus = user.status === "verified" ? "pending" : "verified";
    const nowIso = new Date().toISOString();

    await userRef.update({
      status: nextStatus,
      verifiedAt: nextStatus === "verified"
        ? window.firebase.firestore.FieldValue.serverTimestamp()
        : null,
      verifiedAtIso: nextStatus === "verified" ? nowIso : "",
    });
    renderAdminDashboard();
    return;
  }

  const users = loadUsers();
  const user = users.find((item) => item.id === userId);
  if (!user) return;

  user.status = user.status === "verified" ? "pending" : "verified";
  user.verifiedAt = user.status === "verified" ? new Date().toISOString() : "";
  saveUsers(users);
  renderAdminDashboard();
}

async function deleteUser(userId) {
  if (FIREBASE_READY) {
    const userDoc = await firebaseDb.collection("users").doc(userId).get();
    if (!userDoc.exists) return;

    const user = normalizeUserRecord(userDoc.id, userDoc.data());
    if (!window.confirm(`Padam rekod pendaftaran ${user.fullName}?`)) return;

    await firebaseDb.collection("users").doc(userId).delete();
    renderAdminDashboard();
    return;
  }

  const users = loadUsers();
  const user = users.find((item) => item.id === userId);
  if (!user || !window.confirm(`Padam pendaftaran ${user.fullName}?`)) return;

  saveUsers(users.filter((item) => item.id !== userId));
  renderAdminDashboard();
}

async function getFirebaseUserProfile(uid) {
  const userDoc = await firebaseDb.collection("users").doc(uid).get();
  return userDoc.exists ? normalizeUserRecord(userDoc.id, userDoc.data()) : null;
}

async function loadFirebaseUsers() {
  const snapshot = await firebaseDb.collection("users").orderBy("registeredAt", "desc").get();
  return snapshot.docs.map((userDoc) => normalizeUserRecord(userDoc.id, userDoc.data()));
}

function normalizeUserRecord(id, user) {
  return {
    id,
    uid: user.uid || id,
    fullName: user.fullName || "",
    institution: user.institution || "",
    email: user.email || "",
    status: user.status || "pending",
    registeredAt: user.registeredAt || user.registeredAtIso || "",
    verifiedAt: user.verifiedAt || user.verifiedAtIso || "",
    lastLoginAt: user.lastLoginAt || user.lastLoginAtIso || "",
    loginCount: Number(user.loginCount || 0),
    survey: user.survey ?? user.surveyStatus ?? user.questionnaire ?? user.feedback ?? user.surveyCompleted ?? "",
  };
}

function loadUsers() {
  try {
    const users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || "[]");
    return Array.isArray(users) ? users : [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
}

function normalizeEmail(email) {
  return email.trim().toLowerCase();
}

function normalizeUppercaseText(value) {
  return String(value || "").trim().replace(/\s+/g, " ").toLocaleUpperCase("ms-MY");
}

function formatUppercaseDisplay(value) {
  return normalizeUppercaseText(value) || "-";
}

function formatEmailDisplay(value) {
  return normalizeEmail(String(value || "")) || "-";
}

function setupTextCasing() {
  [registerName, registerInstitution].forEach((input) => {
    input.addEventListener("blur", () => {
      input.value = normalizeUppercaseText(input.value);
    });
  });

  [registerEmail, userEmail, adminEmail].forEach((input) => {
    input.addEventListener("blur", () => {
      input.value = normalizeEmail(input.value);
    });
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setAuthMessage(element, message, isSuccess = false) {
  element.textContent = message;
  element.classList.toggle("is-success", Boolean(message && isSuccess));
}

function showRegistrationVerifyPopup() {
  document.querySelector(".verify-popup")?.remove();

  const popup = document.createElement("div");
  popup.className = "verify-popup";
  popup.setAttribute("role", "dialog");
  popup.setAttribute("aria-modal", "true");
  popup.setAttribute("aria-label", "Pengesahan pendaftaran");
  popup.innerHTML = `
    <div class="verify-popup-card">
      <h2>Pendaftaran berjaya</h2>
      <p>Tekan butang Pengesahan untuk hubungi pentadbir melalui WhatsApp.</p>
      <div class="verify-popup-actions">
        <a class="verify-popup-button" href="${REGISTRATION_VERIFY_URL}" target="_blank" rel="noopener noreferrer">Pengesahan</a>
        <button class="verify-popup-close" type="button">Tutup</button>
      </div>
    </div>
  `;

  const closeButton = popup.querySelector(".verify-popup-close");
  closeButton.addEventListener("click", () => popup.remove());
  popup.addEventListener("click", (event) => {
    if (event.target === popup) popup.remove();
  });

  document.body.append(popup);
  closeButton.focus({ preventScroll: true });
}

function getFirebaseErrorMessage(error) {
  const code = error?.code || "";
  const message = error?.message || "";

  if (code.includes("email-already-in-use")) return "Emel ini sudah didaftarkan. Sila log in.";
  if (code.includes("invalid-email")) return "Alamat emel tidak sah.";
  if (code.includes("weak-password")) return "Password terlalu lemah. Gunakan sekurang-kurangnya 6 aksara.";
  if (code.includes("wrong-password") || code.includes("invalid-credential") || code.includes("user-not-found")) {
    return "Emel atau password tidak tepat.";
  }
  if (code.includes("permission-denied")) {
    return "Akses Firebase ditolak. Semak Firestore rules dan status pentadbir.";
  }
  if (code.includes("unauthorized-domain")) {
    return "Domain GitHub Pages belum dibenarkan. Tambah msaffuanj89.github.io di Authentication > Settings > Authorized domains.";
  }
  if (code.includes("operation-not-allowed")) {
    return "Email/Password belum diaktifkan di Firebase Authentication.";
  }
  if (code.includes("network-request-failed")) {
    return "Sambungan internet tidak stabil. Cuba semula selepas internet aktif.";
  }
  if (code.includes("invalid-api-key") || code.includes("app-not-authorized")) {
    return "Firebase config tidak sepadan dengan projek ini. Semak firebase-config.js.";
  }
  if (code.includes("api-key-not-valid")) {
    return "API key Firebase tidak sah. Salin semula apiKey daripada Firebase Project settings.";
  }

  return code
    ? `Ralat Firebase berlaku (${code}). ${message}`
    : `Ralat Firebase berlaku. ${message}`;
}

function getDateTime(value) {
  const date = normalizeDate(value);
  return date ? date.getTime() : 0;
}

function normalizeDate(value) {
  if (!value) return null;
  if (typeof value.toDate === "function") return value.toDate();
  if (typeof value.seconds === "number") return new Date(value.seconds * 1000);

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function formatDate(value) {
  const date = normalizeDate(value);
  if (!date) return "-";

  return new Intl.DateTimeFormat("ms-MY", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function canDropRegroupTen() {
  return state.phase === "tens"
    && state.tensGroups >= tensTarget()
    && tensRemainderValue() > 0
    && remainingRegroupableTens() > 0;
}

function makeSuitableRandomQuestion() {
  let dividend = 0;
  let divisor = 0;

  do {
    dividend = randomInt(1, 99);
    divisor = randomInt(2, 9);
  } while (dividend < divisor);

  dividendInput.value = String(dividend);
  divisorInput.value = String(divisor);
  errorText.textContent = "";
  hideMagnifier();
  setupQuestion(dividend, divisor);
}

[dividendInput, divisorInput].forEach((input) => {
  input.addEventListener("input", cleanNumericInput);
});

startButton.addEventListener("click", startFromInputs);
resetButton.addEventListener("click", resetState);
newQuestionButton.addEventListener("click", makeSuitableRandomQuestion);
languageToggleButton.addEventListener("click", () => {
  state.language = state.language === "bm" ? "en" : "bm";
  errorText.textContent = "";
  render();
});
regroupButton.addEventListener("click", () => regroupTens());
setupRegroupDropTarget();
setupMagnifier();
setupAuth();

setupQuestion(42, 3);
