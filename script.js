 const questions = [
  {
    question: "1. What does HTML stand for?",
    options: [
      "HyperText Markup Language",
      "HighText Machine Language",
      "Hyperlink and Text Markup Language",
      "Home Tool Markup Language"
    ],
    answer: "HyperText Markup Language"
  },
  {
    question: "2. In programming, which symbol is commonly used for single-line comments in JavaScript?",
    options: [
      "//",
      "<!-- -->",
      "#",
      "/* */"
    ],
    answer: "//"
  },
  {
    question: "3. Which of the following is NOT an operating system?",
    options: [
      "Linux",
      "Windows",
      "Oracle",
      "macOS"
    ],
    answer: "Oracle"
  },
  {
    question: "4. In networking, what does 'IP' stand for?",
    options: [
      "Internet Process",
      "Internet Protocol",
      "Internal Program",
      "Information Path"
    ],
    answer: "Internet Protocol"
  },
  {
    question: "5. Which programming language is often called the 'mother of all languages' because many others are based on it?",
    options: [
      "C",
      "Python",
      "Java",
      "Assembly"
    ],
    answer: "C"
  },
  {
    question: "6. In databases, what does SQL stand for?",
    options: [
      "Structured Query Language",
      "Sequential Query Logic",
      "Systematic Question Language",
      "Standard Quick Logic"
    ],
    answer: "Structured Query Language"
  },
  {
    question: "7. Which part of the computer is considered the 'brain'?",
    options: [
      "Motherboard",
      "Hard Drive",
      "CPU",
      "RAM"
    ],
    answer: "CPU"
  },
  {
    question: "8. Which of the following is a cybersecurity best practice?",
    options: [
      "Using '123456' as a password",
      "Clicking unknown email links",
      "Keeping software updated",
      "Sharing login credentials"
    ],
    answer: "Keeping software updated"
  },
  {
    question: "9. What does CSS stand for in web development?",
    options: [
      "Creative Style System",
      "Cascading Style Sheets",
      "Computer Style Structure",
      "Central Styling Service"
    ],
    answer: "Cascading Style Sheets"
  },
  {
    question: "10. Which one is an example of cloud storage?",
    options: [
      "Dropbox",
      "Hard Disk",
      "Flash Drive",
      "DVD"
    ],
    answer: "Dropbox"
  }
];


let currentQuestion = 0;
let score = 0;


const welcomeScreen = document.getElementById("welcome-screen");
const introScreen = document.getElementById("intro-screen");
const quizScreen = document.getElementById("quiz-screen");
const feedbackScreen = document.getElementById("feedback-screen");

const userForm = document.getElementById("user-form");
const greeting = document.getElementById("greeting");
const startQuizBtn = document.getElementById("start-quiz");

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");

const thoughts = document.getElementById("thoughts");
const submitThoughts = document.getElementById("submit-thoughts");
const thankyou = document.getElementById("thankyou");


userForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  greeting.textContent = `Hello, ${name}!`;
  welcomeScreen.classList.add("hidden");
  introScreen.classList.remove("hidden");
});


startQuizBtn.addEventListener("click", () => {
  introScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  loadQuestion();
});

function loadQuestion() {
  feedbackEl.textContent = "";
  let q = questions[currentQuestion];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  q.options.forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.classList.add("option-btn");
    btn.addEventListener("click", () => checkAnswer(option));
    optionsEl.appendChild(btn);
  });
}

function checkAnswer(selected) {
  let correctAnswer = questions[currentQuestion].answer;
  if (selected === correctAnswer) {
    feedbackEl.textContent = "Correct!";
    feedbackEl.className = "feedback correct";
    currentQuestion++;
    if (currentQuestion < questions.length) {
      setTimeout(loadQuestion, 1000); // Move to next after 1s
    } else {
      setTimeout(() => {
        questionEl.textContent = "🎉 Congratulations! You completed the quiz.";
        optionsEl.innerHTML = "";
        feedbackEl.textContent = "";
      }, 1000);
    }
  } else {
    feedbackEl.textContent = "Try again.";
    feedbackEl.className = "feedback wrong";
  }
}

// Initialize
loadQuestion();
