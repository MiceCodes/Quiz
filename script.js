const quizData = [
    {
    question: "What does HTML stand for?",
    answers:[
        {text:"Hyper Text Markup Language", correct:true},
        {text:"Home Tool Manual Language", correct:false},
        {text:"Hyperlinks and Text Markup Language", correct:false},
        {text:"Hyper Tool Multi Language", correct:false}
    ]
    },
    {
        question: "Which language runs in a web browser?",
        answers: [
            {text: "Java", correct: false},
            {text: "C#", correct: false},
            {text: "JavaScript", correct: true},
            {text: "Python", correct: false}

        ]
    },
    {
        question: "What does CSS stand for?",
        answers:[
            {text: "Central Style Sheets", correct: false},
            {text: "Cascading Style Sheets", correct: true},
            {text: "Cascading simple Sheets", correct: false},
            {text: "Coding Styele Sheets", correct: false}
        ]
    },
    {
        question: "What is the correct way to write a javaScript array?",
        answers:[
            {text: "var colors = (1:'red', 2:'green', 3:'blue')", correct: false},
            {text: "var colors = ['red', 'green', 'blue']", correct: true},
            {text: "var colors = 'red', 'green', 'blue'", correct: false},
            {text: "var colors = 1=('red'), 2=('green'), 3=('blue')", correct: false}
        ]
    },
    {
        question: "What is 'hoisting' in JavaScript?",
        answers:[
            {text: "Moving all variables and function to the top of their containing scope", correct: true},
            {text: "A way to manually clear memory", correct: false},
            {text: "Physically moving code to a different file", correct: false},
            {text: "A method to increase the performance of loops", correct: false}
            
        ]
    },
    {
        question: "What is the correct HTML tag for the largest heading?",
        answers:[
            {text: "<heading>", correct: false},
            {text: "<h6>", correct: false},
            {text: "<head>", correct: false},
            {text: "<h1>", correct: true}
            
        ]
    },
    {
        question: "Which HTML attribute is used to define inline styles?",
        answers:[
            {text: "styles", correct: false},
            {text: "font", correct: false},
            {text: "style", correct: true},
            {text: "class", correct: false}
        
        ]
    },
    {
        question: "Which HTML attribute is used to reference an external style sheet?",
        answers:[
            {text: "<link>", correct: true},
            {text: "<style>", correct: false},
            {text: "<src>", correct: false},
            {text: "<stylesheet>", correct: false}
            
        ]
    },
    {
        question: "Which property control is used to change the space between the content and the border of an element?",
        answers:[
            {text: "margin", correct: false},
            {text: "spacing", correct: false},
            {text: "border-width", correct: false},
            {text: "padding", correct: true}
            
        ]
    },
    {
        question: "What does the 'flex-shrink:0;' property rule do to a flex item?",
        answers:[
            {text: "It forces the item to shrink to zero width", correct: false},
            {text: "It prevents the item from shrinking below its default or baseline size when space is tight", correct: true},
            {text: "It makes the item grow to fill all remaining empty space", correct: false},
            {text: "It removes the item from the flexbox layout container", correct: false}
            
        ]
    }
];

//state variables
let currentQuestionIndex = 0;
let score = 0;

// DOM Elements
const questionTextElement = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons'); 
const nextButton = document.getElementById('next-button'); 
const questionTracker = document.getElementById('progress'); 
const quizScreen = document.getElementById('question-container'); 
const resultScreen = document.getElementById('result-container'); 
const scoreSpan = document.getElementById('final-score'); 
const totalSpan = null;
const restartButton = document.getElementById('restart-button');

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    quizScreen.classList.remove('hidden');
    resultScreen.classList.add('hidden');
    nextButton.classList.add('hidden');
    showQuestion();
}

function showQuestion(){
    resetState();

    questionTracker.innerText = `Question ${currentQuestionIndex + 1} of ${quizData.length}`;
    let currentQuestion = quizData[currentQuestionIndex];
    questionTextElement.innerText = currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        button.classList.add('btn');

        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        
        button.addEventListener('click', selectAnswer);
        answerButtonsElement.appendChild(button);
    });
}

function resetState(){
    nextButton.classList.add('hidden');
    while(answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    if(isCorrect){
        score++;
        selectedBtn.classList.add('correct');
    }else {
        selectedBtn.classList.add('incorrect');
    }

    //reveal the correct answer and disable all buttons
    Array.from(answerButtonsElement.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add('correct');
        }
        button.disabled = true;
    });

    nextButton.classList.remove('hidden');
}

function showResult(){
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    scoreSpan.innerText = `${score} / ${quizData.length}`; // Combines score and total
}

//event listeners
nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    if(currentQuestionIndex < quizData.length){
        showQuestion();
    } else {
        showResult();
    }
});

restartButton.addEventListener('click', startQuiz);

//start app
startQuiz();