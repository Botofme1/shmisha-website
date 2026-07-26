const questions = [
    {
        text: "شحال كتبغيني؟ 🌹",
        options: ["بزاف", "بزاف بزاف", "لكون كامل"],
        correct: 2
    },
    {
        text: "واش تزوجيني؟ 💍",
        options: ["أكيد!", "خاصني نفكر", "لا 😅"],
        correct: 0
    },
    {
        text: "شحال بغيتي نولدو من طفل؟ 👶",
        options: ["1", "2", "3 أو أكثر"],
        correct: 1
    },
    {
        text: "فين بغيتي نسكنو؟ 🏠",
        options: ["فاس", "طنجة", "أكادير"],
        correct: 1
    }
];

let currentIndex = 0;
let score = 0;
let answeredWrongOnce = false; // كتشوف واش غلطات فهاد السؤال قبل ما تجاوبي صحيح

function loadQuestion() {
    const question = questions[currentIndex];
    document.getElementById("question").innerText = question.text;

    const optionsContainer = document.getElementById("optionsContainer");
    optionsContainer.innerHTML = "";

    question.options.forEach(function(option, index) {
        const button = document.createElement("button");
        button.innerText = option;
        button.onclick = function() {
            selectAnswer(index);
        };
        optionsContainer.appendChild(button);
    });
}

function selectAnswer(selectedIndex) {
    const clickSound = document.getElementById("clickSound");
    const wrongSound = document.getElementById("wrongSound");
    const successSound = document.getElementById("successSound");
    const question = questions[currentIndex];
    const resultText = document.getElementById("result");

    clickSound.currentTime = 0;
    clickSound.play();

    if (selectedIndex === question.correct) {
        successSound.currentTime = 0;
        successSound.play();
        resultText.innerHTML = "";

        // كنزيدو النقطة غير إلا ماغلطاتش قبل فهاد السؤال
        if (!answeredWrongOnce) {
            score++;
        }

        answeredWrongOnce = false; // كنرجعو نصفروها للسؤال الجاي
        currentIndex++;

        if (currentIndex < questions.length) {
            setTimeout(loadQuestion, 800);
        } else {
            setTimeout(function() {
                document.getElementById("question").innerText = "";
                document.getElementById("optionsContainer").innerHTML = "";
                resultText.innerHTML = "شكراً abb ❤️<br>النتيجة ديالك: " + score + "/" + questions.length;
            }, 800);
        }
    } else {
        wrongSound.currentTime = 0;
        wrongSound.play();
        resultText.innerHTML = "مزال، جربي جواب آخر 😄";
        answeredWrongOnce = true;
    }
}

loadQuestion();