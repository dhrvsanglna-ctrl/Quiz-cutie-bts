
const quizQuestions = [
  { question: "What is your name?", options: ["Luna", "Sampriti"], icons: ["🌷", "🧸"] },
  { question: "How old are you?", options: ["15", "16"], icons: ["🍓", "🍒"] },
  { question: "What is your favourite food?", options: ["Momos", "Ramen"], icons: ["🥟", "🍜"] },
  { question: "Which is your favourite drink?", options: ["Coca-Cola", "Pepsi"], icons: ["🥤", "🧋"] },
  { question: "Who is your favourite person?", options: ["All OT7", "Nani"], icons: ["💗", "🌷"] },
  { question: "Which place would you love to visit someday?", options: ["North Korea", "China"], icons: ["🌏", "🏯"] },
  { question: "Which of my habits bothers you the most?", options: ["Getting angry", "Being possessive"], icons: ["😤", "🥺"] },
  { question: "What is your favourite colour?", options: ["Pink", "Black"], icons: ["🎀", "🖤"] },
  { question: "What do you enjoy doing in your free time?", options: ["Listening to music", "Watching movies"], icons: ["🎧", "🎬"] },
  { question: "Are you a morning person or a night owl?", options: ["Morning person", "Night owl"], icons: ["🌞", "🌙"] },
  { question: "What kind of weather do you love most?", options: ["Rainy", "Winter"], icons: ["🌧️", "❄️"] },
  { question: "What makes you smile instantly?", options: ["Cute surprises", "Funny moments"], icons: ["🎁", "🤭"] },
  { question: "Which animal do you like the most?", options: ["Cats", "Dogs"], icons: ["🐱", "🐶"] },
  { question: "What is your dream way to spend a day?", options: ["Travelling", "Staying at home"], icons: ["✈️", "🏡"] },
  { question: "Which word describes you best?", options: ["Sweet", "Chaotic"], icons: ["🍬", "🦋"] },
  { question: "When you're upset, what helps you feel better?", options: ["Someone listening", "A little space"], icons: ["🤍", "🌷"] },
  { question: "What's your favourite way to spend a peaceful evening?", options: ["Listening to music", "Watching the sky"], icons: ["🎧", "🌙"] },
  { question: "What kind of surprise do you love the most?", options: ["Handwritten letters", "Unexpected gifts"], icons: ["💌", "🎁"] },
  { question: "What's one skill you'd love to learn?", options: ["Dancing", "Painting"], icons: ["💃", "🎨"] },
  { question: "Which little thing makes you feel appreciated?", options: ["Being remembered", "Being understood"], icons: ["🧸", "🫶"] },
  { question: "What's your dream kind of vacation?", options: ["Mountains", "Beach"], icons: ["🏔️", "🏖️"] },
  { question: "What do you enjoy doing when nobody is around?", options: ["Singing", "Daydreaming"], icons: ["🎤", "☁️"] },
  { question: "What's something you've always wanted to try?", options: ["A solo trip", "Learning photography"], icons: ["✈️", "📸"] },
  { question: "What makes a day truly special for you?", options: ["Feeling understood", "Unexpected happiness"], icons: ["💗", "✨"] },
  { question: "What's one thing you wish people understood about you?", options: ["My silence", "My emotions"], icons: ["🤫", "💭"] }
];

const totalQuestions = quizQuestions.length;
let currentQuestion = 0;
let selectedOption = null;
let selectedAnswer = null;

const userAnswers = [];

const questionCount = document.getElementById("questionCount");
const questionBadge = document.getElementById("questionBadge");
const questionText = document.getElementById("questionText");
const progressFill = document.getElementById("progressFill");
const customAnswer = document.getElementById("customAnswer");
const nextBtn = document.getElementById("nextBtn");
const options = document.querySelectorAll(".option");

// EMAILJS SETTINGS
const SERVICE_ID = "service_sammu";
const TEMPLATE_ID = "template_sammu";
const PUBLIC_KEY = "Axj48GFTIvFXu3-dm";

