const quizData = [
  {
    question: "What is the capital of India?",
    options: ["Delhi", "Mumbai", "Kolkata", "Chennai"],
    answer: "Delhi"
  },
  {
    question: "Which language runs in the browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: "JavaScript"
  },
  {
    question: "What does CSS stand for?",
    options: ["Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets", "Creative Style Sheets"],
    answer: "Cascading Style Sheets"
  }
];

let currentQuiz = 0;
let score = 0;

const quiz = document.getElementById("quiz");
const nextBtn = document.getElementById("nextBtn");
const result = document.getElementById("result");

function loadQuiz() {
  quiz.innerHTML = ""; // clear previous content
  const currentData = quizData[currentQuiz];

  const questionEl = document.createElement("h2");
  questionEl.textContent = currentData.question;
  quiz.appendChild(questionEl);

  currentData.options.forEach(option => {
    const button = document.createElement("button");
    button.textContent = option;
    button.classList.add("option");
    button.addEventListener("click", () => selectOption(option));
    quiz.appendChild(button);
  });
}

function selectOption(selected) {
  if(selected === quizData[currentQuiz].answer) {
    score++;
  }
  currentQuiz++;
  if(currentQuiz < quizData.length) {
    loadQuiz();
  } else {
    quiz.innerHTML = "";
    nextBtn.style.display = "none";
    result.textContent = `Your Score: ${score} / ${quizData.length}`;
  }
}

nextBtn.addEventListener("click", () => {
  loadQuiz();
  nextBtn.style.display = "none"; // hide next button after first click
});

loadQuiz();
