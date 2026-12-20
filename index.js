// -----------------------------
// EINSTELLUNGEN
// -----------------------------

const DAILY_LIMIT = 10 * 60; // 10 Minuten
const STORAGE_KEY = "vociMasterUsage";


// -----------------------------
// VOKABELN
// -----------------------------

const vocabulary = [
    { fr: "sauver qn", de: "jmdn. retten" },
    { fr: "une aventure", de: "ein Abenteuer" },
    { fr: "voler qc", de: "etw. stehlen" },
    { fr: "le voleur", de: "der Dieb" },
    { fr: "traverser qc", de: "etw. durchqueren" },
    { fr: "attaquer qn", de: "jmdn. angreifen" },
    { fr: "rater qc", de: "etw. verpassen" },
    { fr: "emprisonner qn", de: "jmdn. einsperren" },
    { fr: "le pari", de: "die Wette" },
    { fr: "le retard", de: "die Verspätung" },
    { fr: "se marier", de: "heiraten" },
    { fr: "le pasteur", de: "der Pfarrer" },
    { fr: "gagner qc", de: "etw. gewinnen" },
    { fr: "perdre qc", de: "etw. verlieren" },
    { fr: "commettre un vol", de: "einen Diebstahl begehen" },
    { fr: "dépenser", de: "Geld ausgeben" },
    { fr: "arriver à temps", de: "rechtzeitig ankommen" },
    { fr: "être dans les temps", de: "in der Zeit sein" },
    { fr: "quitter qc", de: "etw. verlassen" },
    { fr: "calme", de: "ruhig" },
    { fr: "fidèle", de: "treu" },
    { fr: "courageux", de: "mutig" },
    { fr: "généreux", de: "großzügig" },
    { fr: "curieux", de: "neugierig" },
    { fr: "reconnaissant", de: "dankbar" }
];


// -----------------------------
// HTML-ELEMENTE
// -----------------------------

const lockScreen = document.getElementById("lockScreen");
const app = document.getElementById("app");

const homeScreen = document.getElementById("homeScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

const overlay = document.getElementById("timeOptionsOverlay");
const codeScreen = document.getElementById("codeScreen");

const moreTimeButton = document.getElementById("moreTimeButton");
const okButton = document.getElementById("okButton");
const cancelOverlay = document.getElementById("cancelOverlay");
const codeOption = document.getElementById("codeOption");
const cancelCode = document.getElementById("cancelCode");
const requestButton = document.getElementById("requestButton");

const codeDots = document.querySelectorAll(".code-dot");
const codeMessage = document.getElementById("codeMessage");
const deleteNumber = document.getElementById("deleteNumber");
const numberKeys = document.querySelectorAll("[data-number]");

const startButton = document.getElementById("startButton");
const restartButton = document.getElementById("restartButton");
const homeButton = document.getElementById("homeButton");
const backHomeButton = document.getElementById("backHomeButton");

const usageDisplay = document.getElementById("usageDisplay");
const limitDisplay = document.getElementById("limitDisplay");

const question = document.getElementById("question");
const questionCounter = document.getElementById("questionCounter");
const answerButtons = document.getElementById("answerButtons");
const feedback = document.getElementById("feedback");
const scoreDisplay = document.getElementById("scoreDisplay");
const finalScore = document.getElementById("finalScore");
const progressBar = document.getElementById("progressBar");

const rewardCodeBox = document.getElementById("BildschirmzeitCode");
const rewardCodeValue = document.getElementById("codeValue");


// -----------------------------
// SPIELVARIABLEN
// -----------------------------

let questions = [];
let currentQuestion = 0;
let points = 0;
let questionAnswered = false;
let enteredCode = "";
let lastEnteredCode = "";
let lastTimestamp = Date.now();


// -----------------------------
// NUTZUNGSDATEN
// -----------------------------

function getToday() {
    return new Date().toLocaleDateString("de-DE");
}

function loadUsageData() {
    try {
        const savedData = localStorage.getItem(STORAGE_KEY);

        if (savedData) {
            const data = JSON.parse(savedData);

            if (
                data.date === getToday() &&
                Number.isFinite(data.seconds)
            ) {
                return data;
            }
        }
    } catch (error) {
        console.log("Nutzungsdaten konnten nicht geladen werden.");
    }

    return {
        date: getToday(),
        seconds: 0
    };
}

let usageData = loadUsageData();

function saveUsageData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(usageData));
}

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    if (minutes === 0) {
        return remainingSeconds + " Sekunden";
    }

    return minutes + " Minuten und " + remainingSeconds + " Sekunden";
}

