const digitsEl = document.getElementById('digits');
const displayEl = document.getElementById('display');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const resultEl = document.getElementById('result');
const newQuizBtn = document.getElementById('newQuiz');

const names = ['zero','one','two','three','four','five','six','seven','eight','nine','ten'];
const colors = ['#fecaca','#fde68a','#bbf7d0','#bfdbfe','#e9d5ff','#fbcfe8','#a7f3d0','#ddd6fe','#fed7aa','#bae6fd'];

function speak(n){
  if (!window.speechSynthesis) return;
  const u = new SpeechSynthesisUtterance(names[n]);
  u.lang = 'en-US';
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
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
  questionEl.textContent = `Find digit: ${correct}`;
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
      resultEl.textContent = ok ? '✅ Correct!' : `❌ Try again (answer: ${correct})`;
      resultEl.style.color = ok ? '#166534' : '#991b1b';
      displayEl.textContent = n;
      speak(n);
    };
    optionsEl.appendChild(b);
  });
}

newQuizBtn.onclick = newQuiz;
