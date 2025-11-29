// script.js — Dark Neon QuizApp
// -----------------------------

// ---------- Category backgrounds & icons (Unsplash) ----------
const categoryBackgrounds = {
  tech: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80",
  cse: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=1400&q=80",
  programming: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1400&q=80",
  gk: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=1400&q=80",
  aptitude: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80",
  architecture: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1400&q=80",
  reasoning: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1400&q=80",
  ai: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=80",
  webdev: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=1400&q=80",
  web3: "https://images.unsplash.com/photo-1643029950351-9f5d45bdb2dd?auto=format&fit=crop&w=1400&q=80",
};

// For category card icons (smaller preview images)
const categoryIcons = {
  tech: "https://source.unsplash.com/64x64/?technology",
  cse: "https://source.unsplash.com/64x64/?computer",
  programming: "https://source.unsplash.com/64x64/?code",
  gk: "https://source.unsplash.com/64x64/?globe",
  aptitude: "https://source.unsplash.com/64x64/?math",
  architecture: "https://source.unsplash.com/64x64/?architecture",
  reasoning: "https://source.unsplash.com/64x64/?puzzle",
  ai: "https://source.unsplash.com/64x64/?artificial-intelligence",
  webdev: "https://source.unsplash.com/64x64/?web-development",
  web3: "https://source.unsplash.com/64x64/?blockchain",
};

// ---------- DOM references ----------
const navAuthBtn = document.getElementById('navAuthBtn');
const categoryCards = document.getElementById('categoryCards');
const categorySelect = document.getElementById('categorySelect');
const startBtn = document.getElementById('startBtn');
const numQSelect = document.getElementById('numQ');
const shuffleToggle = document.getElementById('shuffleToggle');

const loginScreen = document.getElementById('loginScreen');
const startScreen = document.getElementById('startScreen');
const quizScreen = document.getElementById('quizScreen');
const resultScreen = document.getElementById('resultScreen');

const userNameInput = document.getElementById('userName');
const userEmailInput = document.getElementById('userEmail');
const loginBtn = document.getElementById('loginBtn');
const skipLoginBtn = document.getElementById('skipLoginBtn');

const questionText = document.getElementById('questionText');
const optionsBox = document.getElementById('optionsBox');
const explanationEl = document.getElementById('explanation');
const progressText = document.getElementById('progressText');
const progressFill = document.getElementById('progressFill');
const timerText = document.getElementById('timerText');
const miniWelcome = document.getElementById('miniWelcome');

const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const themeToggle = document.getElementById('themeToggle');

const leaderboardList = document.getElementById('leaderboardList');
const scoreText = document.getElementById('scoreText');
const totalText = document.getElementById('totalText');
const earnedXP = document.getElementById('earnedXP');

const ctaGetStarted = document.getElementById('ctaGetStarted');
const ctaHow = document.getElementById('ctaHow');
const howModal = document.getElementById('howModal');
const closeHow = document.getElementById('closeHow');

// ---------- App state ----------
let currentUser = null;
let selectedCategory = null;
let questions = [];
let currentQuestionIndex = 0;
let score = 0;
let timer = null;
let timeLeft = 30;

// ---------- Initialization ----------
function init() {
  populateCategories();
  wireNavLinks();
  wireAuth();
  wireStartScreen();
  wireQuizControls();
  loadUserFromStorage();
  showHome();
  renderLeaderboard();
}

// ---------- Populate category cards and select ----------
function populateCategories() {
  const keys = Object.keys(QUESTIONS);
  categoryCards.innerHTML = '';
  categorySelect.innerHTML = '';

  keys.forEach(cat => {
    // Card
    const div = document.createElement('div');
    div.className = 'category-card';
    div.dataset.category = cat;
    div.innerHTML = `<img src="${categoryIcons[cat]}" alt="${cat}"><span>${cat.toUpperCase()}</span>`;
    // hover glow
    div.addEventListener('mouseover', () => div.style.boxShadow = '0 0 20px #0ff, 0 0 40px #0ff50');
    div.addEventListener('mouseout', () => div.style.boxShadow = '0 0 0 rgba(0,0,0,0)');
    // click
    div.addEventListener('click', () => {
      showStartScreen();
      categorySelect.value = cat;
      applyCategoryBackground(cat);
    });
    categoryCards.appendChild(div);

    // Select option
    const opt = document.createElement('option');
    opt.value = cat;
    opt.textContent = cat.toUpperCase();
    categorySelect.appendChild(opt);
  });
}

