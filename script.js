const questions = [
    {
        question: "Complete the sentence: I ___ happy.",
        options: ["am", "is", "are"],
        correct: "am"
    },
    {
        question: "Complete the sentence: She ___ a book.",
        options: ["have", "has", "had"],
        correct: "has"
    },
    {
        question: "Complete the sentence: They ___ going to the park.",
        options: ["is", "are", "am"],
        correct: "are"
    },
    {
        question: "Complete the sentence: We ___ a great time yesterday.",
        options: ["have", "had", "has"],
        correct: "had"
    },
    {
        question: "Complete the sentence: He ___ be here tomorrow.",
        options: ["will", "shall", "is"],
        correct: "will"
    }
];

const questionsContainer = document.getElementById('questions-container');
const submitButton = document.getElementById('submit-answers');
const resultsSection = document.getElementById('results');
const feedbackContainer = document.getElementById('feedback');
const retryButton = document.getElementById('retry');

function loadQuestions() {
    questions.forEach((q, index) => {
        const questionDiv = document.createElement('div');
        questionDiv.classList.add('question');

        const questionText = document.createElement('p');
        questionText.textContent = `${index + 1}. ${q.question}`;
        questionDiv.appendChild(questionText);

        q.options.forEach(option => {
            const label = document.createElement('label');
            const input = document.createElement('input');
            input.type = 'radio';
            input.name = `question-${index}`;
            input.value = option;
            label.appendChild(input);
            label.appendChild(document.createTextNode(option));
            questionDiv.appendChild(label);
        });

        questionsContainer.appendChild(questionDiv);
    });
}

function checkAnswers() {
    let correctCount = 0;
    feedbackContainer.innerHTML = '';

    questions.forEach((q, index) => {
        const selected = document.querySelector(`input[name="question-${index}"]:checked`);
        const feedback = document.createElement('p');

        if (selected && selected.value === q.correct) {
            correctCount++;
            feedback.textContent = `Question ${index + 1}: Correct!`;
            feedback.style.color = 'green';
        } else {
            feedback.textContent = `Question ${index + 1}: Incorrect. The correct answer is "${q.correct}".`;
            feedback.style.color = 'red';
        }

        feedbackContainer.appendChild(feedback);
    });

    feedbackContainer.innerHTML += `<p>You got ${correctCount} out of ${questions.length} correct.</p>`;
    resultsSection.style.display = 'block';
}

submitButton.addEventListener('click', () => {
    resultsSection.style.display = 'none';
    checkAnswers();
});

retryButton.addEventListener('click', () => {
    resultsSection.style.display = 'none';
    questionsContainer.innerHTML = '';
    loadQuestions();
});

loadQuestions();
