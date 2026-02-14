document.addEventListener('DOMContentLoaded', () => {
    const basicsQuestions = [
        {
            question: "Що означає абревіатура HTML?",
            answers: ["HyperText Markup Language", "High Tech Modern Language", "Hyperlink Text Mode Language", "Home Tool Markup Language"],
            correct: 0
        },
        {
            question: "Який символ використовується для коментарів у CSS?",
            answers: ["// коментар", "# коментар", "/* коментар */", ""],
            correct: 2
        },
        {
            question: "Яка команда в терміналі використовується для створення нової папки?",
            answers: ["cd", "mkdir", "touch", "rm"],
            correct: 1
        },
        {
            question: "Який тип даних повертає операція: 5 + '5'?",
            answers: ["Number", "Null", "String", "Undefined"],
            correct: 2
        },
        {
            question: "Яка властивість CSS відповідає за колір тексту?",
            answers: ["background-color", "text-style", "font-color", "color"],
            correct: 3
        }
    ]
    const phrasesQuestions = [
        {
            question: "Який метод масиву додає елемент у самий кінець?",
            answers: ["pop()", "shift()", "unshift()", "push()"],
            correct: 3
        },
        {
            question: "Що таке DOM?",
            answers: ["Data Object Model", "Document Object Model", "Digital Order Mode", "Desktop Object Management"],
            correct: 1
        },
        {
            question: "Як перевірити рівність значень ТА типів у JavaScript?",
            answers: ["==", "=", "===", "!="],
            correct: 2
        },
        {
            question: "Який тег використовується для підключення зовнішнього JS файлу?",
            answers: ["<script>", "<javascript>", "<link>", "<js>"],
            correct: 0
        },
        {
            question: "Яке ключове слово використовується для створення константи?",
            answers: ["var", "const", "let", "static"],
            correct: 1
        }
    ]
    const literatureQuestions = [
        {
            question: "Що таке 'замикання' (closure) у JavaScript?",
            answers: ["Функція всередині об'єкта", "Функція, що має доступ до своєї зовнішньої області видимості", "Метод для видалення змінних", "Процес закриття вкладки браузера"],
            correct: 1
        },
        {
            question: "Який результат виразу: typeof null?",
            answers: ["'null'", "'undefined'", "'object'", "'boolean'"],
            correct: 2
        },
        {
            question: "Що таке Promise в JS?",
            answers: ["Функція, яка виконується миттєво", "Об'єкт для роботи з асинхронними операціями", "Тип помилки в коді", "Спосіб оголошення змінної"],
            correct: 1
        },
        {
            question: "Який метод використовується для перетворення JSON-рядка в об'єкт?",
            answers: ["JSON.stringify()", "JSON.parse()", "JSON.objectify()", "JSON.toObject()"],
            correct: 1
        },
        {
            question: "Що робить оператор розширення (spread operator) '...'?",
            answers: ["Видаляє елементи масиву", "Порівнює два об'єкти", "Розгортає вміст масиву або об'єкта", "Зупиняє виконання циклу"],
            correct: 2
        }
    ]
    let questions = []; // Will be set on start
    const startScreen = document.querySelector('#start-screen');
    const quizScreen = document.querySelector('#quiz-screen');
    const resultScreen = document.querySelector('#result-screen');
    // const startBtn = document.querySelector('#start-btn'); // Removed
    const restartBtn = document.querySelector('#restart-btn')
    const resultText = document.querySelector('.result-text')
    const questionText = document.querySelector('#question-text')
    const answersContainer = document.querySelector('#answers-container')
    const topicButtons = document.querySelectorAll('.topic-btn')
    let questionIndex = 0
    let score = 0
    let timer = 15
    const timerDisplay = document.querySelector('#timer')
    let interval
    function showQuestion(question) {
        if (!question) return;

        clearInterval(interval)
        startTimer()

        answersContainer.innerHTML = ''
        questionText.innerText = question.question
        for (let i = 0; i < question.answers.length; i++) {
            const button = document.createElement('button')
            button.innerText = question.answers[i];
            button.classList.add('answer-btn')
            button.addEventListener('click', () => checkAnswer(button, i))
            answersContainer.appendChild(button)
        }
    }
    function nextQuestion() {
        questionIndex++;
        if (questionIndex < questions.length) {
            showQuestion(questions[questionIndex])
        } else {
            showResult()
        }
    }
    function checkAnswer(button, i) {
        if (i == questions[questionIndex].correct) {
            score++;
            button.classList.add('correct')
        } else {
            button.classList.add('wrong')
        }
        document.querySelectorAll('.answer-btn').forEach(btn => {
            btn.disabled = true;
        })
        setTimeout(nextQuestion, 1000)
    }
    function showResult() {
        const accuracy = Math.round((score / questions.length) * 100)
        resultText.innerText = `Твій результат: ${score}/${questions.length} (${accuracy}%)`
        quizScreen.classList.add('hide')
        resultScreen.classList.remove('hide')
        const finalScore = document.querySelector('#final-score')
        if (finalScore) finalScore.innerText = score
    }
    function startGame(theme) {
        if (theme === 'basics') {
            questions = basicsQuestions
        } else if (theme === 'phrases') {
            questions = phrasesQuestions
        } else if (theme === 'literature') {
            questions = literatureQuestions
        }
        startScreen.classList.add('hide')
        resultScreen.classList.add('hide')
        quizScreen.classList.remove('hide')
        questionIndex = 0
        score = 0
        showQuestion(questions[questionIndex])
    }
    topicButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const theme = btn.getAttribute('data-topic')
            startGame(theme)
        })
    })
    function startTimer() {
        timer = 15
        timerDisplay.innerText = `Час: ${timer}`
        interval = setInterval(() => {
            timer--
            if (timerDisplay) timerDisplay.innerText = `Час: ${timer}`

            if (timer <= 0) {
                clearInterval(interval)
                nextQuestion()
            }
        }, 1000)
    }

    restartBtn.addEventListener('click', () => {
        resultScreen.classList.add('hide')
        startScreen.classList.remove('hide')
    })

})