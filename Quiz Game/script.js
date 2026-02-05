//DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

const quizQuestions = [
    {
        question: "What is the capital of france?",
        answers: [
            {text: "London", correct: false},
            {text: "Brelin", correct: false},
            {text: "Paris", correct: true},
            {text: "Madrid", correct: false},
        ],
    },
    {
        question: "Which Planet is known as the Red Planet?",
        answers: [
            {text: "Venus", correct: false},
            {text: "Mars", correct: true},
            {text: "Jupiter", correct: false},
            {text: "Saturn", correct: false},
        ],
    },
    {
        question: "What is the largest ocean on Earth?",
        answers: [
            {text: "Atlantic Ocean", correct: false},
            {text: "Indian Ocean", correct: false},
            {text: "Arctic Ocean", correct: false},
            {text: "Pacific Ocean", correct: true},
        ],
    },
    {
        question: "Which of these is NOT a programming language?",
        answers: [
            {text: "Java", correct: false},
            {text: "Python", correct: false},
            {text: "Banana", correct: true},
            {text: "JavaScript", correct: false},
        ],
    },
    {
        question: "What is the chemical symbol for gold?",
        answers: [
            {text: "Go", correct: false},
            {text: "Gd", correct: false},
            {text: "Au", correct: true},
            {text: "Ag", correct: false},
        ],
    },
]

//Quiz state vars

let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;
totalQuestionSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// Eventlistener

startButton.addEventListener("click", startQuiz)
restartButton.addEventListener("click", restartQuiz)

function startQuiz(){
    // console.log(Array.from(answersContainer.children).forEach((Element)) = console.log(Element));
    score = 0;
    currentQuestionIndex =  0;
    scoreSpan.textContent = 0;
    startScreen.classList.remove("active");
    quizScreen.classList.add("active");
    showQuestion()
}

function showQuestion() {
    answersDisabled = false;
    const currentQuestions = quizQuestions[currentQuestionIndex];
    currentQuestionSpan.textContent = currentQuestionIndex + 1
    const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
    progressBar.style.width = progressPercent + "%"
    questionText.textContent = currentQuestions.question;
    answersContainer.innerHTML = "";
    currentQuestions.answers.forEach(answers => {
        const button = document.createElement("button")
        button.textContent = answers.text;
        button.classList.add("answers-btn");
        // What is dataset? It's a property of the button element that allows you to store custom data
        button.dataset.correct = answers.correct;
        button.addEventListener("click",selectAnswer);
        answersContainer.appendChild(button);
    });
}
function selectAnswer(event){
    // Optimization check
    if(answersDisabled) return 
    answersDisabled = true
    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === "true"

    Array.from(answersContainer.children).forEach((button) => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        else if(button === selectedButton){
            button.classList.add("incorrect");
        }
    });
    if(isCorrect){
        score++;
        scoreSpan.textContent = score
    }

    setTimeout(() => {
        currentQuestionIndex++;
        if(currentQuestionIndex < quizQuestions.length){
            showQuestion()
        }else{
            showResults()
        }
    },1000)
}
function showResults(){
    quizScreen.classList.remove("active")
    resultScreen.classList.add("active")
    finalScoreSpan.textContent = score;
    const percentage = (score/quizQuestions.length) * 100
    if(percentage === 100){
        resultMessage.textContent = "Perfect! You're a genius!";
    }else if(percentage >=80){
        resultMessage.textContent = "Great job! You know your stuff!";
    }else if(percentage >=60){
        resultMessage.textContent = "Good Effort! Keep learning!";
    }else if(percentage >=40){
        resultMessage.textContent = "Not Bad! Try again to improve!";
    }else{
        resultMessage.textContent = "Nigga, WTF?! Keep studying!";
    }
}
function restartQuiz(){
    console.log("Quiz restarted");
    resultScreen.classList.remove("active");
    startQuiz();

}