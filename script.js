const questions = [
  {
    question: "What is HTML?",
    options: ["Programming Language", "Markup Language", "Database", "OS"],
    correct: 1
  },
  {
    question: "What is JS?",
    options: ["Styling", "Logic", "Database", "Server"],
    correct: 1
  },
  {
    question: "Which tag is used for JS?",
    options: ["<js>", "<javascript>", "<script>", "<code>"],
    correct: 2
  }
]

// HTML elements
let quizBox = document.getElementById("quizBox")
let questionBox = document.getElementById("questionBox")
let optionsBox = document.getElementById("options")
let prevBtn = document.getElementById("prevBtn")
let nextBtn = document.getElementById("nextBtn")
let submitBtn = document.getElementById("submitBtn")
let progressBox = document.getElementById("progress")
let scoreBox = document.getElementById("score")
let resultBox = document.getElementById("resultBox")
let resultText = document.getElementById("resultText")
let playAgainBtn = document.getElementById("playAgainBtn")

// variables
let currentQuestion = 0
let score = 0
let selectedAnswer = null

// show question
function showQuestion() {
  let q = questions[currentQuestion]

  questionBox.innerHTML = q.question
  optionsBox.innerHTML = ""

  q.options.forEach(function (option, index) {
    let btn = document.createElement("button")
    btn.innerHTML = option
    btn.classList.add("btn")

    btn.addEventListener("click", function () {
      selectedAnswer = index
    })

    optionsBox.appendChild(btn)
  })

  progressBox.innerHTML =
    `Question ${currentQuestion + 1} / ${questions.length}`
}

// next
nextBtn.addEventListener("click", function () {
  if (selectedAnswer === null) {
    alert("Select an option")
    return
  }

  if (selectedAnswer === questions[currentQuestion].correct) {
    score++
    scoreBox.innerHTML = "Score: " + score
  }

  selectedAnswer = null
  currentQuestion++

  if (currentQuestion < questions.length) {
    showQuestion()
  }
})

// previous
prevBtn.addEventListener("click", function () {
  if (currentQuestion > 0) {
    currentQuestion--
    showQuestion()
  }
})

// submit
submitBtn.addEventListener("click", function () {
  quizBox.classList.add("hidden")
  resultBox.classList.remove("hidden")

  resultText.innerHTML =
    `Your Score: ${score} / ${questions.length}`
})

// restart
playAgainBtn.addEventListener("click", function () {
  currentQuestion = 0
  score = 0
  selectedAnswer = null

  scoreBox.innerHTML = "Score: 0"
  resultBox.classList.add("hidden")
  quizBox.classList.remove("hidden")

  showQuestion()
})

// start
showQuestion()
