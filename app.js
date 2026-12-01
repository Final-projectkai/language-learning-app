const vocabulary = [
  { vietnamese: 'Xin chào', english: 'Hello', pronunciation: 'sin chow', exampleVi: 'Xin chào, tôi tên là Lan.', exampleEn: 'Hello, my name is Lan.', category: 'Greetings' },
  { vietnamese: 'Cảm ơn', english: 'Thank you', pronunciation: 'kahm uhn', exampleVi: 'Cảm ơn bạn đã giúp tôi.', exampleEn: 'Thank you for helping me.', category: 'Greetings' },
  { vietnamese: 'Tạm biệt', english: 'Goodbye', pronunciation: 'tahm byet', exampleVi: 'Tạm biệt, hẹn gặp lại!', exampleEn: 'Goodbye, see you again!', category: 'Greetings' },
  { vietnamese: 'Vâng', english: 'Yes', pronunciation: 'vuhng', exampleVi: 'Vâng, tôi hiểu.', exampleEn: 'Yes, I understand.', category: 'Basics' },
  { vietnamese: 'Không', english: 'No', pronunciation: 'khawng', exampleVi: 'Không, cảm ơn.', exampleEn: 'No, thank you.', category: 'Basics' },
  { vietnamese: 'Xin lỗi', english: 'Sorry / Excuse me', pronunciation: 'sin loy', exampleVi: 'Xin lỗi, tôi đến muộn.', exampleEn: 'Sorry, I am late.', category: 'Basics' },
  { vietnamese: 'Nước', english: 'Water', pronunciation: 'nuh-uhk', exampleVi: 'Tôi uống nước.', exampleEn: 'I drink water.', category: 'Food & drink' },
  { vietnamese: 'Cà phê', english: 'Coffee', pronunciation: 'kah feh', exampleVi: 'Tôi uống cà phê.', exampleEn: 'I drink coffee.', category: 'Food & drink' },
  { vietnamese: 'Ngon', english: 'Delicious', pronunciation: 'ngawn', exampleVi: 'Phở rất ngon.', exampleEn: 'Phở is delicious.', category: 'Food & drink' },
  { vietnamese: 'Ở đâu?', english: 'Where is it?', pronunciation: 'uh dow', exampleVi: 'Nhà ga ở đâu?', exampleEn: 'Where is the train station?', category: 'Getting around' },
  { vietnamese: 'Bao nhiêu?', english: 'How much?', pronunciation: 'bow nyew', exampleVi: 'Cái này bao nhiêu tiền?', exampleEn: 'How much is this?', category: 'Getting around' },
  { vietnamese: 'Giúp tôi', english: 'Help me', pronunciation: 'yoop toy', exampleVi: 'Bạn có thể giúp tôi không?', exampleEn: 'Can you help me?', category: 'Getting around' }
];

