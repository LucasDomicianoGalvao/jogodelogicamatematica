// ===========================
// ===========================
// timeouts da tela de vitória (para limpar ao reiniciar)
// ===========================
let camelTimeoutId = null;
let restartBtnTimeoutId = null;

// ===========================
// Perguntas do jogo
// ===========================
const questions = [
  { question: "Um faraó tinha 3 pirâmides. Cada uma com 4 faces. Quantas faces no total?", answers: ["7", "10", "12", "15"], correct: 2 },
  { question: "Se um camelo anda 5 km por hora, quantos km ele percorre em 3 horas?", answers: ["8", "10", "15", "20"], correct: 2 },
  { question: "O número sagrado do Egito é 9. Se multiplicar por 3, quanto dá?", answers: ["18", "21", "24", "27"], correct: 3 },
  { question: "Qual é o resultado da soma: 12 + (6 × 2)?", answers: ["30", "24", "18", "22"], correct: 1 },
  { question: "Um enigma diz: o dobro de 5 mais 3 é?", answers: ["8", "10", "13", "18"], correct: 2 },
  { question: "No templo antigo, há 4 colunas de cada lado. Quantas colunas há ao todo?", answers: ["8", "12", "16", "20"], correct: 2 }
];

// ===========================
// Variáveis globais
// ===========================
let currentQuestion = 0;
let currentBgIndex = 0;

const gameContainer = document.getElementById("game-container");
const questionElement = document.getElementById("question");
const answersContainer = document.getElementById("answers");
const winScreen = document.getElementById("win-screen");

// ===========================
// Caminhos das imagens
// ===========================
const backgrounds = [
  "img/primeira-porta.jpg",
  "img/pergunta1.jpg",
  "img/pergunta2.jpg",
  "img/pergunta3.jpg",
  "img/perguntafinal.png",
  "img/porta-escura.jpg"
];

const extraImages = [
  "img/saladeouro.jpg", // vitória
  "img/prisao.jpg"      // derrota
];

const allImages = [...backgrounds, ...extraImages];

// ===========================
// Sons
// ===========================
const victorySound = new Audio("sounds/vitoriaa.mp3"); // Vitória
const defeatSound = new Audio("sounds/som_derrota_eco.wav"); // Derrota
const correctSound = new Audio("sounds/toque.wav"); // Som de acerto

victorySound.preload = "auto";
defeatSound.preload = "auto";
correctSound.preload = "auto";

// ===========================
// Pré-carregamento das imagens
// ===========================
let loadedImages = [];

function preloadImages(urls, callback) {
  let loadedCount = 0;
  urls.forEach((url, index) => {
    const img = new Image();
    img.src = url;
    img.onload = () => {
      loadedCount++;
      loadedImages[index] = img;
      if (loadedCount === urls.length) callback();
    };
  });
}

// ===========================
// Exibe a pergunta atual
// ===========================
function showQuestion() {
  const q = questions[currentQuestion];

  // Se acabou as perguntas
  if (!q) {
    showWinScreen();
    return;
  }

  // Atualiza o texto da pergunta
  questionElement.textContent = q.question;

  // Limpa respostas anteriores
  answersContainer.innerHTML = "";

  // Se for a última pergunta, mostra o aviso "PERGUNTA FINAL ⚡"
  if (currentQuestion === questions.length - 1) {
    const finalNotice = document.createElement("div");
    finalNotice.innerHTML = "⚡ PERGUNTA FINAL ⚡";
    finalNotice.style.color = "#FFD700";
    finalNotice.style.fontSize = "30px";
    finalNotice.style.fontWeight = "bold";
    finalNotice.style.textShadow = "2px 2px 6px black";
    finalNotice.style.textAlign = "center";
    finalNotice.style.marginBottom = "20px";
    answersContainer.appendChild(finalNotice);
  }

  // Cria os botões de resposta
  q.answers.forEach((answer, index) => {
    const btn = document.createElement("button");
    btn.textContent = answer;
    btn.classList.add("answer-btn");
    btn.addEventListener("click", () => checkAnswer(index));
    answersContainer.appendChild(btn);
  });
}