// Initialize EmailJS
if (window.emailjs) {
  emailjs.init({
    publicKey: PUBLIC_KEY
  });
}

// SAVE AND SEND ANSWERS
function sendQuizAnswers() {

  if (!window.emailjs || !PUBLIC_KEY) {
    alert("Email setup incomplete. Please add your EmailJS Public Key.");
    return;
  }

  const answers = userAnswers.map((item, index) => {
    return `${index + 1}. ${item.question}\nAnswer: ${item.answer}`;
  }).join("\n\n");

  emailjs.send(SERVICE_ID, TEMPLATE_ID, {
    answers: answers
  })
  .then(() => {
  console.log("Answers sent successfully!");
})
.catch((error) => {
  console.error("Email error:", error);
});
}

function loadQuestion() {
  const q = quizQuestions[currentQuestion];
  const number = String(currentQuestion + 1).padStart(2, "0");

  questionCount.textContent = `${number} / ${totalQuestions}`;
  questionBadge.textContent = `QUESTION ${number}`;
  questionText.textContent = q.question;

  progressFill.style.width =
    `${((currentQuestion + 1) / totalQuestions) * 100}%`;

  options.forEach((btn, index) => {
    btn.classList.remove("selected");

    btn.querySelector(".option-emoji").textContent = q.icons[index];
    btn.querySelector("span:last-child").textContent = q.options[index];
  });

  customAnswer.value = "";
  document.querySelector(".validation-message")?.classList.remove("show");

  selectedOption = null;
  selectedAnswer = null;

  nextBtn.textContent =
    currentQuestion === totalQuestions - 1 ? "Finish ♡" : "Next ♡";
}

// OPTION CLICK
options.forEach((btn) => {
  btn.addEventListener("click", () => {
    options.forEach(option => option.classList.remove("selected"));

    btn.classList.add("selected");

    selectedOption = btn.dataset.option;
    selectedAnswer = btn.querySelector("span:last-child").textContent.trim();

    customAnswer.value = "";

    document.querySelector(".validation-message")?.classList.remove("show");
    document.body.classList.remove("validation-mode");
  });
});

// CUSTOM ANSWER
customAnswer.addEventListener("input", () => {
  if (customAnswer.value.trim() !== "") {
    options.forEach(option => option.classList.remove("selected"));

    selectedOption = null;
    selectedAnswer = null;

    document.querySelector(".validation-message")?.classList.remove("show");
    document.body.classList.remove("validation-mode");
  }
});