const lessons = [
  {
    id: 'greetings', title: 'Greetings', description: 'Say hello and goodbye in a friendly, simple way.',
    words: [
      { vietnamese: 'Xin chào', english: 'Hello', pronunciation: 'sin chow', exampleVi: 'Xin chào, tôi tên là Lan.', exampleEn: 'Hello, my name is Lan.' },
      { vietnamese: 'Tạm biệt', english: 'Goodbye', pronunciation: 'tahm byet', exampleVi: 'Tạm biệt, hẹn gặp lại!', exampleEn: 'Goodbye, see you again!' }
    ]
  },
  {
    id: 'introductions', title: 'Introductions', description: 'Share your name and ask someone else’s.',
    words: [
      { vietnamese: 'Tôi tên là...', english: 'My name is...', pronunciation: 'toy ten la', exampleVi: 'Tôi tên là Anna.', exampleEn: 'My name is Anna.' },
      { vietnamese: 'Bạn tên là gì?', english: 'What is your name?', pronunciation: 'ban ten la zee', exampleVi: 'Xin chào, bạn tên là gì?', exampleEn: 'Hello, what is your name?' }
    ]
  },
  {
    id: 'numbers', title: 'Numbers', description: 'Count from one to ten. Try saying each number out loud.',
    words: [
      { vietnamese: 'Một', english: 'One (1)', pronunciation: 'moht', exampleVi: 'Tôi có một quả cam.', exampleEn: 'I have one orange.' },
      { vietnamese: 'Hai', english: 'Two (2)', pronunciation: 'high', exampleVi: 'Tôi có hai quyển sách.', exampleEn: 'I have two books.' },
      { vietnamese: 'Ba', english: 'Three (3)', pronunciation: 'bah', exampleVi: 'Có ba người ở đây.', exampleEn: 'There are three people here.' },
      { vietnamese: 'Bốn', english: 'Four (4)', pronunciation: 'bohn', exampleVi: 'Có bốn cái ghế.', exampleEn: 'There are four chairs.' },
      { vietnamese: 'Năm', english: 'Five (5)', pronunciation: 'nahm', exampleVi: 'Tôi có năm quả táo.', exampleEn: 'I have five apples.' },
      { vietnamese: 'Sáu', english: 'Six (6)', pronunciation: 'sow', exampleVi: 'Có sáu cái bàn.', exampleEn: 'There are six tables.' },
      { vietnamese: 'Bảy', english: 'Seven (7)', pronunciation: 'buy', exampleVi: 'Một tuần có bảy ngày.', exampleEn: 'A week has seven days.' },
      { vietnamese: 'Tám', english: 'Eight (8)', pronunciation: 'tahm', exampleVi: 'Bây giờ là tám giờ.', exampleEn: 'It is eight o’clock now.' },
      { vietnamese: 'Chín', english: 'Nine (9)', pronunciation: 'cheen', exampleVi: 'Có chín quả cam.', exampleEn: 'There are nine oranges.' },
      { vietnamese: 'Mười', english: 'Ten (10)', pronunciation: 'muh-ee', exampleVi: 'Tôi đếm đến mười.', exampleEn: 'I count to ten.' }
    ]
  },
  {
    id: 'food', title: 'Food', description: 'Recognize a few familiar Vietnamese foods.',
    words: [
      { vietnamese: 'Cơm', english: 'Rice / a meal', pronunciation: 'kuhm', exampleVi: 'Tôi ăn cơm.', exampleEn: 'I eat rice.' },
      { vietnamese: 'Phở', english: 'Vietnamese noodle soup', pronunciation: 'fuh', exampleVi: 'Tôi thích ăn phở.', exampleEn: 'I like eating phở.' },
      { vietnamese: 'Bánh mì', english: 'Vietnamese baguette sandwich', pronunciation: 'bahn mee', exampleVi: 'Tôi ăn bánh mì.', exampleEn: 'I eat bánh mì.' }
    ]
  },
  {
    id: 'family', title: 'Family', description: 'Learn common family words. These can also be used respectfully to address people.',
    words: [
      { vietnamese: 'Bố', english: 'Father / dad', pronunciation: 'boh', exampleVi: 'Bố tôi ở nhà.', exampleEn: 'My dad is at home.' },
      { vietnamese: 'Mẹ', english: 'Mother / mom', pronunciation: 'meh', exampleVi: 'Mẹ tôi nấu cơm.', exampleEn: 'My mom cooks rice.' },
      { vietnamese: 'Anh', english: 'Older brother', pronunciation: 'ahn', exampleVi: 'Anh tôi tên là Nam.', exampleEn: 'My older brother’s name is Nam.' },
      { vietnamese: 'Chị', english: 'Older sister', pronunciation: 'chee', exampleVi: 'Chị tôi tên là Lan.', exampleEn: 'My older sister’s name is Lan.' }
    ]
  },
  {
    id: 'expressions', title: 'Everyday expressions', description: 'Use these polite phrases in everyday situations.',
    words: [
      { vietnamese: 'Cảm ơn', english: 'Thank you', pronunciation: 'kahm uhn', exampleVi: 'Cảm ơn bạn đã giúp tôi.', exampleEn: 'Thank you for helping me.' },
      { vietnamese: 'Xin lỗi', english: 'Sorry / excuse me', pronunciation: 'sin loy', exampleVi: 'Xin lỗi, tôi đến muộn.', exampleEn: 'Sorry, I am late.' },
      { vietnamese: 'Không sao', english: 'It’s okay / no problem', pronunciation: 'khawng sow', exampleVi: 'Không sao, tôi có thời gian.', exampleEn: 'No problem, I have time.' }
    ]
  }
];

lessons.forEach((lesson) => {
  lesson.words.forEach((word) => {
    if (!vocabulary.some((item) => item.vietnamese === word.vietnamese)) {
      vocabulary.push({ ...word, category: lesson.title });
    }
  });
});