// ===========================
// Verifica resposta
// ===========================
function checkAnswer(selectedIndex) {
  const q = questions[currentQuestion];
  const buttons = document.querySelectorAll(".answer-btn");

  buttons.forEach(btn => (btn.disabled = true));

  if (selectedIndex === q.correct) {
    correctSound.currentTime = 0;
    correctSound.play().catch(err => console.log("Erro som:", err));

    buttons[selectedIndex].style.backgroundColor = "green";
    buttons[selectedIndex].style.color = "white";

    setTimeout(() => {
      changeBackground();
      currentQuestion++;
      if (currentQuestion < questions.length) {
        showQuestion();
      } else {
        showWinScreen();
      }
    }, 800);
  } else {
    // resposta errada
    buttons[selectedIndex].style.backgroundColor = "red";
    buttons[selectedIndex].style.color = "white";
    setTimeout(showGameOver, 800);
  }
}

// ===========================
// Troca o fundo
// ===========================
function changeBackground() {
  if (currentBgIndex >= backgrounds.length) {
    currentBgIndex = backgrounds.length - 1;
  }

  document.body.style.backgroundImage = `url('${backgrounds[currentBgIndex]}')`;
  currentBgIndex++;
}

// ===========================
// Tela de vitória
// ===========================
function showWinScreen() {
  victorySound.play();
  gameContainer.style.display = "none";
  winScreen.style.display = "block";

  document.body.style.backgroundImage = `url('img/saladeouro.jpg')`;

  winScreen.innerHTML = `
    <h2>🎉 Parabéns! Você encontrou o tesouro do Faraó!</h2>
    <img src="img/baudotesouro.png" alt="Baú do Tesouro">
  `;

  // camelo aparece depois de 4s
  camelTimeoutId = setTimeout(() => {
    const camelImg = document.createElement("img");
    camelImg.src = "img/camelo.png";
    camelImg.alt = "Camelo";
    camelImg.style.width = "250px";
    camelImg.style.display = "block";
    camelImg.style.margin = "20px auto";
    camelImg.style.opacity = "0";
    camelImg.style.transition = "opacity 1.2s ease";

    const message = document.createElement("div");
    message.textContent = "🐪 Vamo embora!";
    message.style.fontSize = "28px";
    message.style.fontWeight = "bold";
    message.style.color = "#ffd700";
    message.style.textShadow = "2px 2px 6px black";
    message.style.textAlign = "center";
    message.style.marginTop = "10px";
    message.style.opacity = "0";
    message.style.transition = "opacity 1.2s ease";

    winScreen.appendChild(camelImg);
    winScreen.appendChild(message);

    setTimeout(() => {
      camelImg.style.opacity = "1";
      message.style.opacity = "1";
    }, 50);
  }, 9000); // <<< tempo do camelo

  // botão aparece depois de 6s
  restartBtnTimeoutId = setTimeout(() => {
    const restartBtn = document.createElement("button");
    restartBtn.id = "restart-btn";
    restartBtn.textContent = "Jogar Novamente";
    restartBtn.style.display = "block";
    restartBtn.style.margin = "25px auto";
    restartBtn.addEventListener("click", restartGame);
    winScreen.appendChild(restartBtn);
  }, 10000);
}

// ===========================
// Tela de derrota
// ===========================
function showGameOver() {
  defeatSound.play();

  gameContainer.style.display = "none";
  winScreen.style.display = "block";

  winScreen.innerHTML = `
    <h2>☠️ Fim de jogo!</h2>
    <p>Você caiu na prisão do faraó...</p>
    <button id="restart-btn">Tentar Novamente</button>
  `;

  document.body.style.backgroundImage = `url('img/prisao.jpg')`;

  const restartBtn = document.getElementById("restart-btn");
  restartBtn.addEventListener("click", restartGame);
}

// ===========================
// Reiniciar jogo
// ===========================
function restartGame() {
  if (camelTimeoutId) {
    clearTimeout(camelTimeoutId);
    camelTimeoutId = null;
  }
  if (restartBtnTimeoutId) {
    clearTimeout(restartBtnTimeoutId);
    restartBtnTimeoutId = null;
  }

  winScreen.innerHTML = "";
  currentQuestion = 0;
  currentBgIndex = 0;

  winScreen.style.display = "none";
  gameContainer.style.display = "block";

  document.body.style.backgroundImage = `url('${backgrounds[0]}')`;

  showQuestion();
}

// ===========================
// Inicialização do jogo
// ===========================
preloadImages(allImages, () => {
  document.body.style.backgroundImage = `url('${backgrounds[0]}')`;
  showQuestion();
});
