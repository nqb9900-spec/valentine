// Elements
const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".btn[alt='Yes']");

const title = document.getElementById("letter-title");
const catImg = document.getElementById("letter-cat");
const buttons = document.getElementById("letter-buttons");
const letterView = document.getElementById("letter-view");

// Click Envelope

envelope.addEventListener("click", () => {
    envelope.style.display = "none";
    letter.style.display = "flex";

    setTimeout( () => {
        document.querySelector(".letter-window").classList.add("open");
    },50);
});

// Logic to move the NO btn

noBtn.addEventListener("mouseover", () => {
    const min = 200;
    const max = 200;

    const distance = Math.random() * (max - min) + min;
    const angle = Math.random() * Math.PI * 2;

    const moveX = Math.cos(angle) * distance;
    const moveY = Math.sin(angle) * distance;

    noBtn.style.transition = "transform 0.3s ease";
    noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;
});

// Logic to make YES btn to grow

// let yesScale = 1;

// yesBtn.style.position = "relative"
// yesBtn.style.transformOrigin = "center center";
// yesBtn.style.transition = "transform 0.3s ease";

// noBtn.addEventListener("click", () => {
//     yesScale += 2;

//     if (yesBtn.style.position !== "fixed") {
//         yesBtn.style.position = "fixed";
//         yesBtn.style.top = "50%";
//         yesBtn.style.left = "50%";
//         yesBtn.style.transform = `translate(-50%, -50%) scale(${yesScale})`;
//     }else{
//         yesBtn.style.transform = `translate(-50%, -50%) scale(${yesScale})`;
//     }
// });

// Quiz data
const quizData = [
    {
        question: "Chúng mình gặp nhau lần đầu tiên ở đâu? 🥺",
        options: ["Ở trường học 🏫", "Ở cafe ☕", "Ở HOLA 🏫"],
        answer: "Ở HOLA 🏫",
        feedback: "Đúng rồi! Hôm đó bé dễ thương lắm á 🥹"
    },
    {
        question: "Anh tỏ tình bé ở đâu ý nhệ? 🌸",
        options: ["Khom nhớ 🎬", "Căng tin 🍜", "Sân quân sự 🌳"],
        answer: "Sân quân sự 🌳",
        feedback: "Giỏi hế, tối hôm đó em bất ngờ lém đúm khôm?🥰 "
    },
    {
        question: "Món quà đầu tiên anh tặng em là gì? 🎁",
        options: ["Hoa 🌹", "KitKat 🍫", "Gấu bông 🧸"],
        answer: "Gấu bông 🧸",
        feedback: "Máu thịt của anh đó em thít khôm? 🧸🥰"
    }
];

let currentQuiz = 0;
const quizContainer = document.getElementById("quiz-container");
const quizQuestion = document.getElementById("quiz-question");
const quizOptions = document.getElementById("quiz-options");
const quizFeedback = document.getElementById("quiz-feedback");

function showQuiz(index) {
    const q = quizData[index];
    quizQuestion.textContent = q.question;
    quizFeedback.textContent = "";
    quizOptions.innerHTML = "";

    q.options.forEach(opt => {
        const btn = document.createElement("button");
        btn.classList.add("quiz-option");
        btn.textContent = opt;
        btn.addEventListener("click", () => handleAnswer(btn, opt, q));
        quizOptions.appendChild(btn);
    });
}

function handleAnswer(btn, selected, q) {
    // Disable all buttons while processing
    quizOptions.querySelectorAll(".quiz-option").forEach(b => b.style.pointerEvents = "none");

    if (selected === q.answer) {
        btn.classList.add("correct");
        quizFeedback.textContent = q.feedback;

        setTimeout(() => {
            currentQuiz++;
            if (currentQuiz < quizData.length) {
                showQuiz(currentQuiz);
            } else {
                // All quiz done → hide quiz, show cat dance
                quizContainer.classList.remove("active");
                setTimeout(() => {
                    quizContainer.style.display = "none";
                    // Now show cat dance state
                    title.textContent = "Click vào đây nè em iu";
                    catImg.src = "cat_dance.gif";
                    document.querySelector(".letter-window").classList.add("final");
                    catImg.style.cursor = "pointer";
                }, 500);
            }
        }, 1500);
    } else {
        btn.classList.add("wrong");
        quizFeedback.textContent = "Ôi không đúng rồi, thử lại đi em 🥺";
        setTimeout(() => {
            btn.classList.remove("wrong");
            quizFeedback.textContent = "";
            quizOptions.querySelectorAll(".quiz-option").forEach(b => b.style.pointerEvents = "auto");
        }, 800);
    }
}

// YES is clicked
yesBtn.addEventListener("click", () => {
    buttons.style.display = "none";
    title.textContent = "Em còn nhớ không? 💭";

    // Show quiz overlay
    currentQuiz = 0;
    showQuiz(currentQuiz);
    quizContainer.style.display = "flex";
    void quizContainer.offsetWidth;
    quizContainer.classList.add("active");

    // Click on cat to open letter (enabled after quiz finishes)
    catImg.addEventListener("click", () => {
        if (catImg.src.includes("cat_dance.gif")) {
            letterView.style.display = "flex";
            void letterView.offsetWidth;
            letterView.classList.add("active");
        }
    });
});

function closeLetter() {
    letterView.classList.remove("active");
    setTimeout(() => {
        letterView.style.display = "none";
    }, 500); // match transition duration
}
