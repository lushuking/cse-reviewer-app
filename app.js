/**
 * CSE Exam Interactive Reviewer App Engine
 * Features: Fisher-Yates Randomizer for questions & choices,
 * Web Audio API effects, LocalStorage bookmarks & stats, responsive UX.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Global State
  let currentCategory = 'all';
  let activeQuestions = [];
  let currentIndex = 0;
  let currentShuffledChoices = [];
  let currentCorrectShuffledIndex = -1;
  let selectedChoiceIndex = null;

  // Stats & Bookmarks
  let streak = 0;
  let sessionCorrect = 0;
  let sessionTotal = 0;
  let starredSet = new Set(JSON.parse(localStorage.getItem('cse_starred_ids') || '[]'));
  let soundEnabled = localStorage.getItem('cse_sound_enabled') !== 'false';

  // Audio Context Synth Generator
  const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

  function playSound(type) {
    if (!soundEnabled || !audioCtx) return;
    try {
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      const now = audioCtx.currentTime;

      if (type === 'correct') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now); // C5
        osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.15); // E5
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        osc.start(now);
        osc.stop(now + 0.35);
      } else if (type === 'incorrect') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(220, now); // A3
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.2);
        gain.gain.setValueAtTime(0.25, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
      } else if (type === 'tap') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, now);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.08);
      }
    } catch (e) {
      console.warn("Audio playback error:", e);
    }
  }

  // Fisher-Yates Shuffle Algorithm
  function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  // DOM Elements
  const soundToggleBtn = document.getElementById('soundToggleBtn');
  const soundIcon = document.getElementById('soundIcon');
  const restartBtn = document.getElementById('restartBtn');
  const streakVal = document.getElementById('streakVal');
  const accuracyVal = document.getElementById('accuracyVal');
  const starredVal = document.getElementById('starredVal');
  const categoriesBar = document.getElementById('categoriesBar');
  const currentCategoryTag = document.getElementById('currentCategoryTag');
  const questionProgressText = document.getElementById('questionProgressText');
  const progressFill = document.getElementById('progressFill');
  const questionText = document.getElementById('questionText');
  const choicesGrid = document.getElementById('choicesGrid');
  const rationaleCard = document.getElementById('rationaleCard');
  const rationaleText = document.getElementById('rationaleText');
  const starBtn = document.getElementById('starBtn');
  const starIcon = document.getElementById('starIcon');
  const toggleRationaleBtn = document.getElementById('toggleRationaleBtn');
  const nextBtn = document.getElementById('nextBtn');
  const scoreModal = document.getElementById('scoreModal');
  const finalScoreVal = document.getElementById('finalScoreVal');
  const finalScoreTotal = document.getElementById('finalScoreTotal');
  const modalRestartBtn = document.getElementById('modalRestartBtn');

  // Initialize Sound Icon State
  updateSoundIcon();

  function updateSoundIcon() {
    if (soundEnabled) {
      soundIcon.className = 'fa-solid fa-volume-high';
      soundToggleBtn.style.borderColor = 'var(--primary-accent)';
    } else {
      soundIcon.className = 'fa-solid fa-volume-xmark';
      soundToggleBtn.style.borderColor = 'var(--border-color)';
    }
  }

  soundToggleBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    localStorage.setItem('cse_sound_enabled', soundEnabled);
    updateSoundIcon();
    playSound('tap');
  });

  // Category Selector Event Handlers
  categoriesBar.addEventListener('click', (e) => {
    const pill = e.target.closest('.category-pill');
    if (!pill) return;

    document.querySelectorAll('.category-pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');

    currentCategory = pill.dataset.category;
    playSound('tap');
    startQuizSession();
  });

  // Start / Restart Quiz Session
  function startQuizSession() {
    let pool = [];

    if (currentCategory === 'all') {
      pool = [...QUESTION_BANK];
    } else if (currentCategory === 'starred') {
      pool = QUESTION_BANK.filter(q => starredSet.has(q.id));
    } else {
      pool = QUESTION_BANK.filter(q => q.category === currentCategory);
    }

    if (pool.length === 0) {
      if (currentCategory === 'starred') {
        alert('No starred questions yet! Star questions while studying to review them here.');
        // Reset to all
        currentCategory = 'all';
        document.querySelectorAll('.category-pill').forEach(p => p.classList.remove('active'));
        document.querySelector('[data-category="all"]').classList.add('active');
        pool = [...QUESTION_BANK];
      }
    }

    // Shuffle the question order so every session is distinct
    activeQuestions = shuffleArray(pool);
    currentIndex = 0;
    sessionCorrect = 0;
    sessionTotal = 0;

    scoreModal.classList.remove('show');
    renderQuestion();
    updateDashboardStats();
  }

  // Render Current Question
  function renderQuestion() {
    if (activeQuestions.length === 0) return;

    const q = activeQuestions[currentIndex];
    selectedChoiceIndex = null;

    // Header metadata
    currentCategoryTag.textContent = q.category;
    questionProgressText.textContent = `Question ${currentIndex + 1} of ${activeQuestions.length}`;
    progressFill.style.width = `${((currentIndex + 1) / activeQuestions.length) * 100}%`;

    // Question Text Formatting (Convert **bold** to <strong>)
    const formattedQuestion = q.question.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    questionText.innerHTML = formattedQuestion;

    // Shuffle the choice cards for anti-memorization
    const choiceObjects = q.choices.map((text, idx) => ({
      text: text,
      isCorrect: idx === q.correctAnswer
    }));

    currentShuffledChoices = shuffleArray(choiceObjects);
    currentCorrectShuffledIndex = currentShuffledChoices.findIndex(c => c.isCorrect);

    // Build Choice Cards HTML
    choicesGrid.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D', 'E'];

    currentShuffledChoices.forEach((choiceObj, sIdx) => {
      const card = document.createElement('div');
      card.className = 'choice-card';
      card.dataset.index = sIdx;

      const formattedChoiceText = choiceObj.text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

      card.innerHTML = `
        <div class="choice-badge">${letters[sIdx]}</div>
        <div class="choice-text">${formattedChoiceText}</div>
      `;

      card.addEventListener('click', () => handleChoiceSelect(sIdx));
      choicesGrid.appendChild(card);
    });

    // Reset Rationale Card
    rationaleCard.classList.remove('show');
    const formattedRationale = q.rationale.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    rationaleText.innerHTML = formattedRationale;

    // Update Star Button
    updateStarButtonState(q.id);
  }

  // Choice Selection Handler
  function handleChoiceSelect(shuffledIndex) {
    if (selectedChoiceIndex !== null) return; // Prevent double selection
    selectedChoiceIndex = shuffledIndex;

    const choiceCards = choicesGrid.querySelectorAll('.choice-card');
    const isCorrect = (shuffledIndex === currentCorrectShuffledIndex);

    sessionTotal++;

    if (isCorrect) {
      sessionCorrect++;
      streak++;
      choiceCards[shuffledIndex].classList.add('correct');
      playSound('correct');
    } else {
      streak = 0;
      choiceCards[shuffledIndex].classList.add('incorrect');
      // Highlight the correct answer card in green
      choiceCards[currentCorrectShuffledIndex].classList.add('correct');
      playSound('incorrect');
    }

    // Disable further selection
    choiceCards.forEach(card => card.classList.add('disabled'));

    // Automatically reveal rationale card
    rationaleCard.classList.add('show');

    updateDashboardStats();
  }

  // Update Top Dashboard Stats
  function updateDashboardStats() {
    streakVal.textContent = streak;
    starredVal.textContent = starredSet.size;

    if (sessionTotal === 0) {
      accuracyVal.textContent = '100%';
    } else {
      const acc = Math.round((sessionCorrect / sessionTotal) * 100);
      accuracyVal.textContent = `${acc}%`;
    }
  }

  // Star / Bookmark Toggle
  function updateStarButtonState(qId) {
    if (starredSet.has(qId)) {
      starBtn.classList.add('starred');
      starIcon.className = 'fa-solid fa-star';
      starBtn.innerHTML = '<i class="fa-solid fa-star"></i> Starred';
    } else {
      starBtn.classList.remove('starred');
      starIcon.className = 'fa-regular fa-star';
      starBtn.innerHTML = '<i class="fa-regular fa-star"></i> Star Item';
    }
  }

  starBtn.addEventListener('click', () => {
    const qId = activeQuestions[currentIndex].id;
    if (starredSet.has(qId)) {
      starredSet.delete(qId);
    } else {
      starredSet.add(qId);
    }

    localStorage.setItem('cse_starred_ids', JSON.stringify([...starredSet]));
    updateStarButtonState(qId);
    updateDashboardStats();
    playSound('tap');
  });

  // Toggle Rationale Display
  toggleRationaleBtn.addEventListener('click', () => {
    rationaleCard.classList.toggle('show');
    playSound('tap');
  });

  // Next Question Handler
  nextBtn.addEventListener('click', () => {
    playSound('tap');
    if (currentIndex < activeQuestions.length - 1) {
      currentIndex++;
      renderQuestion();
    } else {
      // Quiz Finished Modal
      finalScoreVal.textContent = sessionCorrect;
      finalScoreTotal.textContent = `out of ${activeQuestions.length}`;
      scoreModal.classList.add('show');
    }
  });

  // Restart Buttons
  restartBtn.addEventListener('click', () => {
    playSound('tap');
    startQuizSession();
  });

  modalRestartBtn.addEventListener('click', () => {
    playSound('tap');
    startQuizSession();
  });

  // Keyboard Shortcuts (Desktop Accessibility)
  document.addEventListener('keydown', (e) => {
    // Avoid triggering when focused inside input elements
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;

    const key = e.key.toUpperCase();

    // Choice Selection: 1-4 or A-D
    if (['1', 'A'].includes(key)) handleChoiceSelect(0);
    else if (['2', 'B'].includes(key) && key !== 'B') handleChoiceSelect(1); // avoid conflicto with B bookmark
    else if (['3', 'C'].includes(key)) handleChoiceSelect(2);
    else if (['4', 'D'].includes(key)) handleChoiceSelect(3);
    else if (key === 'B') starBtn.click();
    else if (key === 'R') toggleRationaleBtn.click();
    else if (e.code === 'Space' || e.code === 'Enter') {
      e.preventDefault();
      nextBtn.click();
    }
  });

  // Mobile Swipe Gesture Support
  let touchStartX = 0;
  let touchEndX = 0;
  const quizContainer = document.getElementById('quizContainer');

  quizContainer.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, false);

  quizContainer.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  }, false);

  function handleSwipe() {
    if (touchEndX < touchStartX - 60) {
      // Swiped Left -> Next Question
      nextBtn.click();
    }
  }

  // Initialize First Quiz Session
  startQuizSession();
});