const conversations = [
  {
    title: 'Meeting someone', setting: 'A friendly hello',
    lines: [
      { speaker: 'Linh', vi: 'Xin chào! Bạn tên là gì?', pronunciation: 'sin chow! ban ten la zee?', en: 'Hello! What is your name?' },
      { speaker: 'Alex', vi: 'Mình tên là Alex. Còn bạn?', pronunciation: 'mee-ng ten la Alex. kawn ban?', en: 'My name is Alex. And you?' },
      { speaker: 'Linh', vi: 'Mình tên là Linh. Rất vui được gặp bạn!', pronunciation: 'min ten la Linh. zut voy duhk gap ban!', en: 'My name is Linh. Nice to meet you!' }
    ]
  },
  {
    title: 'At a café', setting: 'Ordering a drink',
    lines: [
      { speaker: 'Alex', vi: 'Cho tôi một ly cà phê, làm ơn.', pronunciation: 'cho toy moht lee kah feh, lam uhn.', en: 'One coffee, please.' },
      { speaker: 'Linh', vi: 'Bạn muốn cà phê nóng hay đá?', pronunciation: 'ban moon kah feh nong high da?', en: 'Would you like hot or iced coffee?' },
      { speaker: 'Alex', vi: 'Cà phê đá, cảm ơn!', pronunciation: 'kah feh da, kahm uhn!', en: 'Iced coffee, thank you!' }
    ]
  },
  {
    title: 'Finding your way', setting: 'Asking for directions',
    lines: [
      { speaker: 'Alex', vi: 'Xin lỗi, nhà ga ở đâu?', pronunciation: 'sin loy, nya ga uh dow?', en: 'Excuse me, where is the train station?' },
      { speaker: 'Linh', vi: 'Ở đằng kia, bên trái.', pronunciation: 'uh dang kee-ah, ben chai.', en: 'Over there, on the left.' },
      { speaker: 'Alex', vi: 'Cảm ơn bạn nhiều!', pronunciation: 'kahm uhn ban nyew!', en: 'Thank you so much!' }
    ]
  }
];

const STORAGE_KEY = 'xin-chao-progress-v1';
const defaultProgress = { known: [], quizzes: 0, bestScore: null, streak: 0, lastPractice: null };
let cardIndex = 0;
let quizQuestions = [];
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;
let toastTimer;
let offlineTts = null;
let offlineTtsPromise = null;
let speechAudioContext = null;
let activeAudioSource = null;
let activeSpeechResolve = null;
let speechRequestId = 0;
let progress = loadProgress();

function emptyProgress() {
  return { ...defaultProgress, known: [] };
}

function loadProgress() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === null) return emptyProgress();
    const saved = JSON.parse(stored);
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) {
      showToast('Saved progress was invalid and has been reset.');
      return emptyProgress();
    }
    return {
      known: Array.isArray(saved.known)
        ? [...new Set(saved.known.filter((index) => Number.isInteger(index) && index >= 0 && index < vocabulary.length))]
        : [],
      quizzes: Number.isSafeInteger(saved.quizzes) && saved.quizzes >= 0 ? saved.quizzes : 0,
      bestScore: Number.isInteger(saved.bestScore) && saved.bestScore >= 0 && saved.bestScore <= 5 ? saved.bestScore : null,
      streak: Number.isSafeInteger(saved.streak) && saved.streak >= 0 ? saved.streak : 0,
      lastPractice: isDateKey(saved.lastPractice) ? saved.lastPractice : null
    };
  } catch (error) {
    showToast('Saved progress could not be loaded. Starting fresh.');
    return emptyProgress();
  }
}

function isDateKey(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (error) {
    showToast('Progress could not be saved in this browser.');
  }
  updateProgress();
}

function practiceToday() {
  const today = dateKey(new Date());
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  if (progress.lastPractice !== today) {
    progress.streak = progress.lastPractice === dateKey(yesterday) ? progress.streak + 1 : 1;
    progress.lastPractice = today;
  }
  saveProgress();
}

function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function showToast(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2200);
}

function renderVocabulary() {
  const list = document.querySelector('#word-list');
  list.innerHTML = vocabulary.slice(0, 8).map((word, index) => `
    <article class="word-card">
      <div class="word-card-top"><span class="category">${word.category}</span><button class="sound-button" data-speak="${index}" aria-label="Hear ${word.vietnamese}">▶</button></div>
      <h3>${word.vietnamese}</h3><p>${word.english}</p><p class="pronunciation">Sounds like: ${word.pronunciation}</p>
    </article>
  `).join('');
}

