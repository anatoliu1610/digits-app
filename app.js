const digitsEl = document.getElementById('digits');
const displayEl = document.getElementById('display');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const resultEl = document.getElementById('result');
const newQuizBtn = document.getElementById('newQuiz');

const titleEl = document.getElementById('title');
const tapTitleEl = document.getElementById('tapTitle');
const quizTitleEl = document.getElementById('quizTitle');
const langSelect = document.getElementById('langSelect');

const names = {
  en: ['zero','one','two','three','four','five','six','seven','eight','nine','ten'],
  ru: ['ноль','один','два','три','четыре','пять','шесть','семь','восемь','девять','десять'],
};

const ui = {
  en: {
    title: 'Learn Digits 1–10',
    tap: 'Tap a digit',
    quiz: 'Quiz',
    pressNew: 'Press “New quiz”',
    newQuiz: 'New quiz',
    find: (n) => `Find digit: ${n}`,
    correct: '✅ Correct!',
    tryAgain: (n) => `❌ Try again (answer: ${n})`,
    voice: 'en-US',
  },
  ru: {
    title: 'Учимся цифрам 1–10',
    tap: 'Нажми на цифру',
    quiz: 'Викторина',
    pressNew: 'Нажми «Новая викторина»',
    newQuiz: 'Новая викторина',
    find: (n) => `Найди цифру: ${n}`,
    correct: '✅ Правильно!',
    tryAgain: (n) => `❌ Попробуй ещё (ответ: ${n})`,
    voice: 'ru-RU',
  }
};

const colors = ['#fecaca','#fde68a','#bbf7d0','#bfdbfe','#e9d5ff','#fbcfe8','#a7f3d0','#ddd6fe','#fed7aa','#bae6fd'];

let lang = (localStorage.getItem('digits_lang') || (navigator.language || '').toLowerCase().startsWith('ru') ? 'ru' : 'en');

function speak(n){
  if (!window.speechSynthesis) return;
  const u = new SpeechSynthesisUtterance(names[lang][n]);
  u.lang = ui[lang].voice;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}

function applyLang(){
  localStorage.setItem('digits_lang', lang);
  langSelect.value = lang;
  titleEl.textContent = ui[lang].title;
  tapTitleEl.textContent = ui[lang].tap;
  quizTitleEl.textContent = ui[lang].quiz;
  newQuizBtn.textContent = ui[lang].newQuiz;
  if (!correct) questionEl.textContent = ui[lang].pressNew;
}


for (let n = 1; n <= 10; n++) {
  const b = document.createElement('button');
  b.className = 'btn';
  b.textContent = n;
  b.style.background = colors[(n - 1) % colors.length];
  b.onclick = () => { displayEl.textContent = n; speak(n); };
  digitsEl.appendChild(b);
}

let correct = null;
function shuffle(a){ return a.sort(() => Math.random() - 0.5); }
function newQuiz(){
  resultEl.textContent = '';
  correct = Math.floor(Math.random() * 10) + 1;
  questionEl.textContent = ui[lang].find(correct);
  speak(correct);

  const pool = new Set([correct]);
  while (pool.size < 3) pool.add(Math.floor(Math.random() * 10) + 1);
  const opts = shuffle([...pool]);

  optionsEl.innerHTML = '';
  opts.forEach(n => {
    const b = document.createElement('button');
    b.className = 'btn';
    b.textContent = n;
    b.onclick = () => {
      const ok = n === correct;
      resultEl.textContent = ok ? ui[lang].correct : ui[lang].tryAgain(correct);
      resultEl.style.color = ok ? '#166534' : '#991b1b';
      displayEl.textContent = n;
      speak(n);
    };
    optionsEl.appendChild(b);
  });
}

langSelect.addEventListener('change', () => {
  lang = langSelect.value;
  applyLang();
  if (correct) questionEl.textContent = ui[lang].find(correct);
});

applyLang();
newQuizBtn.onclick = newQuiz;
