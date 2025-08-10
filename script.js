document.addEventListener('DOMContentLoaded' , () =>{
    const startBtn = document.getElementById('start-btn');
    const nextBtn = document.getElementById('next-btn');
    const restartBtn = document.getElementById('restart-btn');
    const questionContainer = document.getElementById('question-container');
    const questionText = document.getElementById('question-text');
    const choicesList = document.getElementById('choices-list');
    const resultContainer = document.getElementById('result-container');
    const scoreDisplay = document.getElementById('score');

    const questions = [
        {
            question: "What is the largest country in the world by land area?",
            choices:["Russia" , "China" , "India" , "Japan"],
            answer: "Russia",
        },
        {
            question: "Who was the first woman to win a Nobel Prize",
            choices:["Kalpana chawala" , "Lata Mangeshkar" , "Shraddha Kapoor" , "Marie Curie"],
            answer: "Marie Curie",
        },
        {
            question: 'What will be the output of the following Python code? print("5" + "5")',
            choices:["10" , "55" , "Error" , "None"],
            answer: "55",
        },
        {
            question: 'In JavaScript, which function is used to delay execution without blocking the main thread?',
            choices:["wait()" , "sleep()" , "setTimeout()" , "pause()"],
            answer: "setTimeout()",
        },

    ];

    let currentQuestionIndex = 0 ;
    let score = 0;

    startBtn.addEventListener('click' , ()=>{
        startQuiz()
    });

     nextBtn.addEventListener('click',() =>{
        currentQuestionIndex++;
        if(currentQuestionIndex < questions.length){
            showQuestion()
        }else{
            showResult()
        }
    })

    restartBtn.addEventListener('click' ,() =>{
        currentQuestionIndex = 0;
        score = 0;
        resultContainer.classList.add('hidden')
        startQuiz()
    })

    function startQuiz(){
        startBtn.classList.add('hidden');
        resultContainer.classList.add('hidden');
        questionContainer.classList.remove('hidden');
        showQuestion();
    }

    function showQuestion() {
    nextBtn.classList.add('hidden');
    questionText.textContent = questions[currentQuestionIndex].question;
    choicesList.innerHTML = ""; 
    questions[currentQuestionIndex].choices.forEach(choice => {
        const li = document.createElement('li');
        li.textContent = choice;
        li.addEventListener('click', () => {
            
            Array.from(choicesList.children).forEach(child => child.classList.remove('selected'));
            
            li.classList.add('selected');
            
            selectAnswer(choice);
        });
        choicesList.appendChild(li);
    });
}

function selectAnswer(choice) {
    const correctAnswer = questions[currentQuestionIndex].answer;
    nextBtn.classList.remove("hidden");
    if (choice === correctAnswer) {
        score++;
    }
}
        

   
    function showResult(){
        questionContainer.classList.add('hidden')
        resultContainer.classList.remove('hidden')
        scoreDisplay.textContent = `${score} out of ${questions.length}`
    }
})