function renderLessons() {
  document.querySelector('#lesson-list').innerHTML = lessons.map((lesson, index) => `
    <section class="lesson-topic" id="topic-${lesson.id}" aria-labelledby="topic-${lesson.id}-title">
      <div class="lesson-topic-heading">
        <span class="topic-index">${String(index + 1).padStart(2, '0')}</span>
        <div><h2 id="topic-${lesson.id}-title">${lesson.title}</h2><p>${lesson.description}</p></div>
        <span class="topic-count">${lesson.words.length} ${lesson.words.length === 1 ? 'phrase' : 'words'}</span>
      </div>
      <div class="lesson-word-grid">${lesson.words.map((word) => `
        <article class="lesson-word">
          <div class="lesson-word-heading"><div><h3>${word.vietnamese}</h3><span class="lesson-meaning">${word.english}</span></div>
            <button class="sound-button" data-speak-text="${word.vietnamese}" aria-label="Hear ${word.vietnamese}">▶</button>
          </div>
          <p class="lesson-pronunciation">Sounds like: <span>${word.pronunciation}</span></p>
          <div class="example-sentence"><span>EXAMPLE</span><strong>${word.exampleVi}</strong><p>${word.exampleEn}</p></div>
        </article>
      `).join('')}</div>
    </section>
  `).join('');
}

function renderConversations() {
  document.querySelector('#conversation-list').innerHTML = conversations.map((conversation) => `
    <article class="conversation-card">
      <div class="conversation-title"><h2>${conversation.title}</h2><span>${conversation.setting}</span></div>
      ${conversation.lines.map((line) => `
        <div class="dialogue-line">
          <span class="speaker">${line.speaker}</span>
          <div class="dialogue-copy"><strong>${line.vi}</strong><p>${line.en}</p><small>Sounds like: ${line.pronunciation}</small></div>
          <button class="sound-button" data-speak-text="${line.vi}" aria-label="Hear ${line.vi}">▶</button>
        </div>
      `).join('')}
    </article>
  `).join('');
}

function updateProgress() {
  const learned = progress.known.length;
  const percent = Math.round((learned / vocabulary.length) * 100);
  document.querySelector('#home-learned-label').textContent = `${learned} of ${vocabulary.length} words`;
  document.querySelector('#home-learned-meter').style.width = `${percent}%`;
  document.querySelector('#home-stat-learned').textContent = learned;
  document.querySelector('#home-stat-quizzes').textContent = progress.quizzes;
  document.querySelector('#home-stat-best').textContent = progress.bestScore === null ? '—' : `${progress.bestScore}/5`;
  document.querySelector('#learned-label').textContent = `${learned} of ${vocabulary.length}`;
  document.querySelector('#learned-meter').style.width = `${percent}%`;
  document.querySelector('#stat-learned').textContent = learned;
  document.querySelector('#stat-quizzes').textContent = progress.quizzes;
  document.querySelector('#stat-best').textContent = progress.bestScore === null ? '—' : `${progress.bestScore}/5`;
  const streakLabel = progress.streak === 0 ? 'Start a streak' : progress.streak === 1 ? '1 day streak' : `${progress.streak}-day streak`;
  document.querySelector('#streak-count').textContent = streakLabel;
  const note = learned === vocabulary.length
    ? 'Amazing work — you have practiced every word in this set!'
    : learned > 0
      ? `${vocabulary.length - learned} more ${vocabulary.length - learned === 1 ? 'word' : 'words'} to explore. Keep going!`
      : 'Practice a few flashcards to get started. You’ve got this!';
  document.querySelector('#progress-note').textContent = note;
}