// NEXT / FINISH BUTTON
nextBtn.addEventListener("click", () => {

  const typedAnswer = customAnswer.value.trim();

  nextBtn.classList.remove("clicked");
  void nextBtn.offsetWidth;
  nextBtn.classList.add("clicked");

  // VALIDATION
  if (selectedOption === null && typedAnswer === "") {

    let message = document.querySelector(".validation-message");

    if (!message) {
      message = document.createElement("div");
      message.className = "validation-message";
      nextBtn.insertAdjacentElement("afterend", message);
    }

    message.innerHTML = "Oops! Choose an option first ♡";
    message.classList.add("show");

    document.body.classList.add("validation-mode");

    return;
  }

  // SAVE CURRENT ANSWER
  const finalAnswer = typedAnswer || selectedAnswer;

  userAnswers[currentQuestion] = {
    question: quizQuestions[currentQuestion].question,
    answer: finalAnswer
  };

  // NEXT QUESTION
  if (currentQuestion < totalQuestions - 1) {

    currentQuestion++;
    loadQuestion();

  } else {

    // ASK PERMISSION BEFORE EMAIL
    sendQuizAnswers();

    
// RESULT SCREEN
document.querySelector(".quiz-card").innerHTML = `
  <div class="result-screen">

    <div class="result-label">
      ✦ OUR LITTLE JOURNEY ✦
    </div>

    <h1 class="result-main-title">
      You Made It! ♡
    </h1>

    <p class="result-subtitle">
      25 questions, 25 little moments.
    </p>

    <h2 class="result-title">
      A Little Thank You ♡
    </h2>

    <p class="result-message">
      Thank you for sharing a little about yourself
      and letting me know you better. Your answers
      helped me discover more about you!

      I'll always try to improve, make things more
      special, and create even better little moments.
      Thank you for being a part of this journey! ✨
    </p>

    <button class="special-btn" id="specialBtn">
      Continue
    </button>

    <button class="retake-btn" id="retakeBtn">
      ↻ Retake Quiz
    </button>

  </div>
`;

    document.getElementById("retakeBtn").addEventListener("click", () => {
      location.reload();
    });

    document.getElementById("specialBtn").addEventListener("click", () => {
  document.querySelector(".page").style.display = "none";

  const finalPage = document.createElement("section");
  finalPage.id = "finalPage";

  finalPage.innerHTML = `
    <div class="folder-card">
      <div class="folder-icon">📁</div>

      <h2>A little something for you ♡</h2>

      <button id="openFolderBtn">
        Open your folder ✨
      </button>
    </div>
  `;

  document.body.appendChild(finalPage);

  document.getElementById("openFolderBtn").addEventListener("click", () => {
  document.getElementById("finalPage").style.display = "none";

  const sweetheartPage = document.createElement("section");
  sweetheartPage.id = "sweetheartPage";

  sweetheartPage.innerHTML = `
    <div class="sweetheart-content">
      <h1>𓂃 ࣪˖ My Sweetheart ♡ 🧸</h1>

      <div class="sweetheart-message">
  <p>Dear Wifeyy,

I wanted to take a moment to tell you how incredibly lucky I feel to have you in my life. Every day with you is a new adventure, and your smile is literally my favourite things in the world.

Thank you for being my best friend, my humsafar, my cutie wifeyy. I can't wait to make a million more memories with you.

I lubb youu so mucchhh..!! 😭💞

Forever yours,
Dhruvv 😎</p>
</div>

      <div class="sweetheart-footer">Made with ♡ just for you</div>
    </div>
  `;

  document.body.appendChild(sweetheartPage);
});
});

  }

});

loadQuestion();

// TYPING MODE
customAnswer.addEventListener("focus", () => {
  document.body.classList.add("typing-mode");

  setTimeout(() => {
    customAnswer.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }, 300);
});

customAnswer.addEventListener("blur", () => {
  document.body.classList.remove("typing-mode");
});

const startScreen = document.getElementById("startScreen");
const startBtn = document.getElementById("startBtn");
const quizMusic = document.getElementById("quizMusic");

startBtn.addEventListener("click", async () => {

  const page = document.querySelector(".page");

  page.classList.add("quiz-arrive");
  startScreen.classList.add("is-leaving");

  startScreen.addEventListener("animationend", (event) => {
    if (event.animationName === "startFadeOut") {
      startScreen.style.display = "none";
    }
  }, { once: true });

  try {
    await quizMusic.play();
    console.log("Music playing!");
  } catch (error) {
    console.log("Music error:", error);
  }

});

// BACKGROUND PARTICLE ANIMATION

function addBackgroundAnimation(container) {
  if (!container) return;

  const layer = document.createElement("div");
  layer.className = "bg-animation";

  const symbols = ["✦", "✧", "⋆", "✵", "✶", "✷"];

  for (let i = 0; i < 35; i++) {
    const item = document.createElement("span");

    item.className = "bg-symbol";
    item.textContent = symbols[Math.floor(Math.random() * symbols.length)];

    item.style.left = Math.random() * 100 + "%";
    item.style.fontSize = (14 + Math.random() * 16) + "px";
    item.style.animationDuration = (8 + Math.random() * 10) + "s";
    item.style.animationDelay = (-Math.random() * 15) + "s";

    layer.appendChild(item);
  }

  container.prepend(layer);
}

addBackgroundAnimation(document.getElementById("startScreen"));
addBackgroundAnimation(document.querySelector(".page"));

