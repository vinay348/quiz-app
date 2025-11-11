const subjectContainer = document.getElementById("subject-container");
const quizContainer = document.getElementById("quiz-container");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const progressEl = document.getElementById("progress");
const resultEl = document.getElementById("result");
const quizTitle = document.getElementById("quiz-title");
const maxScoreValue = document.getElementById("maxScoreValue");

let currentSubject = "";
let quizData = [];
let currentQuestion = 0;
let score = 0;
let maxScore = localStorage.getItem("maxScore") || 0;
maxScoreValue.textContent = maxScore;

// Subject selection
document.querySelectorAll(".subject-card").forEach(card => {
  card.addEventListener("click", () => {
    currentSubject = card.dataset.subject;
    quizData = subjects[currentSubject];
    quizTitle.textContent = `${currentSubject.toUpperCase()} Quiz`;
    subjectContainer.classList.add("hidden");
    quizContainer.classList.remove("hidden");
    startQuiz();
  });
});

function startQuiz() {
  currentQuestion = 0;
  score = 0;
  document.getElementById("quiz").style.display = "block";
  resultEl.textContent = "";
  showQuestion();
}

function showQuestion() {
  const current = quizData[currentQuestion];
  questionEl.textContent = current.question;
  optionsEl.innerHTML = "";

  current.options.forEach(option => {
    const btn = document.createElement("button");
    btn.classList.add("option");
    btn.textContent = option;
    btn.onclick = () => selectAnswer(option);
    optionsEl.appendChild(btn);
  });

  updateProgress();
}

function selectAnswer(selected) {
  const correct = quizData[currentQuestion].answer;
  if (selected === correct) score++;
  nextBtn.style.display = "block";
}

function updateProgress() {
  const progress = (currentQuestion / quizData.length) * 100;
  progressEl.style.width = progress + "%";
  nextBtn.style.display = "none";
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    showQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  document.getElementById("quiz").style.display = "none";
  progressEl.style.width = "100%";
  resultEl.innerHTML = `🎉 You scored ${score} / ${quizData.length}`;

  if (score > maxScore) {
    maxScore = score;
    localStorage.setItem("maxScore", maxScore);
    maxScoreValue.textContent = maxScore;
  }
}