function updateUsageDisplay() {
    usageDisplay.textContent =
        "Gebrauch der App: " + formatTime(usageData.seconds);

    limitDisplay.textContent =
        "Zeitlimit: " + formatTime(DAILY_LIMIT);
}


// -----------------------------
// SPERRBILDSCHIRM
// -----------------------------

function showLockScreen() {
    app.classList.add("hidden");
    overlay.classList.add("hidden");
    codeScreen.classList.add("hidden");
    lockScreen.classList.remove("hidden");
}

function unlockApp() {
    lockScreen.classList.add("hidden");
    codeScreen.classList.add("hidden");
    overlay.classList.add("hidden");

    app.classList.remove("hidden");
    homeScreen.classList.remove("hidden");
    quizScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");

    clearCode();
    updateUsageDisplay();
    lastTimestamp = Date.now();
}

function checkTimeLimit() {
    if (
        !app.classList.contains("hidden") &&
        usageData.seconds >= DAILY_LIMIT
    ) {
        showLockScreen();
        return true;
    }

    return false;
}


// -----------------------------
// CODE-EINGABE
// -----------------------------

function updateCodeDots() {
    codeDots.forEach((dot, index) => {
        dot.classList.toggle("filled", index < enteredCode.length);
    });
}

function clearCode() {
    enteredCode = "";
    updateCodeDots();
}

function checkCode() {
    if (enteredCode.length === 4) {
        lastEnteredCode = enteredCode;

        setTimeout(() => {
            unlockApp();
        }, 450);
    } else {
        codeMessage.style.color = "#c73535";
        codeMessage.textContent = "Bitte 4 Ziffern eingeben.";

        setTimeout(() => {
            clearCode();
            codeMessage.textContent = "";
        }, 900);
    }
}

function addNumber(number) {
    if (enteredCode.length >= 4) return;

    enteredCode += number;
    updateCodeDots();

    if (enteredCode.length === 4) {
        checkCode();
    }
}

numberKeys.forEach(button => {
    button.addEventListener("click", () => {
        addNumber(button.dataset.number);
    });
});

deleteNumber.addEventListener("click", () => {
    enteredCode = enteredCode.slice(0, -1);
    updateCodeDots();
    codeMessage.textContent = "";
});


// -----------------------------
// MENÜ
// -----------------------------

moreTimeButton.addEventListener("click", () => {
    overlay.classList.remove("hidden");
});

cancelOverlay.addEventListener("click", () => {
    overlay.classList.add("hidden");
});

codeOption.addEventListener("click", () => {
    overlay.classList.add("hidden");
    codeScreen.classList.remove("hidden");
    clearCode();
    codeMessage.textContent = "";
});

cancelCode.addEventListener("click", () => {
    codeScreen.classList.add("hidden");
    clearCode();
    codeMessage.textContent = "";
});

requestButton.addEventListener("click", () => {
    alert("Deine Anfrage wurde vorbereitet.");
});

okButton.addEventListener("click", () => {
    overlay.classList.add("hidden");
    codeScreen.classList.add("hidden");
    showLockScreen();
});


// -----------------------------
// ZEITMESSUNG
// -----------------------------

function countUsageTime() {
    if (app.classList.contains("hidden")) {
        lastTimestamp = Date.now();
        return;
    }

    const now = Date.now();

    if (document.visibilityState !== "visible") {
        lastTimestamp = now;
        return;
    }

    const elapsedSeconds = Math.floor((now - lastTimestamp) / 1000);

    if (elapsedSeconds <= 0) return;

    lastTimestamp += elapsedSeconds * 1000;
    usageData.seconds += elapsedSeconds;

    saveUsageData();
    updateUsageDisplay();
    checkTimeLimit();
}