// ---------- Nav links ----------
function wireNavLinks() {
  document.querySelectorAll('[data-action]').forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const action = a.dataset.action;
      if(action==='home') showHome();
      if(action==='start') showStartScreen();
      if(action==='leaderboard') showLeaderboardScreen();
    });
  });
}

// ---------- Auth ----------
function wireAuth() {
  navAuthBtn.addEventListener('click', toggleLogin);
  loginBtn.addEventListener('click', handleLogin);
  skipLoginBtn.addEventListener('click', () => {
    currentUser = { name: 'Guest' };
    localStorage.setItem('qp_user', JSON.stringify(currentUser));
    showStartScreen();
  });
}

// ---------- Start Screen ----------
function wireStartScreen() {
  ctaGetStarted.addEventListener('click', () => showStartScreen());
  ctaHow.addEventListener('click', () => howModal.classList.remove('hidden'));
  closeHow.addEventListener('click', () => howModal.classList.add('hidden'));
  startBtn.addEventListener('click', startQuiz);

  categorySelect.onchange = () => applyCategoryBackground(categorySelect.value);
}

// ---------- Quiz Controls ----------
function wireQuizControls() {
  prevBtn.addEventListener('click', onPrev);
  nextBtn.addEventListener('click', onNext);
  themeToggle.addEventListener('click', toggleTheme);

  playAgainBtn.addEventListener('click', () => showStartScreen());
  clearLbBtn.addEventListener('click', () => {
    localStorage.removeItem('qp_leaderboard');
    renderLeaderboard();
  });
}

// ---------- UI Screens ----------
function hideAllScreens() {
  [loginScreen, startScreen, quizScreen, resultScreen, howModal].forEach(el => el.classList.add('hidden'));
}

function showHome() {
  hideAllScreens();
  document.getElementById('hero').classList.remove('hidden');
  applyCategoryBackground(null);
}

function showStartScreen() {
  hideAllScreens();
  document.getElementById('hero').classList.add('hidden');
  startScreen.classList.remove('hidden');
  document.getElementById('welcomeUser').textContent = `Signed in as — ${currentUser?.name || 'Guest'}`;
  if(!categorySelect.value) categorySelect.value = Object.keys(QUESTIONS)[0];
  applyCategoryBackground(categorySelect.value);
}

function showLoginScreen() {
  hideAllScreens();
  document.getElementById('hero').classList.add('hidden');
  loginScreen.classList.remove('hidden');
}

function showQuizScreen() {
  hideAllScreens();
  document.getElementById('hero').classList.add('hidden');
  quizScreen.classList.remove('hidden');
}

function showResultScreen() {
  hideAllScreens();
  resultScreen.classList.remove('hidden');
}

// ---------- User / Auth ----------
function toggleLogin() {
  const stored = localStorage.getItem('qp_user');
  if(stored) {
    if(confirm('Sign out?')) {
      localStorage.removeItem('qp_user');
      currentUser = null;
      navAuthBtn.textContent = 'Login';
      showHome();
    }
  } else showLoginScreen();
}

function handleLogin() {
  const name = userNameInput.value.trim() || 'Guest';
  const email = userEmailInput.value.trim() || '';
  currentUser = { name,email,created:Date.now() };
  localStorage.setItem('qp_user', JSON.stringify(currentUser));
  navAuthBtn.textContent = 'Sign out';
  showStartScreen();
}

function loadUserFromStorage() {
  const stored = localStorage.getItem('qp_user');
  if(stored) {
    currentUser = JSON.parse(stored);
    navAuthBtn.textContent = 'Sign out';
  } else {
    currentUser = null;
    navAuthBtn.textContent = 'Login';
  }
}

// ---------- Background handling ----------
function applyCategoryBackground(cat) {
  if(!cat) {
    document.body.style.backgroundImage = '';
    document.body.removeAttribute('data-bg');
    return;
  }
  const url = categoryBackgrounds[cat];
  if(!url) return;
  document.body.style.backgroundImage = `linear-gradient(135deg, rgba(7,7,10,0.25), rgba(13,18,32,0.25)), url('${url}')`;
  document.body.style.backgroundSize = 'cover';
  document.body.style.backgroundPosition = 'center center';
  document.body.setAttribute('data-bg','true');
}

// ---------- Quiz flow ----------
function startQuiz() {
  selectedCategory = categorySelect.value || Object.keys(QUESTIONS)[0];
  const totalQ = parseInt(numQSelect.value,10)||10;
  const shuffle = !!shuffleToggle.checked;

  let catQuestions = QUESTIONS[selectedCategory];
  if(!Array.isArray(catQuestions)||catQuestions.length===0){alert('Questions not available');return;}

  questions = catQuestions.slice();
  if(shuffle){
    for(let i=questions.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [questions[i],questions[j]]=[questions[j],questions[i]];
    }
  }
  if(totalQ<questions.length) questions = questions.slice(0,totalQ);

  currentQuestionIndex=0;
  score=0;
  showQuizScreen();
  applyCategoryBackground(selectedCategory);
  renderQuestion();
}