function showView(name) {
  const lessonId = name.startsWith('lesson-') ? name.slice('lesson-'.length) : null;
  const viewName = name === 'vocabulary' || name === 'lessons-section' ? 'learn' : lessonId ? 'lessons' : name;
  const navName = name === 'lessons-section' ? 'learn' : lessonId ? 'lessons' : name;
  document.querySelectorAll('.view').forEach((view) => {
    const active = view.id === `${viewName}-view`;
    view.classList.toggle('active', active);
    view.hidden = !active;
  });
  document.querySelectorAll('.nav-link').forEach((link) => {
    const active = link.dataset.view === navName;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  const targetId = name === 'vocabulary' ? 'vocabulary-section'
    : name === 'lessons-section' ? 'lessons-section'
      : lessonId ? `topic-${lessonId}` : null;
  if (targetId) {
    document.querySelector(`#${targetId}`).scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function renderFlashcard() {
  const word = vocabulary[cardIndex];
  const known = progress.known.includes(cardIndex);
  document.querySelector('#card-counter').textContent = `WORD ${cardIndex + 1} OF ${vocabulary.length}${known ? ' · LEARNED ✓' : ''}`;
  document.querySelector('#card-category').textContent = word.category;
  document.querySelector('#card-word').textContent = word.vietnamese;
  document.querySelector('#card-pronunciation').textContent = `Sounds like: ${word.pronunciation}`;
  document.querySelector('#card-meaning').textContent = word.english;
  document.querySelector('#card-example-sentence').textContent = word.exampleVi;
  document.querySelector('#card-example-translation').textContent = word.exampleEn;
  ['#card-pronunciation', '#card-meaning', '#card-example'].forEach((selector) => {
    document.querySelector(selector).hidden = true;
  });
  document.querySelector('#flashcard').setAttribute('aria-expanded', 'false');
  document.querySelector('#flashcard').setAttribute('aria-label', `Reveal answer for ${word.vietnamese}`);
  document.querySelector('#card-hint').textContent = 'Tap to reveal the meaning, pronunciation, and an example';
  document.querySelector('#mark-known').textContent = known ? 'Learned ✓' : 'Mark as Learned ✓';
}

function flipFlashcard() {
  const isRevealed = document.querySelector('#card-meaning').hidden;
  ['#card-pronunciation', '#card-meaning', '#card-example'].forEach((selector) => {
    document.querySelector(selector).hidden = !isRevealed;
  });
  document.querySelector('#flashcard').setAttribute('aria-expanded', String(isRevealed));
  document.querySelector('#flashcard').setAttribute('aria-label', isRevealed ? 'Hide answer' : 'Reveal answer');
  document.querySelector('#card-hint').textContent = isRevealed ? 'Tap again to hide the answer' : 'Tap to reveal the meaning, pronunciation, and an example';
}

function moveCard(direction) {
  cardIndex = (cardIndex + direction + vocabulary.length) % vocabulary.length;
  renderFlashcard();
}

function speak(text) {
  const nativeVoices = 'speechSynthesis' in window ? window.speechSynthesis.getVoices() : [];
  const vietnameseVoice = nativeVoices.find((voice) => voice.lang && /^vi(?:-|$)/i.test(voice.lang));
  if (vietnameseVoice && 'SpeechSynthesisUtterance' in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = vietnameseVoice;
    utterance.lang = vietnameseVoice.lang;
    utterance.rate = 0.82;
    window.speechSynthesis.speak(utterance);
    return;
  }

  if (!('AudioContext' in window || 'webkitAudioContext' in window)) {
    showToast('Audio playback is not supported in this browser.');
    return;
  }

  const requestId = ++speechRequestId;
  if (activeAudioSource) {
    activeAudioSource.onended = null;
    activeAudioSource.stop();
    activeAudioSource = null;
  }
  if (activeSpeechResolve) {
    activeSpeechResolve();
    activeSpeechResolve = null;
  }
  try {
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!speechAudioContext) speechAudioContext = new AudioContextConstructor();
    speechAudioContext.resume();
  } catch (error) {
    console.error('Could not start audio playback.', error);
    showToast('Audio playback could not start in this browser.');
    return;
  }

  showToast('Loading offline Vietnamese pronunciation…');
  loadOfflineTts()
    .then((engine) => new Promise((resolve, reject) => {
      const chunks = [];
      let totalSamples = 0;
      const timeout = window.setTimeout(() => reject(new Error('Vietnamese speech synthesis timed out.')), 30000);
      engine.synthesize(text, (samples) => {
        if (requestId !== speechRequestId) {
          if (!samples) {
            window.clearTimeout(timeout);
            resolve();
          }
          return;
        }
        try {
          if (samples !== null && samples !== undefined) {
            const chunk = new Float32Array(samples);
            if (chunk.length) {
              chunks.push(chunk);
              totalSamples += chunk.length;
            }
            return;
          }
          window.clearTimeout(timeout);
          if (!totalSamples) {
            reject(new Error('Vietnamese speech synthesis returned no audio.'));
            return;
          }
          const sampleRate = 22050;
          const audioBuffer = speechAudioContext.createBuffer(1, totalSamples, sampleRate);
          const channel = audioBuffer.getChannelData(0);
          let offset = 0;
          chunks.forEach((chunk) => {
            channel.set(chunk, offset);
            offset += chunk.length;
          });
          activeAudioSource = speechAudioContext.createBufferSource();
          activeAudioSource.buffer = audioBuffer;
          activeAudioSource.connect(speechAudioContext.destination);
          activeAudioSource.onended = () => {
            activeAudioSource = null;
            activeSpeechResolve = null;
            resolve();
          };
          activeSpeechResolve = resolve;
          activeAudioSource.start();
          showToast('Playing offline Vietnamese voice.');
        } catch (error) {
          window.clearTimeout(timeout);
          reject(error);
        }
      });
    }))
    .catch((error) => {
      console.error('Offline Vietnamese voice could not play.', error);
      if (requestId === speechRequestId) {
        showToast('Offline voice could not load. Open the app using the local server in README.md.');
      }
    });
}

function loadOfflineTts() {
  if (offlineTts) return Promise.resolve(offlineTts);
  if (offlineTtsPromise) return offlineTtsPromise;

  offlineTtsPromise = new Promise((resolve, reject) => {
    if (typeof eSpeakNG !== 'function') {
      reject(new Error('The offline Vietnamese voice engine is unavailable.'));
      return;
    }

    let settled = false;
    const finish = (error, engine) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeout);
      if (error) reject(error);
      else {
        offlineTts = engine;
        resolve(engine);
      }
    };
    const timeout = window.setTimeout(() => finish(new Error('Vietnamese voice engine initialization timed out.')), 25000);

    try {
      const engine = new eSpeakNG('vendor/espeakng/espeakng.worker.js', () => {
        engine.list_voices((voices) => {
          const vietnameseVoice = voices.find((voice) => voice.identifier === 'aav/vi');
          if (!vietnameseVoice) {
            finish(new Error('The offline engine does not contain its Vietnamese voice data.'));
            return;
          }
          engine.set_voice(vietnameseVoice.identifier, (result) => {
            if (result !== 0) {
              finish(new Error(`Could not select the Vietnamese voice (${result}).`));
              return;
            }
            engine.set_rate(145, () => finish(null, engine));
          });
        });
      });
      engine.worker.addEventListener('error', (event) => {
        finish(new Error(event.message || 'The offline Vietnamese voice worker failed.'));
      }, { once: true });
    } catch (error) {
      finish(error);
    }
  }).catch((error) => {
    offlineTtsPromise = null;
    throw error;
  });
  return offlineTtsPromise;
}

function startQuiz() {
  quizQuestions = shuffle([...vocabulary.keys()]).slice(0, 5);
  quizIndex = 0;
  quizScore = 0;
  renderQuizQuestion();
}

function shuffle(items) {
  const shuffled = items.slice();
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function renderQuizQuestion() {
  quizAnswered = false;
  const wordIndex = quizQuestions[quizIndex];
  const word = vocabulary[wordIndex];
  const wrongOptions = shuffle(vocabulary.map((item, index) => index).filter((index) => index !== wordIndex)).slice(0, 3);
  const options = shuffle([wordIndex, ...wrongOptions]);
  document.querySelector('#quiz-panel').innerHTML = `
    <div class="quiz-content">
      <div class="quiz-progress"><span>QUESTION ${quizIndex + 1} OF ${quizQuestions.length}</span><span>Score: ${quizScore}</span></div>
      <h2 class="quiz-word">${word.english}</h2><p class="quiz-pronunciation">Type the Vietnamese answer or choose from the four options.</p>
      <form class="typed-answer-form" id="typed-answer-form">
        <label for="quiz-answer">Your Vietnamese answer</label>
        <div class="typed-answer-controls"><input id="quiz-answer" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type the Vietnamese word or phrase">
          <button class="button button-outline" id="submit-typed-answer" type="submit">Check answer</button></div>
      </form>
      <p class="quiz-or">or choose an answer</p>
      <div class="answer-list">${options.map((index) => `<button class="answer-button" data-answer="${index}">${vocabulary[index].vietnamese}</button>`).join('')}</div>
      <p class="quiz-feedback" id="quiz-feedback" aria-live="polite"></p>
      <div class="quiz-next"><button class="button button-dark" id="quiz-next" hidden>${quizIndex === quizQuestions.length - 1 ? 'See results' : 'Next question'} →</button></div>
    </div>
  `;
}

function normalizeAnswer(value) {
  return typeof value === 'string' ? value.normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase() : '';
}

function answerQuiz(answer) {
  if (quizAnswered) return;
  const correctIndex = quizQuestions[quizIndex];
  const correctWord = vocabulary[correctIndex].vietnamese;
  const submittedAnswer = normalizeAnswer(answer);
  if (!submittedAnswer) {
    document.querySelector('#quiz-feedback').textContent = 'Type an answer or choose one of the options.';
    return;
  }
  quizAnswered = true;
  const normalizedCorrect = normalizeAnswer(correctWord);
  const correct = submittedAnswer === normalizedCorrect;
  if (correct) quizScore += 1;
  document.querySelectorAll('.answer-button').forEach((button) => {
    button.disabled = true;
    const option = normalizeAnswer(vocabulary[Number(button.dataset.answer)].vietnamese);
    if (option === normalizedCorrect) button.classList.add('correct');
    else if (!correct && option === submittedAnswer) button.classList.add('incorrect');
  });
  document.querySelector('#quiz-answer').disabled = true;
  document.querySelector('#submit-typed-answer').disabled = true;
  const feedback = document.querySelector('#quiz-feedback');
  feedback.textContent = correct ? 'That’s right — nicely done!' : `Not quite — the answer is ${correctWord}.`;
  feedback.classList.toggle('incorrect', !correct);
  const next = document.querySelector('#quiz-next');
  next.hidden = false;
  next.addEventListener('click', () => {
    quizIndex += 1;
    if (quizIndex < quizQuestions.length) renderQuizQuestion();
    else finishQuiz();
  }, { once: true });
}

function finishQuiz() {
  progress.quizzes += 1;
  progress.bestScore = progress.bestScore === null ? quizScore : Math.max(progress.bestScore, quizScore);
  practiceToday();
  document.querySelector('#quiz-panel').innerHTML = `
    <div class="quiz-result"><span class="quiz-icon" aria-hidden="true">✦</span><h2>${quizScore === 5 ? 'Perfect score!' : 'Quiz complete!'}</h2>
      <p>You got <strong>${quizScore} out of 5</strong> correct. ${quizScore >= 4 ? 'Wonderful work!' : 'A little more practice and you’ll get there.'}</p>
      <button class="button button-dark" id="start-quiz">Try another quiz <span aria-hidden="true">↗</span></button>
    </div>`;
}

document.querySelectorAll('.nav-link').forEach((button) => button.addEventListener('click', () => showView(button.dataset.view)));
document.querySelectorAll('[data-go]').forEach((button) => button.addEventListener('click', () => showView(button.dataset.go)));
document.querySelector('#word-list').addEventListener('click', (event) => {
  const button = event.target.closest('[data-speak]');
  if (button) speak(vocabulary[Number(button.dataset.speak)].vietnamese);
});
document.querySelector('#conversation-list').addEventListener('click', (event) => {
  const button = event.target.closest('[data-speak-text]');
  if (button) speak(button.dataset.speakText);
});
document.querySelector('#lesson-list').addEventListener('click', (event) => {
  const button = event.target.closest('[data-speak-text]');
  if (button) speak(button.dataset.speakText);
});
document.querySelector('#flashcard').addEventListener('click', flipFlashcard);
document.querySelector('#previous-card').addEventListener('click', () => moveCard(-1));
document.querySelector('#next-card').addEventListener('click', () => moveCard(1));
document.querySelector('#mark-known').addEventListener('click', () => {
  if (!progress.known.includes(cardIndex)) {
    progress.known.push(cardIndex);
    practiceToday();
    showToast('Added to your learned words!');
  } else showToast('You’ve already learned this word.');
  renderFlashcard();
});
document.querySelector('#quiz-panel').addEventListener('click', (event) => {
  const answer = event.target.closest('[data-answer]');
  if (answer) answerQuiz(vocabulary[Number(answer.dataset.answer)].vietnamese);
  else if (event.target.closest('#start-quiz')) startQuiz();
});
document.querySelector('#quiz-panel').addEventListener('submit', (event) => {
  if (event.target.id !== 'typed-answer-form') return;
  event.preventDefault();
  answerQuiz(document.querySelector('#quiz-answer').value);
});

renderVocabulary();
renderLessons();
renderConversations();
renderFlashcard();
updateProgress();