function checkNewDay() {
    if (usageData.date !== getToday()) {
        usageData = {
            date: getToday(),
            seconds: 0
        };

        saveUsageData();
        updateUsageDisplay();
    }
}


// -----------------------------
// QUIZ VORBEREITEN
// -----------------------------

function prepareQuestions() {
    questions = [...vocabulary];
    questions.sort(() => Math.random() - 0.5);
    questions = questions.slice(0, 10);
}


// -----------------------------
// QUIZ STARTEN
// -----------------------------

function startQuiz() {
    if (checkTimeLimit()) return;

    prepareQuestions();
    currentQuestion = 0;
    points = 0;

    if (rewardCodeBox) {
        rewardCodeBox.classList.add("hidden");
    }

    homeScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    showQuestion();
}


// -----------------------------
// FRAGE ANZEIGEN
// -----------------------------

function showQuestion() {
    feedback.textContent = "";
    answerButtons.innerHTML = "";
    questionAnswered = false;

    const current = questions[currentQuestion];

    questionCounter.textContent =
        "Frage " + (currentQuestion + 1) + " von " + questions.length;

    question.textContent = current.fr;
    scoreDisplay.textContent = "Punkte: " + points;

    progressBar.style.width =
        ((currentQuestion + 1) / questions.length * 100) + "%";

    const answers = [current.de];

    while (answers.length < 4) {
        const randomWord =
            vocabulary[Math.floor(Math.random() * vocabulary.length)].de;

        if (!answers.includes(randomWord)) {
            answers.push(randomWord);
        }
    }

    answers.sort(() => Math.random() - 0.5);

    answers.forEach(answer => {
        const button = document.createElement("button");
        button.textContent = answer;
        button.classList.add("answer-button");

        button.addEventListener("click", () => {
            checkAnswer(answer, button);
        });

        answerButtons.appendChild(button);
    });
}


// -----------------------------
// ANTWORT ÜBERPRÜFEN
// -----------------------------

function checkAnswer(answer, selectedButton) {
    if (questionAnswered) return;

    questionAnswered = true;
    const correctAnswer = questions[currentQuestion].de;
    const allButtons = answerButtons.querySelectorAll("button");

    allButtons.forEach(button => {
        button.disabled = true;

        if (button.textContent === correctAnswer) {
            button.classList.add("correct");
        }
    });

    if (answer === correctAnswer) {
        points++;
        feedback.textContent = "Richtig!";
        feedback.style.color = "#42d69b";
    } else {
        selectedButton.classList.add("wrong");
        feedback.textContent =
            "Leider falsch! Richtig wäre: " + correctAnswer;
        feedback.style.color = "#ff7585";
    }

    scoreDisplay.textContent = "Punkte: " + points;

    setTimeout(() => {
        currentQuestion++;

        if (currentQuestion < questions.length) {
            showQuestion();
        } else {
            showResult();
        }
    }, 1200);
}


// -----------------------------
// ERGEBNIS
// -----------------------------

function showResult() {
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    finalScore.textContent =
        "Du hast " + points + " von " +
        questions.length + " Punkten erreicht!";

    if (rewardCodeBox && questions.length >= 10) {
        if (rewardCodeValue) {
            rewardCodeValue.textContent = lastEnteredCode || "–";
        }
        rewardCodeBox.classList.remove("hidden");
    }
}


// -----------------------------
// ZUR STARTSEITE
// -----------------------------

function goHome() {
    quizScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    homeScreen.classList.remove("hidden");
    updateUsageDisplay();
}


// -----------------------------
// BUTTONS
// -----------------------------

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", startQuiz);
homeButton.addEventListener("click", goHome);
backHomeButton.addEventListener("click", goHome);


// -----------------------------
// APP STARTEN
// -----------------------------

updateUsageDisplay();
lastTimestamp = Date.now();

// Die App beginnt gesperrt. Jeder 4-stellige Code öffnet VociMaster.
showLockScreen();

setInterval(() => {
    checkNewDay();
    countUsageTime();
}, 1000);

document.addEventListener("visibilitychange", () => {
    lastTimestamp = Date.now();
    checkNewDay();
    checkTimeLimit();
});