// ---------- Render Question ----------
function renderQuestion(){
  clearTimer();
  timeLeft=30;updateTimerText();
  const q = questions[currentQuestionIndex];
  if(!q) return;

  questionText.textContent = q.question;
  optionsBox.innerHTML = '';
  q.options.forEach((opt,idx)=>{
    const btn=document.createElement('button');
    btn.className='option-btn';
    btn.type='button';
    btn.textContent=opt;
    btn.addEventListener('click',()=>selectAnswer(idx));
    optionsBox.appendChild(btn);
  });

  explanationEl.textContent='';
  nextBtn.style.display='none';
  prevBtn.style.display=currentQuestionIndex>0?'inline-block':'none';
  progressText.textContent=`Question ${currentQuestionIndex+1}/${questions.length}`;
  const percent=Math.round(((currentQuestionIndex)/questions.length)*100);
  progressFill.style.width=`${percent}%`;

  timer=setInterval(()=>{
    timeLeft--;
    updateTimerText();
    if(timeLeft<=0){
      clearTimer();
      revealAnswers(null);
      showExplanation(null);
    }
  },1000);
}

function updateTimerText(){timerText.textContent=`${timeLeft}s`}
function clearTimer(){if(timer){clearInterval(timer);timer=null}}
function selectAnswer(selectedIdx){
  clearTimer();
  const q=questions[currentQuestionIndex];
  if(selectedIdx===q.answer) score++;
  revealAnswers(selectedIdx);
  showExplanation(selectedIdx);
}

function revealAnswers(selectedIdx){
  const q=questions[currentQuestionIndex];
  const buttons=optionsBox.querySelectorAll('button');
  buttons.forEach((btn,idx)=>{
    btn.disabled=true;
    if(idx===q.answer) btn.classList.add('option-correct');
    else if(idx===selectedIdx) btn.classList.add('option-wrong');
  });
}

function showExplanation(selectedIdx){
  const q=questions[currentQuestionIndex];
  explanationEl.textContent=`Answer: ${q.options[q.answer]} — ${q.explanation||''}`;
  nextBtn.style.display='inline-block';
}

function onNext(){
  currentQuestionIndex++;
  if(currentQuestionIndex<questions.length) renderQuestion();
  else finishQuiz();
}

function onPrev(){
  if(currentQuestionIndex>0){currentQuestionIndex--;renderQuestion();}
}

// ---------- Finish ----------
function finishQuiz(){
  clearTimer();
  scoreText.textContent=score;
  totalText.textContent=questions.length;
  earnedXP.textContent=score*10;
  saveToLeaderboard({
    name:currentUser?.name||'Guest',
    category:selectedCategory,
    score, total:questions.length,
    date:new Date().toISOString()
  });
  renderLeaderboard();
  showResultScreen();
  if(score>0) confetti({particleCount:80,spread:60,origin:{y:0.2}});
}

// ---------- Leaderboard ----------
function saveToLeaderboard(entry){
  const raw=localStorage.getItem('qp_leaderboard');
  const arr=raw?JSON.parse(raw):[];
  arr.unshift(entry);
  localStorage.setItem('qp_leaderboard',JSON.stringify(arr.slice(0,50)));
}

function renderLeaderboard(){
  const raw=localStorage.getItem('qp_leaderboard');
  const arr=raw?JSON.parse(raw):[];
  leaderboardList.innerHTML='';
  if(arr.length===0){leaderboardList.innerHTML='<li class="muted">No scores yet.</li>';return;}
  arr.forEach(item=>{
    const li=document.createElement('li');
    li.innerHTML=`<strong>${escapeHtml(item.name)}</strong> — ${escapeHtml(item.category)} — ${item.score}/${item.total} <span class="muted">(${new Date(item.date).toLocaleString()})</span>`;
    leaderboardList.appendChild(li);
  });
}

// ---------- Utils ----------
function escapeHtml(str){if(!str) return '';return String(str).replace(/[&<>"'`=\/]/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','/':'&#x2F;','=':'&#x3D;','`':'&#x60;'})[s]);}
function toggleTheme(){document.body.classList.toggle('dark-mode');document.body.style.filter=document.body.classList.contains('dark-mode')?'':'brightness(1.06)';}

// ---------- Start ----------
window.addEventListener('DOMContentLoaded', init);
