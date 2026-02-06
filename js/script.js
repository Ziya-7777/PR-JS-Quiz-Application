import jsMCQ from "./mcq.js";
const displayQue = document.querySelector('.display-quiz .card-header h4');
const displayOption = document.querySelector('.display-quiz .card-body ul');
const prev = document.getElementById('prev');
const next = document.getElementById('next');
const displayQueList = document.getElementById("displayQueList");
const startBtn = document.getElementById("startQuizBtn");
const startPage = document.getElementById("startPageSection");
const quizSection = document.getElementById("quizSection");
const quizSubmit = document.getElementById("submit");


startBtn.addEventListener("click", () => {
  document.body.classList.remove("start-bg");
  startPage.style.display = "none";
  quizSection.style.display = "block";

  currentQue = 0;
  handleNext();

  // ✅ RESET TIMER STATE
  minutes = 20;
  seconds = 0;

  if (timer) clearInterval(timer); // prevent stacking
  startTimer(); // ⏱ starts here
});


let currentQue = 0;
let timer = null;

  const handleNext = () => {
  const q = jsMCQ[currentQue];

  displayQue.textContent = `${currentQue + 1}). ${q.question}`;
  displayOption.innerHTML = "";

   q.options.forEach(option => {
    const li = document.createElement("li");

    const input = document.createElement("input");
    input.type = "radio";
    input.name = "ans";
    input.value = option;

    // keep checked state
    if (q.youranswer === option) {
      input.checked = true;
    }

    input.addEventListener("change", () => {
      q.youranswer = option;

      const btn = document.getElementById(`que-${currentQue}`);
      btn.className = "btn btn-success rounded-circle shadow"; // GREEN
    });

    const label = document.createElement("label");
    label.textContent = option;

    li.appendChild(input);
    li.appendChild(label);
    displayOption.appendChild(li);
  });

  // current question as attempting (RED)
  const btn = document.getElementById(`que-${currentQue}`);
  if (!q.youranswer) {
    btn.className = "btn btn-danger rounded-circle shadow-sm";

  }
};

//next button handle

next.addEventListener("click", () => {
  if (currentQue < jsMCQ.length - 1) {
    currentQue++;
    handleNext();
  }
});
//previous buttton handle
prev.addEventListener("click", () => {
  if (currentQue > 0) {
    currentQue--;
    handleNext();
  }
});

// create buttons 1–30
const handleQueList = () => {
  displayQueList.innerHTML = "";

  jsMCQ.forEach((_, index) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");

    btn.id = `que-${index}`;
    btn.className = "btn btn-light btn-outline-success rounded-circle shadow";
    btn.style.width = "55px";
    btn.style.height = "55px";
    btn.textContent = index + 1;

    btn.addEventListener("click", () => {
      currentQue = index;
      handleNext();
    });

    li.appendChild(btn);
    displayQueList.appendChild(li);
  });
};

handleQueList();

const result = () => {
  if (timer) clearInterval(timer);

  // hide quiz UI
  quizSection.style.display = "none";

  // apply start background to body
  document.body.classList.add("start-bg");

  // calculate score
  let score = 0;
  jsMCQ.forEach(q => {
    if (q.youranswer === q.correctAnswer) 
      score++;
  });

  document.getElementById("scoreText").textContent =
    `You scored ${score} / ${jsMCQ.length}`;

  const modal = new bootstrap.Modal(
    document.getElementById("resultModal")
  );
  modal.show();
};

quizSubmit.addEventListener("click", result);

/*Timer*/
let minutes = 20;
let seconds = 0;
let time = null;

const timerText = document.getElementById("timerText");

function startTimer() {
  timerText.textContent = `${minutes}:00`;

  timer = setInterval(() => {

    timerText.textContent =
      `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;

    if (minutes === 0 && seconds === 0) {
      clearInterval(time);
      result(); // auto submit
      return;
    }

    if (seconds === 0) {
      minutes--;
      seconds = 59;
    } else {
      seconds--;
    }

  }, 1000);
}



